import { neon } from "@neondatabase/serverless";
import { adminDb, firebaseConfigured } from "../lib/firebase/admin";
import { normalizeName, normalizePhone } from "../lib/validation/identity";

const apply = process.argv.includes("--apply");
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL não configurada.");
if (!firebaseConfigured()) throw new Error("Firebase Admin não configurado.");
const sql = neon(process.env.DATABASE_URL);
const groups = await adminDb().collection("rsvpGroups").get();
let companions = 0;
let imported = 0;
let skipped = 0;
for (const group of groups.docs) {
  const data = group.data();
  const people = await Promise.all((data.attendeeIds || []).map(async (id: string) => (await adminDb().collection("attendees").doc(id).get()).data()));
  const primary = people.find((person) => person?.role === "primary");
  if (!primary?.name || !primary.phone) { skipped += 1; continue; }
  if (!apply) { imported += 1; companions += people.filter((person) => person?.role === "companion").length; continue; }
  const normalizedName = normalizeName(primary.name);
  const normalizedPhone = normalizePhone(primary.phone);
  const existing = await sql`SELECT id FROM rsvp_guests WHERE normalized_name=${normalizedName} AND normalized_phone=${normalizedPhone}`;
  if (existing.length) { skipped += 1; continue; }
  const guest = await sql`INSERT INTO rsvp_guests (full_name, normalized_name, phone, normalized_phone, attendance, notes) VALUES (${primary.name}, ${normalizedName}, ${primary.phone}, ${normalizedPhone}, ${Boolean(data.attending)}, ${data.notes || ""}) RETURNING id`;
  await sql`INSERT INTO rsvp_identity_keys (normalized_name, normalized_phone, guest_id) VALUES (${normalizedName}, ${normalizedPhone}, ${guest[0].id})`;
  for (const person of people.filter((candidate) => candidate?.role === "companion" && candidate.name)) {
    const name = normalizeName(person.name);
    const phone = person.phone ? normalizePhone(person.phone) : null;
    const companion = await sql`INSERT INTO rsvp_companions (guest_id, full_name, normalized_name, phone, normalized_phone, duplicate_status) VALUES (${guest[0].id}, ${person.name}, ${name}, ${person.phone || null}, ${phone}, 'suspected') RETURNING id`;
    await sql`INSERT INTO rsvp_identity_keys (normalized_name, normalized_phone, companion_id, duplicate_status) VALUES (${name}, ${phone}, ${companion[0].id}, 'suspected')`;
    companions += 1;
  }
  imported += 1;
}
console.log(JSON.stringify({ mode: apply ? "apply" : "dry-run", groups: groups.size, imported, companions, skipped }));
