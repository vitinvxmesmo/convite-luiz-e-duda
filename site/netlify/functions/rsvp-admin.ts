import { database } from "../../lib/neon";

const blocked = () => process.env.CONTEXT === "production" || process.env.NETLIFY_CONTEXT === "production";
const json = (statusCode: number, body: Record<string, unknown>) => ({ statusCode, headers: { "content-type": "application/json" }, body: JSON.stringify(body) });

export const handler = async (event: { httpMethod: string; queryStringParameters?: Record<string, string | undefined>; body: string | null }) => {
  if (blocked()) return json(403, { message: "Consulta administrativa desabilitada neste ambiente." });
  const sql = database();
  try {
    if (event.httpMethod === "GET") {
      const query = event.queryStringParameters?.q || "";
      const rows = await sql`SELECT g.id, g.full_name, g.phone, g.attendance, g.notes, g.duplicate_status, g.created_at, COALESCE(json_agg(json_build_object('id', c.id, 'full_name', c.full_name, 'phone', c.phone, 'duplicate_status', c.duplicate_status) ORDER BY c.created_at) FILTER (WHERE c.id IS NOT NULL), '[]') AS companions FROM rsvp_guests g LEFT JOIN rsvp_companions c ON c.guest_id = g.id WHERE (${query} = '' OR g.normalized_name LIKE '%' || lower(${query}) || '%' OR g.phone LIKE '%' || ${query} || '%') GROUP BY g.id ORDER BY g.created_at DESC`;
      return json(200, { guests: rows });
    }
    if (event.httpMethod === "PATCH") {
      const input = JSON.parse(event.body || "{}");
      if (!input.id || !["clear", "suspected", "verified_distinct", "confirmed_duplicate"].includes(input.status)) return json(400, { message: "Revisão inválida." });
      await sql`UPDATE rsvp_guests SET duplicate_status=${input.status}, updated_at=NOW() WHERE id=${input.id}`;
      await sql`UPDATE rsvp_companions SET duplicate_status=${input.status}, updated_at=NOW() WHERE guest_id=${input.id}`;
      return json(200, { ok: true });
    }
    if (event.httpMethod === "DELETE") {
      const input = JSON.parse(event.body || "{}");
      if (!input.id) return json(400, { message: "ID obrigatório." });
      await sql`DELETE FROM rsvp_guests WHERE id=${input.id}`;
      return json(200, { ok: true });
    }
    return json(405, { message: "Método não permitido." });
  } catch { return json(500, { message: "Operação não concluída." }); }
};
