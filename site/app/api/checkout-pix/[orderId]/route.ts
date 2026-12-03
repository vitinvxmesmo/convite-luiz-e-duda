import { NextResponse } from "next/server";
import { database } from "@/lib/neon";

export async function GET(_request: Request, context: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await context.params;
  if (!/^[0-9a-f-]{36}$/i.test(orderId)) return NextResponse.json({ error: "Pedido inválido." }, { status: 400 });
  const sql = database();
  const rows = await sql`SELECT o.id, o.status, p.provider_payment_id, p.qr_code, p.qr_code_base64, p.expires_at FROM orders o LEFT JOIN payments p ON p.order_id=o.id WHERE o.id=${orderId}`;
  if (!rows[0]) return NextResponse.json({ error: "Pedido não encontrado." }, { status: 404 });
  return NextResponse.json({ orderId: rows[0].id, status: rows[0].status, paymentId: rows[0].provider_payment_id, qrCodeText: rows[0].qr_code, qrCode: rows[0].qr_code_base64, expiresAt: rows[0].expires_at });
}
