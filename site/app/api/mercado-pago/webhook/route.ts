import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { MercadoPagoConfig, Payment } from "mercadopago";
import { database } from "@/lib/neon";

function validSignature(request: Request, paymentId: string) {
  const signature = request.headers.get("x-signature") || "", requestId = request.headers.get("x-request-id") || "";
  const parts = Object.fromEntries(signature.split(",").map(part => part.split("=", 2)));
  if (!parts.v1 || !parts.ts || !process.env.MERCADO_PAGO_WEBHOOK_SECRET) return false;
  const expected = crypto.createHmac("sha256", process.env.MERCADO_PAGO_WEBHOOK_SECRET).update(`id:${paymentId};request-id:${requestId};ts:${parts.ts};`).digest("hex");
  return parts.v1.length === expected.length && crypto.timingSafeEqual(Buffer.from(parts.v1), Buffer.from(expected));
}

export async function POST(request: Request) {
  if (!process.env.MERCADO_PAGO_ACCESS_TOKEN) return NextResponse.json({ error: "Not configured" }, { status: 503 });
  const url = new URL(request.url);
  let body: { data?: { id?: string }; id?: string } = {};
  try { body = await request.json(); } catch { /* Mercado Pago may send an empty body with query parameters. */ }
  const paymentId = url.searchParams.get("data.id") || url.searchParams.get("id") || body.data?.id || body.id;
  if (!paymentId || !validSignature(request, paymentId)) return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  const sql = database();
  try {
    const payment = await new Payment(new MercadoPagoConfig({ accessToken: process.env.MERCADO_PAGO_ACCESS_TOKEN })).get({ id: paymentId });
    const orderId = String(payment.external_reference || "");
    if (!orderId || payment.currency_id !== "BRL" || typeof payment.transaction_amount !== "number") return NextResponse.json({ error: "Invalid payment" }, { status: 400 });
    const status = payment.status === "approved" ? "approved" : payment.status === "cancelled" ? "cancelled" : payment.status === "rejected" ? "rejected" : "pending";
    await sql`SELECT process_payment_event(${paymentId},${orderId}::uuid,${status},${Math.round(payment.transaction_amount * 100)},${JSON.stringify({status:payment.status,status_detail:payment.status_detail})}::jsonb)`;
    return NextResponse.json({ ok: true });
  } catch (error) { console.error("Mercado Pago webhook failed", error instanceof Error ? error.message : "unknown"); return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 }); }
}
