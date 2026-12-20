import { NextResponse } from "next/server";
import { saveRsvp } from "@/lib/rsvp-public";
import { rsvpSchema } from "@/lib/validation/schemas";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let json: unknown;
  try { json = await request.json(); } catch { return NextResponse.json({ code: "INVALID_JSON", message: "Não foi possível ler os dados." }, { status: 400 }); }
  const parsed = rsvpSchema.safeParse(json);
  if (!parsed.success) return NextResponse.json({ code: "VALIDATION_ERROR", message: "Revise os campos destacados.", fields: parsed.error.flatten().fieldErrors }, { status: 400 });
  try {
    const ip = (request.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim().slice(0, 80);
    const result = await saveRsvp(parsed.data, ip);
    return NextResponse.json(result.body, { status: result.status });
  } catch { return NextResponse.json({ message: "Não foi possível salvar a confirmação." }, { status: 500 }); }
}
