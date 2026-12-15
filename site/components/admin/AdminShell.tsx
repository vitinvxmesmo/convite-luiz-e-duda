"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Gift, LayoutDashboard, LogOut, Settings, ShoppingBag, Users } from "lucide-react";
import { useState } from "react";

const nav = [
  { label: "Visão geral", href: "/painel", icon: LayoutDashboard },
  { label: "Convidados", href: "/painel/convidados", icon: Users },
  { label: "Presentes", href: "/painel/presentes", icon: Gift },
  { label: "Pedidos", href: "/painel/pedidos", icon: ShoppingBag },
  { label: "Configurações", href: "/painel/configuracoes", icon: Settings },
];

export default function AdminShell({ title, children }: { title: string; children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  async function logout() { setBusy(true); await fetch("/api/auth/session", { method: "DELETE", credentials: "same-origin" }); router.replace("/painel/login"); router.refresh(); }
  return <main className="min-h-screen bg-[#eee9df]"><DesktopNav path={path} onLogout={logout} busy={busy} /><section className="px-4 py-6 sm:px-6 md:ml-64 md:p-10"><p className="hidden text-xs uppercase tracking-[.3em] text-[#765f35] md:block">Painel administrativo</p><h1 className="text-4xl md:mt-2 md:text-5xl">{title}</h1><div className="mt-6 md:mt-8">{children}</div></section></main>;
}

function DesktopNav({ path, onLogout, busy }: { path: string; onLogout: () => void; busy: boolean }) { return <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-[#b7975d55] bg-[#171612] p-6 text-white md:block"><Link href="/painel" className="serif text-3xl">M • L</Link><p className="mt-2 text-[9px] uppercase tracking-[.3em] text-white/45">Administração</p><nav className="mt-9 grid gap-1">{nav.map(({ label, href, icon: Icon }) => { const active = href === "/painel" ? path === href : path.startsWith(href); return <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`flex min-h-12 items-center gap-3 border-l-2 px-4 text-sm ${active ? "border-[#b7975d] bg-white/8 text-white" : "border-transparent text-white/65 hover:text-white"}`}><Icon size={18} />{label}</Link>; })}<button onClick={onLogout} disabled={busy} className="mt-5 flex min-h-12 items-center gap-3 border-l-2 border-transparent px-4 text-sm text-white/65"><LogOut size={18} />{busy ? "Saindo..." : "Sair"}</button></nav></aside>; }
