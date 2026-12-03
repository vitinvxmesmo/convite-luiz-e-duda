import { NextResponse } from "next/server";
import { MercadoPagoConfig, Payment } from "mercadopago";
import { database } from "@/lib/neon";
import { adminDb } from "@/lib/firebase/firestore";
import { checkoutSchema } from "@/lib/validation/schemas";
import crypto from "node:crypto";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!process.env.MERCADO_PAGO_ACCESS_TOKEN) return NextResponse.json({ error: "Pagamento Pix não configurado." }, { status: 503 });
  const parsed = checkoutSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Dados do pedido inválidos." }, { status: 400 });
  const idempotencyKey = request.headers.get("x-idempotency-key") || crypto.randomUUID();
  const { items, buyer } = parsed.data;
  const sql = database();
  const ids = items.map(item => item.giftId);
  const gifts = await sql`SELECT id, name, price_cents, stock_quantity, image_url, active FROM gifts WHERE id = ANY(${ids}::uuid[])`;
  const byId = new Map(gifts.map(gift => [String(gift.id), gift]));
  const safeItems = items.map(item => {
    const gift = byId.get(item.giftId);
    if (!gift || !gift.active || item.quantity > gift.stock_quantity) throw new Error("GIFT_UNAVAILABLE");
    return { giftId: String(gift.id), name: gift.name, imageUrl: gift.image_url, unitPrice: Number(gift.price_cents) / 100, quantity: item.quantity, priceCents: Number(gift.price_cents) };
  });
  const totalCents = safeItems.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);
  const db = adminDb();
  const attemptRef = db.collection("paymentAttempts").doc(idempotencyKey);
  const existing = await attemptRef.get();
  if (existing.exists) return NextResponse.json(existing.data()?.response || { error: "Tentativa já processada." }, { status: existing.data()?.httpStatus || 200 });
  const orderRef = db.collection("orders").doc();
  await db.runTransaction(async tx => {
    tx.create(attemptRef, { provider: "mercado_pago", method: "pix", status: "creating", orderId: orderRef.id, createdAt: new Date() });
    tx.create(orderRef, { paymentProvider: "pix_transparent", status: "pending", items: safeItems, total: totalCents / 100, totalCents, buyer: { name: buyer.name, phone: buyer.phone, email: buyer.email, message: buyer.message || "", anonymous: Boolean(buyer.anonymous) }, stockProcessed: false, idempotencyKey, createdAt: new Date(), updatedAt: new Date() });
  });
  try {
    const payment = await new Payment(new MercadoPagoConfig({ accessToken: process.env.MERCADO_PAGO_ACCESS_TOKEN })).create({
      body: { transaction_amount: totalCents / 100, description: "Presentes — Luiz Otávio e Duda", payment_method_id: "pix", external_reference: orderRef.id, notification_url: `${process.env.NEXT_PUBLIC_APP_URL || new URL(request.url).origin}/api/mercado-pago/webhook`, payer: { email: buyer.email, first_name: buyer.name.split(" ")[0] }, date_of_expiration: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString() },
      requestOptions: { idempotencyKey },
    });
    const response = { orderId: orderRef.id, paymentId: String(payment.id), status: payment.status, statusDetail: payment.status_detail, qrCode: payment.point_of_interaction?.transaction_data?.qr_code_base64, qrCodeText: payment.point_of_interaction?.transaction_data?.qr_code, expiresAt: payment.date_of_expiration };
    await Promise.all([orderRef.update({ mercadoPagoPaymentId: String(payment.id), updatedAt: new Date() }), attemptRef.update({ status: "created", paymentId: String(payment.id), response, httpStatus: 201, updatedAt: new Date() })]);
    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    await Promise.all([orderRef.update({ status: "creation_failed", updatedAt: new Date() }), attemptRef.update({ status: "failed", httpStatus: 502, updatedAt: new Date() })]);
    console.error("Pix payment creation failed", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({ error: "Não foi possível criar o pagamento Pix." }, { status: 502 });
  }
}
