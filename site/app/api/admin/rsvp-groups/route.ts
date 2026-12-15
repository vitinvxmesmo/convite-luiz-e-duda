import { NextResponse } from "next/server";
import { database } from "@/lib/neon";

type CompanionRow = { id: string; full_name: string; phone: string | null };
type GuestRow = { id: string; full_name: string; phone: string | null; attendance: boolean; notes: string; created_at: string; companions: CompanionRow[] };
const privateJson = (body: unknown, init?: ResponseInit) => NextResponse.json(body, { ...init, headers: { ...init?.headers, "Cache-Control": "private, no-store" } });

export async function GET(request: Request) {
  try {
    const { requireAdmin } = await import("@/lib/firebase/auth");
    await requireAdmin(request);
  } catch {
    return privateJson({ message: "Não autorizado." }, { status: 401 });
  }
  try {
    const sql = database();
    const rows = await sql`SELECT g.id, g.full_name, g.phone, g.attendance, g.notes, g.created_at,
      COALESCE(json_agg(json_build_object('id', c.id, 'full_name', c.full_name, 'phone', c.phone)
        ORDER BY c.created_at) FILTER (WHERE c.id IS NOT NULL), '[]'::json) AS companions
      FROM rsvp_guests g LEFT JOIN rsvp_companions c ON c.guest_id = g.id
      GROUP BY g.id ORDER BY g.created_at DESC LIMIT 200`;
    const groups = (rows as unknown as GuestRow[]).map((row) => {
      const companions = Array.isArray(row.companions) ? row.companions : [];
      const attendees = [
        { id: row.id, name: row.full_name, normalizedPhone: row.phone || "", role: "primary", attending: row.attendance },
        ...companions.map((c) => ({ id: c.id, name: c.full_name, normalizedPhone: c.phone || "", role: "companion", attending: row.attendance })),
      ];
      return { id: row.id, attending: row.attendance, totalPeople: attendees.length, notes: row.notes, createdAt: row.created_at, attendees };
    });
    return privateJson({ groups });
  } catch { return privateJson({ message: "Não foi possível carregar os convidados." }, { status: 500 }); }
}
