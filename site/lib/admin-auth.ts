import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { database } from "@/lib/neon";

const SESSION_SECONDS = 60 * 60 * 24 * 5;
const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");
function validPassword(password: string, stored: string) { const [salt, hex] = stored.split(":"); if (!salt || !hex) return false; const actual = scryptSync(password, salt, 64); const expected = Buffer.from(hex, "hex"); return actual.length === expected.length && timingSafeEqual(actual, expected); }

export async function createAdminSession(username: string, password: string) {
  const sql = database();
  const [user] = await sql`SELECT id, password_hash FROM admin_users WHERE username=${username} AND active=TRUE`;
  if (!user || !validPassword(password, String(user.password_hash))) throw new Error("INVALID_CREDENTIALS");
  const token = randomBytes(32).toString("base64url");
  await sql`DELETE FROM admin_sessions WHERE expires_at < NOW()`;
  await sql`INSERT INTO admin_sessions (user_id, token_hash, expires_at) VALUES (${user.id}, ${hashToken(token)}, NOW() + INTERVAL '5 days')`;
  return token;
}

export async function requireAdmin(request?: Request) {
  const bearer = request?.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  const token = bearer || (await cookies()).get("admin_session")?.value;
  if (!token) throw new Error("UNAUTHORIZED");
  const sql = database();
  const [user] = await sql`SELECT u.id, u.username FROM admin_sessions s JOIN admin_users u ON u.id=s.user_id WHERE s.token_hash=${hashToken(token)} AND s.expires_at > NOW() AND u.active=TRUE`;
  if (!user) throw new Error("UNAUTHORIZED");
  return user;
}

export async function destroyAdminSession(request: Request) {
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") || (await cookies()).get("admin_session")?.value;
  if (token) await database()`DELETE FROM admin_sessions WHERE token_hash=${hashToken(token)}`;
}

export const adminSessionCookie = (token: string) => ({ name: "admin_session", value: token, httpOnly: true, secure: true, sameSite: "lax" as const, path: "/", maxAge: SESSION_SECONDS });
