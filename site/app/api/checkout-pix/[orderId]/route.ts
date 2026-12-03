import { NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase/firestore";

export async function GET(_request: Request, context: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await context.params;
  if (!/^[A-Za-z0-9_-]{10,}$/.test(orderId)) return NextResponse.json({ error: "Pedido inválido." }, { status: 400 });
  const snap = await adminDb().collection("orders").doc(orderId).get();
  if (!snap.exists || snap.data()?.paymentProvider !== "pix_transparent") return NextResponse.json({ error: "Pedido não encontrado." }, { status: 404 });
  const data = snap.data()!;
  return NextResponse.json({ orderId, status: data.status, paymentId: data.mercadoPagoPaymentId || null, updatedAt: data.updatedAt || null });
}
