"use client";

import { useEffect, useState } from "react";
import GiftImage from "@/components/gifts/GiftImage";

type Gift = { id: string; name: string; price_cents: number; stock_quantity: number; image_url: string; category: string | null; active: boolean };
type Form = { name: string; price: string; quantity: string; imageUrl: string; category: string };
const empty: Form = { name: "", price: "", quantity: "1", imageUrl: "", category: "" };

function toCents(value: string) { return Math.round(Number(value.replace(",", ".")) * 100); }

export default function GiftsPanel() {
  const [gifts, setGifts] = useState<Gift[]>([]);
  const [form, setForm] = useState<Form>(empty);
  const [editing, setEditing] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function load() {
    const response = await fetch(window.location.hostname === "localhost" ? "/api/local/gifts-admin" : "/.netlify/functions/gifts-admin");
    if (!response.ok) throw new Error("Não foi possível carregar os produtos.");
    setGifts(await response.json());
  }

  useEffect(() => {
    const timer = window.setTimeout(() => { load().catch((reason: Error) => setError(reason.message)); }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function edit(gift: Gift) {
    setEditing(gift.id);
    setForm({ name: gift.name, price: (gift.price_cents / 100).toFixed(2), quantity: String(gift.stock_quantity), imageUrl: gift.image_url, category: gift.category || "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function save(event: React.FormEvent) {
    event.preventDefault(); setError(""); setMessage("");
    const response = await fetch(window.location.hostname === "localhost" ? "/api/local/gifts-admin" : "/.netlify/functions/gifts-admin", { method: editing ? "PUT" : "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: editing || undefined, name: form.name, priceCents: toCents(form.price), stockQuantity: Number(form.quantity), imageUrl: form.imageUrl, category: form.category || null, active: true }) });
    if (!response.ok) { setError((await response.json()).error || "Não foi possível salvar."); return; }
    setForm(empty); setEditing(null); setMessage("Produto salvo."); await load();
  }

  async function remove(id: string) {
    if (!window.confirm("Excluir este produto?")) return;
    const response = await fetch(window.location.hostname === "localhost" ? "/api/local/gifts-admin" : "/.netlify/functions/gifts-admin", { method: "DELETE", headers: { "content-type": "application/json" }, body: JSON.stringify({ id, name: "", priceCents: 0, stockQuantity: 0, imageUrl: "" }) });
    if (!response.ok) { setError("Não foi possível excluir o produto."); return; }
    await load(); setMessage("Produto excluído.");
  }

  async function toggle(gift: Gift) {
    await fetch(window.location.hostname === "localhost" ? "/api/local/gifts-admin" : "/.netlify/functions/gifts-admin", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: gift.id, name: gift.name, priceCents: gift.price_cents, stockQuantity: gift.stock_quantity, imageUrl: gift.image_url, category: gift.category, active: !gift.active }) });
    await load();
  }

  return <main className="min-h-screen bg-[#eee9df] px-4 py-8 sm:px-6 md:px-10"><div className="mx-auto max-w-6xl"><p className="text-xs uppercase tracking-[.3em] text-[#765f35]">Administração</p><h1 className="mt-2 text-5xl">Lista de presentes</h1><p className="mt-3 text-sm text-[#6d665d]">Gerencie os produtos disponíveis no site.</p>
    <form onSubmit={save} className="mt-8 grid gap-4 border border-[#b7975d55] bg-[#faf7f0] p-5 md:grid-cols-2"><h2 className="md:col-span-2 text-3xl">{editing ? "Editar produto" : "Cadastrar produto"}</h2><label>Nome<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="field mt-2"/></label><label>Preço (R$)<input required inputMode="decimal" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} className="field mt-2"/></label><label>Quantidade<input required type="number" min="0" value={form.quantity} onChange={e => setForm({ ...form, quantity: e.target.value })} className="field mt-2"/></label><label>Categoria (opcional)<input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="field mt-2"/></label><label className="md:col-span-2">URL da fotografia<input required type="url" value={form.imageUrl} onChange={e => setForm({ ...form, imageUrl: e.target.value })} className="field mt-2"/>{form.imageUrl && <GiftImage src={form.imageUrl} alt="Pré-visualização" className="mt-3 h-40 w-60 object-contain bg-white"/>}</label><div className="flex gap-3 md:col-span-2"><button className="btn btn-dark">{editing ? "Salvar alterações" : "Cadastrar produto"}</button>{editing && <button type="button" className="btn" onClick={() => { setEditing(null); setForm(empty); }}>Cancelar</button>}</div></form>
    {message && <p role="status" className="mt-4 text-sm text-green-800">{message}</p>}{error && <p role="alert" className="mt-4 text-sm text-red-800">{error}</p>}
    <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{gifts.map(gift => <article key={gift.id} className="border border-[#b7975d55] bg-[#faf7f0] p-3"><div className="relative aspect-[4/3] bg-white"><GiftImage src={gift.image_url} alt={gift.name} className="h-full w-full object-contain"/></div><h2 className="mt-3 text-2xl">{gift.name}</h2><p className="text-sm text-[#6d665d]">R$ {(gift.price_cents / 100).toFixed(2).replace(".", ",")} · Quantidade: {gift.stock_quantity}</p><p className="mt-1 text-xs uppercase tracking-wider">{gift.active ? "Ativo" : "Desativado"}</p><div className="mt-4 flex flex-wrap gap-2"><button className="btn" onClick={() => edit(gift)}>Editar</button><button className="btn" onClick={() => toggle(gift)}>{gift.active ? "Desativar" : "Ativar"}</button><button className="btn text-red-800" onClick={() => remove(gift.id)}>Excluir</button></div></article>)}</section>
  </div></main>;
}
