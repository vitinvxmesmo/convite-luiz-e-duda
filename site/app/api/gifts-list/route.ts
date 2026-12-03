import { NextResponse } from "next/server";
import { database } from "@/lib/neon";

export async function GET() {
  try {
    const sql = database();
    const rows = await sql`SELECT id, name, price_cents, stock_quantity, image_url, category, active FROM gifts WHERE active = true ORDER BY created_at ASC`;
    return NextResponse.json(rows);
  } catch {
    return NextResponse.json({ error: "Não foi possível carregar os presentes." }, { status: 500 });
  }
}
