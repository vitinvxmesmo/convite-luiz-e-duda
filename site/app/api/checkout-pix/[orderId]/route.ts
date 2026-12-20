import { NextResponse } from "next/server";
import { database } from "@/lib/neon";
import { MercadoPagoConfig, Payment } from "mercadopago";

export async function GET(_request: Request, context: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await context.params;
  if (!/^[0-9a-f-]{36}$/i.test(orderId)) return NextResponse.json({ error: "Pedido inválido." }, { status: 400 });
  const sql = database();
  const rows = await sql`SELECT o.id, o.status, o.total_cents, p.provider_payment_id, p.status AS payment_status, p.qr_code, p.qr_code_base64, p.expires_at FROM orders o LEFT JOIN payments p ON p.order_id=o.id WHERE o.id=${orderId}`;
  if (!rows[0]) return NextResponse.json({ error: "Pedido não encontrado." }, { status: 404 });
  const row = rows[0];
  if (row.provider_payment_id && row.status === "pending" && process.env.MERCADO_PAGO_ACCESS_TOKEN) {
    try {
      const payment = await new Payment(new MercadoPagoConfig({ accessToken: process.env.MERCADO_PAGO_ACCESS_TOKEN })).get({ id: String(row.provider_payment_id) });
      if (payment.external_reference === orderId && payment.currency_id === "BRL" && Math.round(Number(payment.transaction_amount) * 100) === Number(row.total_cents)) {
        const status = payment.status === "approved" ? "approved" : payment.status === "cancelled" ? "cancelled" : payment.status === "rejected" ? "rejected" : "pending";
        if (status !== "pending") await sql`SELECT process_payment_event(${String(payment.id)},${orderId}::uuid,${status},${Math.round(Number(payment.transaction_amount) * 100)},${JSON.stringify({status:payment.status,status_detail:payment.status_detail})}::jsonb)`;
        row.status = status;
      }
    } catch (error) { console.error("Pix status reconciliation failed", error instanceof Error ? error.message : "unknown"); }
  }
  return NextResponse.json({ orderId: row.id, status: row.status, paymentId: row.provider_payment_id, qrCodeText: row.qr_code, qrCode: row.qr_code_base64, expiresAt: row.expires_at });
}
