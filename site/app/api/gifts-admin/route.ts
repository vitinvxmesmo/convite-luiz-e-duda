import { NextResponse } from "next/server";
import { database } from "@/lib/neon";
import { requireAdmin } from "@/lib/firebase/auth";

type GiftInput = { id?: string; name?: string; priceCents?: number; stockQuantity?: number; imageUrl?: string; category?: string | null; active?: boolean };

export async function GET(request: Request) {
  try { await requireAdmin(request); } catch { return NextResponse.json({ error: "Não autorizado." }, { status: 401, headers: { "Cache-Control": "private, no-store" } }); }
  try {
    const sql = database();
    const rows = await sql`SELECT id, name, price_cents, stock_quantity, image_url, category, active FROM gifts ORDER BY created_at ASC`;
    return NextResponse.json(rows);
  } catch {
    return NextResponse.json({ error: "Não foi possível carregar os produtos." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try { await requireAdmin(request); } catch { return NextResponse.json({ error: "Não autorizado." }, { status: 401 }); }
  return writeGift(request, "create");
}

export async function PUT(request: Request) {
  try { await requireAdmin(request); } catch { return NextResponse.json({ error: "Não autorizado." }, { status: 401 }); }
  return writeGift(request, "update");
}

export async function DELETE(request: Request) {
  try { await requireAdmin(request); } catch { return NextResponse.json({ error: "Não autorizado." }, { status: 401 }); }
  try {
    const input = await request.json() as GiftInput;
    if (!input.id) return NextResponse.json({ error: "ID obrigatório." }, { status: 400 });
    const sql = database();
    try {
      await sql`DELETE FROM gifts WHERE id=${input.id}`;
      return new NextResponse(null, { status: 204 });
    } catch {
      const [archived] = await sql`UPDATE gifts SET active=FALSE, stock_quantity=0, updated_at=NOW() WHERE id=${input.id} RETURNING id`;
      if (!archived) return NextResponse.json({ error: "Produto não encontrado." }, { status: 404 });
      return NextResponse.json({ archived: true });
    }
  } catch {
    return NextResponse.json({ error: "Operação não concluída." }, { status: 500 });
  }
}

async function writeGift(request: Request, mode: "create" | "update") {
  try {
    const input = await request.json() as GiftInput;
    if (typeof input.name !== "string" || !input.name.trim() || typeof input.priceCents !== "number" || input.priceCents < 0 || typeof input.stockQuantity !== "number" || !Number.isInteger(input.stockQuantity) || input.stockQuantity < 0 || typeof input.imageUrl !== "string") {
      return NextResponse.json({ error: "Dados inválidos." }, { status: 400 });
    }
    const sql = database();
    if (mode === "create") {
      const [row] = await sql`INSERT INTO gifts (name, price_cents, stock_quantity, image_url, category) VALUES (${input.name.trim()}, ${input.priceCents}, ${input.stockQuantity}, ${input.imageUrl.trim()}, ${input.category || null}) RETURNING *`;
      return NextResponse.json(row, { status: 201 });
    }
    if (!input.id) return NextResponse.json({ error: "ID obrigatório." }, { status: 400 });
    const [row] = await sql`UPDATE gifts SET name=${input.name.trim()}, price_cents=${input.priceCents}, stock_quantity=${input.stockQuantity}, image_url=${input.imageUrl.trim()}, category=${input.category || null}, active=${input.active ?? true}, updated_at=NOW() WHERE id=${input.id} RETURNING *`;
    return row ? NextResponse.json(row) : NextResponse.json({ error: "Produto não encontrado." }, { status: 404 });
  } catch {
    return NextResponse.json({ error: "Operação não concluída." }, { status: 500 });
  }
}
