import { NextResponse } from "next/server";
import { adminAuth } from "@/lib/firebase/admin";
import { verifyAdminToken } from "@/lib/firebase/auth";

const headers = { "Cache-Control": "private, no-store" };

export async function POST(request: Request) {
  try {
    const { idToken } = await request.json();
    await verifyAdminToken(idToken);
    const session = await adminAuth().createSessionCookie(idToken, { expiresIn: 60 * 60 * 24 * 5 * 1000 });
    const response = NextResponse.json({ ok: true }, { headers });
    response.cookies.set("admin_session", session, { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 5 });
    return response;
  } catch (error) {
    console.error("[admin-auth] session creation failed", { reason: error instanceof Error ? error.name : "unknown" });
    return NextResponse.json({ message: "Acesso não autorizado." }, { status: 401, headers });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true }, { headers });
  response.cookies.set("admin_session", "", { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 0 });
  return response;
}
