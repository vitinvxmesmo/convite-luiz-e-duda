import { database } from "../../lib/neon";

type GiftInput = { id?: string; name?: string; priceCents?: number; stockQuantity?: number; imageUrl?: string; category?: string | null; active?: boolean };

export const handler = async (event: { httpMethod: string; headers: Record<string, string | undefined>; body: string | null }) => {
  const sql = database();
  try {
    if (event.httpMethod === "GET") {
      const rows = await sql`SELECT id, name, price_cents, stock_quantity, image_url, category, active FROM gifts ORDER BY created_at ASC`;
      return { statusCode: 200, headers: { "content-type": "application/json" }, body: JSON.stringify(rows) };
    }
    const input = JSON.parse(event.body || "{}") as GiftInput;
    if (typeof input.name !== "string" || !input.name.trim() || typeof input.priceCents !== "number" || input.priceCents < 0 || typeof input.stockQuantity !== "number" || !Number.isInteger(input.stockQuantity) || input.stockQuantity < 0 || typeof input.imageUrl !== "string") {
      return { statusCode: 400, body: JSON.stringify({ error: "Dados inválidos." }) };
    }
    if (event.httpMethod === "POST") {
      const [row] = await sql`INSERT INTO gifts (name, price_cents, stock_quantity, image_url, category) VALUES (${input.name.trim()}, ${input.priceCents}, ${input.stockQuantity}, ${input.imageUrl.trim()}, ${input.category || null}) RETURNING *`;
      return { statusCode: 201, body: JSON.stringify(row) };
    }
    if (!input.id) return { statusCode: 400, body: JSON.stringify({ error: "ID obrigatório." }) };
    if (event.httpMethod === "PUT") {
      const [row] = await sql`UPDATE gifts SET name=${input.name.trim()}, price_cents=${input.priceCents}, stock_quantity=${input.stockQuantity}, image_url=${input.imageUrl.trim()}, category=${input.category || null}, active=${input.active ?? true}, updated_at=NOW() WHERE id=${input.id} RETURNING *`;
      return row ? { statusCode: 200, body: JSON.stringify(row) } : { statusCode: 404, body: JSON.stringify({ error: "Produto não encontrado." }) };
    }
    if (event.httpMethod === "DELETE") {
      await sql`DELETE FROM gifts WHERE id=${input.id}`;
      return { statusCode: 204, body: "" };
    }
    return { statusCode: 405, body: JSON.stringify({ error: "Método não permitido." }) };
  } catch {
    return { statusCode: 500, body: JSON.stringify({ error: "Operação não concluída." }) };
  }
};
