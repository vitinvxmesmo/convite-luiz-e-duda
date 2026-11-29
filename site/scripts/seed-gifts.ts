import { neon } from "@neondatabase/serverless";
import { demoGifts } from "../lib/demo-data";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL não configurada.");

const sql = neon(url);
for (const gift of demoGifts) {
  await sql`
    INSERT INTO gifts (name, price_cents, stock_quantity, image_url, active)
    VALUES (${gift.name}, ${Math.round(gift.price * 100)}, 1, '', true)
    ON CONFLICT DO NOTHING
  `;
}
console.log(`Produtos preparados: ${demoGifts.length}`);
