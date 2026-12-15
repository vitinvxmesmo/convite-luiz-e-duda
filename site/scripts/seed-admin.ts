import { randomBytes, scryptSync } from "node:crypto";
import { database } from "../lib/neon";

const username = "admin";
const password = "123456";
const salt = randomBytes(16).toString("hex");
const hash = `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
async function main() { const sql = database(); await sql`CREATE TABLE IF NOT EXISTS admin_users (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), username TEXT NOT NULL UNIQUE, password_hash TEXT NOT NULL, active BOOLEAN NOT NULL DEFAULT TRUE, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW())`; await sql`CREATE TABLE IF NOT EXISTS admin_sessions (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), user_id UUID NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE, token_hash TEXT NOT NULL UNIQUE, expires_at TIMESTAMPTZ NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW())`; await sql`INSERT INTO admin_users (username, password_hash) VALUES (${username}, ${hash}) ON CONFLICT (username) DO UPDATE SET password_hash=EXCLUDED.password_hash, active=TRUE, updated_at=NOW()`; console.log("Admin Neon criado/atualizado: admin"); }
main();
