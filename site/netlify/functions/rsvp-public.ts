import { randomUUID } from "node:crypto";
import { database } from "../../lib/neon";
import { normalizeName, normalizePhone } from "../../lib/validation/identity";

type Person = { name?: unknown; phone?: unknown };
type Payload = { primary?: Person; attending?: unknown; companions?: Person[]; notes?: unknown; website?: unknown };

const response = (statusCode: number, body: Record<string, unknown>) => ({ statusCode, headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
const validFullName = (value: string) => normalizeName(value).split(" ").filter(Boolean).length >= 2;

export const handler = async (event: { httpMethod: string; headers: Record<string, string | undefined>; body: string | null }) => {
  if (event.httpMethod !== "POST") return response(405, { message: "Método não permitido." });
  let payload: Payload;
  try { payload = JSON.parse(event.body || "{}"); } catch { return response(400, { message: "Dados inválidos." }); }
  if (typeof payload.website === "string" && payload.website) return response(400, { message: "Dados inválidos." });
  const primary = payload.primary || {};
  const primaryName = typeof primary.name === "string" ? primary.name.trim() : "";
  if (!validFullName(primaryName) || typeof primary.phone !== "string") return response(400, { message: "Informe nome completo e telefone válidos." });
  let normalizedPhone: string;
  try { normalizedPhone = normalizePhone(primary.phone); } catch { return response(400, { message: "Informe um telefone válido." }); }
  const attending = payload.attending === true;
  const companions = attending && Array.isArray(payload.companions) ? payload.companions : [];
  if (companions.length > 5) return response(400, { message: "Quantidade de acompanhantes inválida." });
  const normalizedName = normalizeName(primaryName);
  const people = [{ name: primaryName, normalizedName, phone: primary.phone, normalizedPhone, kind: "guest" as const }, ...companions.map((person) => {
    const name = typeof person?.name === "string" ? person.name.trim() : "";
    if (!validFullName(name)) throw new Error("COMPANION_NAME");
    const phone = typeof person.phone === "string" && person.phone.trim() ? person.phone.trim() : null;
    return { name, normalizedName: normalizeName(name), phone, normalizedPhone: phone ? normalizePhone(phone) : null, kind: "companion" as const };
  })];
  if (new Set(people.map((person) => person.normalizedName)).size !== people.length) return response(409, { message: "Não repita nomes dentro da mesma confirmação." });
  const sql = database();
  const ip = (event.headers["x-forwarded-for"] || "unknown").split(",")[0].trim().slice(0, 80);
  const rate = await sql`INSERT INTO rsvp_rate_limits (rate_key, request_count) VALUES (${ip}, 1) ON CONFLICT (rate_key) DO UPDATE SET request_count = CASE WHEN NOW() - rsvp_rate_limits.window_started_at > INTERVAL '10 minutes' THEN 1 ELSE rsvp_rate_limits.request_count + 1 END, window_started_at = CASE WHEN NOW() - rsvp_rate_limits.window_started_at > INTERVAL '10 minutes' THEN NOW() ELSE rsvp_rate_limits.window_started_at END RETURNING request_count`;
  if (Number(rate[0]?.request_count) > 8) return response(429, { message: "Aguarde alguns minutos antes de tentar novamente." });
  const existing = await sql`SELECT normalized_name, normalized_phone FROM rsvp_identity_keys WHERE normalized_name = ANY(${people.map((person) => person.normalizedName)})`;
  const exact = existing.some((row) => row.normalized_phone && people.some((person) => person.normalizedName === row.normalized_name && person.normalizedPhone === row.normalized_phone));
  if (exact) return response(409, { message: "Esta confirmação já foi registrada." });
  const suspected = existing.some((row) => people.some((person) => person.normalizedName === row.normalized_name));
  const guestId = randomUUID();
  const guestStatus = suspected ? "suspected" : "clear";
  const queries = [sql`INSERT INTO rsvp_guests (id, full_name, normalized_name, phone, normalized_phone, attendance, notes, duplicate_status) VALUES (${guestId}, ${primaryName}, ${normalizedName}, ${primary.phone}, ${normalizedPhone}, ${attending}, ${typeof payload.notes === "string" ? payload.notes.trim().slice(0, 500) : ""}, ${guestStatus})`, sql`INSERT INTO rsvp_identity_keys (normalized_name, normalized_phone, guest_id, duplicate_status) VALUES (${normalizedName}, ${normalizedPhone}, ${guestId}, ${guestStatus})`];
  for (const person of people.slice(1)) { const id = randomUUID(); queries.push(sql`INSERT INTO rsvp_companions (id, guest_id, full_name, normalized_name, phone, normalized_phone, duplicate_status) VALUES (${id}, ${guestId}, ${person.name}, ${person.normalizedName}, ${person.phone}, ${person.normalizedPhone}, ${suspected ? "suspected" : "clear"})`, sql`INSERT INTO rsvp_identity_keys (normalized_name, normalized_phone, companion_id, duplicate_status) VALUES (${person.normalizedName}, ${person.normalizedPhone}, ${id}, ${suspected ? "suspected" : "clear"})`); }
  try { await sql.transaction(queries); } catch (error) { if (error instanceof Error && /rsvp_identity_exact_idx|duplicate key/i.test(error.message)) return response(409, { message: "Esta confirmação já foi registrada." }); return response(500, { message: "Não foi possível salvar a confirmação." }); }
  return response(201, { ok: true, message: "Presença registrada com sucesso." });
};
