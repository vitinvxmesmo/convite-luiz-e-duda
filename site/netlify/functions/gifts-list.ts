import { database } from "../../lib/neon";

export const handler = async () => {
  try {
    const sql = database();
    const rows = await sql`
      SELECT id, name, price_cents, stock_quantity, image_url, category, active
      FROM gifts
      WHERE active = true
      ORDER BY created_at ASC
    `;
    return { statusCode: 200, headers: { "content-type": "application/json" }, body: JSON.stringify(rows) };
  } catch {
    return { statusCode: 500, body: JSON.stringify({ error: "Não foi possível carregar os presentes." }) };
  }
};
