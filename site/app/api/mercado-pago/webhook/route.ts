import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { MercadoPagoConfig, Payment } from "mercadopago";
import { adminDb, firebaseConfigured } from "@/lib/firebase/firestore";
import { database } from "@/lib/neon";

function validSignature(request: Request, paymentId: string) {
  const signature = request.headers.get("x-signature") || "";
  const requestId = request.headers.get("x-request-id") || "";
  const parts = Object.fromEntries(signature.split(",").map(part => part.split("=", 2)));
  if (!parts.v1 || !parts.ts || !process.env.MERCADO_PAGO_WEBHOOK_SECRET) return false;
  const manifest = `id:${paymentId};request-id:${requestId};ts:${parts.ts};`;
  const expected = crypto.createHmac("sha256", process.env.MERCADO_PAGO_WEBHOOK_SECRET).update(manifest).digest("hex");
  return parts.v1.length === expected.length && crypto.timingSafeEqual(Buffer.from(parts.v1), Buffer.from(expected));
}

export async function POST(request: Request) {
  if (!firebaseConfigured() || !process.env.MERCADO_PAGO_ACCESS_TOKEN) return NextResponse.json({ error: "Not configured" }, { status: 503 });
  const url = new URL(request.url);
  const paymentId = url.searchParams.get("data.id") || url.searchParams.get("id");
  if (!paymentId || !validSignature(request, paymentId)) return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  try {
    const payment = await new Payment(new MercadoPagoConfig({ accessToken: process.env.MERCADO_PAGO_ACCESS_TOKEN })).get({ id: paymentId });
    const orderId = String(payment.external_reference || "");
    if (!orderId || typeof payment.transaction_amount !== "number" || payment.currency_id !== "BRL") return NextResponse.json({ error: "Invalid payment" }, { status: 400 });
    const db = adminDb();
    const orderRef = db.collection("orders").doc(orderId);
    const orderSnap = await orderRef.get();
    if (!orderSnap.exists) return NextResponse.json({ ok: true });
    const order = orderSnap.data()!;
    if (order.paymentProvider === "pix_transparent" && Math.round(payment.transaction_amount * 100) !== Number(order.totalCents)) return NextResponse.json({ error: "Amount mismatch" }, { status: 400 });
    const eventRef = db.collection("paymentEvents").doc(String(paymentId));
    const eventSnap = await eventRef.get();
    if (eventSnap.exists) return NextResponse.json({ ok: true, duplicate: true });
    const status = payment.status === "approved" ? "approved" : payment.status === "cancelled" ? "cancelled" : payment.status === "rejected" ? "rejected" : "pending";
    if (order.paymentProvider === "pix_transparent") {
      if (status === "approved" && !order.stockProcessed) {
        const sql = database();
        for (const item of order.items) {
          const rows = await sql`UPDATE gifts SET stock_quantity = stock_quantity - ${item.quantity}, updated_at = NOW() WHERE id = ${item.giftId} AND active = true AND stock_quantity >= ${item.quantity} RETURNING id`;
          if (!rows.length) return NextResponse.json({ error: "Stock unavailable" }, { status: 409 });
        }
        await orderRef.update({ status, stockProcessed: true, paidAt: new Date(), updatedAt: new Date(), mercadoPagoPaymentId: String(paymentId) });
      } else await orderRef.update({ status, mercadoPagoPaymentId: String(paymentId), updatedAt: new Date() });
    } else {
      await orderRef.update({ status, mercadoPagoPaymentId: String(paymentId), updatedAt: new Date() });
    }
    await eventRef.create({ paymentId: String(paymentId), status, receivedAt: new Date() });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Mercado Pago webhook failed", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
