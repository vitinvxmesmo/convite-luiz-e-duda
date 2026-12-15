import { NextResponse } from "next/server";
import { adminSessionCookie, createAdminSession, destroyAdminSession } from "@/lib/admin-auth";
const headers = { "Cache-Control": "private, no-store" };
export async function POST(request: Request) { try { const { username, password } = await request.json(); const token = await createAdminSession(String(username || ""), String(password || "")); const response = NextResponse.json({ ok: true }, { headers }); response.cookies.set(adminSessionCookie(token)); return response; } catch { return NextResponse.json({ message: "Usuário ou senha inválidos." }, { status: 401, headers }); } }
export async function DELETE(request: Request) { try { await destroyAdminSession(request); } catch {} const response = NextResponse.json({ ok: true }, { headers }); response.cookies.set({ ...adminSessionCookie(""), maxAge: 0 }); return response; }
