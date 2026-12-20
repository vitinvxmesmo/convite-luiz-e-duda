import { NextResponse } from "next/server";
import { MercadoPagoConfig, Payment } from "mercadopago";
import { database } from "@/lib/neon";
import { checkoutSchema } from "@/lib/validation/schemas";
import crypto from "node:crypto";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!process.env.MERCADO_PAGO_ACCESS_TOKEN) return NextResponse.json({ error: "Pagamento Pix não configurado." }, { status: 503 });
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Corpo da requisição inválido." }, { status: 400 }); }
  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Dados do pedido inválidos." }, { status: 400 });
  const idempotencyKey = request.headers.get("x-idempotency-key") || crypto.randomUUID();
  const { items, buyer } = parsed.data;
  const sql = database();
  const ids = items.map(item => item.giftId);
  const gifts = await sql`SELECT id, name, price_cents, stock_quantity, image_url, active FROM gifts WHERE id = ANY(${ids}::uuid[])`;
  const byId = new Map(gifts.map(gift => [String(gift.id), gift]));
  const unavailable = items.some(item => { const gift = byId.get(item.giftId); return !gift || !gift.active || item.quantity > Number(gift.stock_quantity); });
  if (unavailable) return NextResponse.json({ error: "Um ou mais presentes não estão mais disponíveis." }, { status: 409 });
  const safeItems = items.map(item => { const gift = byId.get(item.giftId)!; return { giftId: String(gift.id), name: gift.name, imageUrl: gift.image_url, unitPriceCents: Number(gift.price_cents), quantity: item.quantity }; });
  const totalCents = safeItems.reduce((sum, item) => sum + item.unitPriceCents * item.quantity, 0);
  const orderId = crypto.randomUUID();
  const paymentRow = await sql`SELECT order_id, provider_payment_id, status, qr_code, qr_code_base64, expires_at FROM payments WHERE idempotency_key=${idempotencyKey}`;
  if (paymentRow[0]?.provider_payment_id) return NextResponse.json({ orderId: paymentRow[0].order_id, paymentId: paymentRow[0].provider_payment_id, status: paymentRow[0].status, qrCode: paymentRow[0].qr_code_base64, qrCodeText: paymentRow[0].qr_code, expiresAt: paymentRow[0].expires_at });
  if (paymentRow[0]) return NextResponse.json({ error: "Este pagamento ainda está sendo processado. Tente novamente em alguns segundos." }, { status: 409 });
  const expiration = new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString();
  const queries = [sql`INSERT INTO orders (id,status,buyer_name,buyer_phone,buyer_email,buyer_message,anonymous,total_cents,idempotency_key) VALUES (${orderId},'pending',${buyer.name},${buyer.phone},${buyer.email},${buyer.message || ""},${Boolean(buyer.anonymous)},${totalCents},${idempotencyKey})`, ...safeItems.map(item => sql`INSERT INTO order_items (order_id,gift_id,name,unit_price_cents,quantity,image_url) VALUES (${orderId},${item.giftId},${item.name},${item.unitPriceCents},${item.quantity},${item.imageUrl})`), sql`SELECT reserve_order_stock(${orderId}::uuid,${expiration}::timestamptz)`, sql`INSERT INTO payments (order_id,idempotency_key,amount_cents,expires_at) VALUES (${orderId},${idempotencyKey},${totalCents},${expiration})`];
  try { await sql.transaction(queries); } catch { return NextResponse.json({ error: "Presente indisponível ou tentativa já processada." }, { status: 409 }); }
  try {
    const payment = await new Payment(new MercadoPagoConfig({ accessToken: process.env.MERCADO_PAGO_ACCESS_TOKEN })).create({ body: { transaction_amount: totalCents / 100, description: "Presentes — Luiz Otávio e Duda", payment_method_id: "pix", external_reference: orderId, notification_url: `${process.env.NEXT_PUBLIC_APP_URL || new URL(request.url).origin}/api/mercado-pago/webhook`, payer: { email: buyer.email, first_name: buyer.name.split(" ")[0] }, date_of_expiration: expiration }, requestOptions: { idempotencyKey } });
    const response = { orderId, paymentId: String(payment.id), status: payment.status, statusDetail: payment.status_detail, qrCode: payment.point_of_interaction?.transaction_data?.qr_code_base64, qrCodeText: payment.point_of_interaction?.transaction_data?.qr_code, expiresAt: payment.date_of_expiration || expiration };
    await sql`UPDATE payments SET provider_payment_id=${String(payment.id)},status=${payment.status || "pending"},status_detail=${payment.status_detail || null},qr_code=${response.qrCodeText || null},qr_code_base64=${response.qrCode || null},expires_at=${response.expiresAt},updated_at=NOW() WHERE idempotency_key=${idempotencyKey}`;
    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    await sql.transaction([
      sql`SELECT release_order_stock(${orderId}::uuid, false)`,
      sql`UPDATE payments SET status='creation_failed',updated_at=NOW() WHERE order_id=${orderId}`,
      sql`UPDATE orders SET status='creation_failed',updated_at=NOW() WHERE id=${orderId}`,
    ]);
    console.error("Pix payment creation failed", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({ error: "Não foi possível criar o pagamento Pix." }, { status: 502 });
  }
}
