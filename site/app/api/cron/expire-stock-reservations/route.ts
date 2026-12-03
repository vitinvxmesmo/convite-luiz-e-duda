import { NextResponse } from "next/server";
import { MercadoPagoConfig, Payment } from "mercadopago";
import { database } from "@/lib/neon";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const expected = process.env.CRON_SECRET;
  if (!expected || request.headers.get("authorization") !== `Bearer ${expected}`) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!process.env.MERCADO_PAGO_ACCESS_TOKEN) return NextResponse.json({ error: "Not configured" }, { status: 503 });
  const sql = database();
  const pending = await sql`SELECT DISTINCT sr.order_id, p.provider_payment_id FROM stock_reservations sr JOIN payments p ON p.order_id=sr.order_id WHERE sr.status='reserved' AND sr.expires_at <= NOW()`;
  const client = new Payment(new MercadoPagoConfig({ accessToken: process.env.MERCADO_PAGO_ACCESS_TOKEN }));
  let released = 0;
  for (const row of pending) {
    if (!row.provider_payment_id) { await sql`SELECT release_order_stock(${row.order_id}::uuid,true)`; released++; continue; }
    const payment = await client.get({ id: String(row.provider_payment_id) });
    if (["rejected", "cancelled", "expired"].includes(String(payment.status))) { await sql`SELECT process_payment_event(${String(row.provider_payment_id)},${row.order_id}::uuid,${payment.status},${Math.round(Number(payment.transaction_amount || 0) * 100)},${JSON.stringify({status:payment.status})}::jsonb)`; released++; }
  }
  return NextResponse.json({ ok: true, checked: pending.length, released });
}
