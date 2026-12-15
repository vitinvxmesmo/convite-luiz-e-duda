"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginForm() {
  const router = useRouter(); const [busy, setBusy] = useState(false); const [error, setError] = useState("");
  async function submit(event: React.FormEvent<HTMLFormElement>) { event.preventDefault(); setBusy(true); setError(""); const form = new FormData(event.currentTarget); const response = await fetch("/api/auth/session", { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify({ username: form.get("username"), password: form.get("password") }) }); if (!response.ok) { setError("Usuário ou senha inválidos."); setBusy(false); return; } router.replace("/painel"); router.refresh(); }
  return <form onSubmit={submit} className="paper w-full max-w-md border border-[#b7975d] p-8"><p className="text-xs uppercase tracking-[.3em] text-[#765f35]">M • L</p><h1 className="mt-3 text-5xl">Acesso administrativo</h1><div className="mt-8 grid gap-5"><label>Usuário<input name="username" autoComplete="username" className="field mt-2" required /></label><label>Senha<input name="password" autoComplete="current-password" className="field mt-2" type="password" required /></label>{error ? <p role="alert" className="text-sm text-red-900">{error}</p> : null}<button disabled={busy} className="btn btn-dark">{busy ? "Verificando..." : "Entrar"}</button><p className="text-xs leading-5 text-[#6d665d]">Acesso exclusivo para administradores autorizados.</p></div></form>;
}
