"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Search, ShoppingBag } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { money } from "@/lib/config";
import type { CartItem, Gift } from "@/types";
import GiftImage from "@/components/gifts/GiftImage";

const read = (): CartItem[] => {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem("ml-cart") || "[]"); } catch { return []; }
};

export default function GiftCatalog() {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("asc");
  const [range, setRange] = useState("all");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [addedName, setAddedName] = useState("");
  const [cartPulse, setCartPulse] = useState(false);
  const [gifts, setGifts] = useState<Gift[]>([]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setCart(read());
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    fetch(window.location.hostname === "localhost" ? "/api/local/gifts-list" : "/.netlify/functions/gifts-list")
      .then((response) => response.ok ? response.json() : Promise.reject(new Error("load")))
      .then((rows: Array<{ id: string; name: string; price_cents: number; stock_quantity: number; image_url: string; category: string | null; active: boolean }>) => setGifts(rows.map((row) => ({ id: row.id, name: row.name, description: "Uma escolha para o nosso novo lar.", imageUrl: row.image_url, price: row.price_cents / 100, stock: row.stock_quantity, purchasedQuantity: 0, active: row.active, featured: false }))))
      .catch(() => setGifts([]));
  }, []);

  const filteredGifts = useMemo(() => gifts.filter(g => g.name.toLowerCase().includes(q.toLowerCase()) && (range === "all" || (range === "low" ? g.price < 200 : g.price >= 200))).sort((a, b) => sort === "asc" ? a.price - b.price : b.price - a.price), [gifts, q, sort, range]);

  function add(g: Gift) {
    const next = cart.some(i => i.id === g.id)
      ? cart.map(i => i.id === g.id ? { ...i, quantity: Math.min(i.quantity + 1, g.stock) } : i)
      : [...cart, { ...g, quantity: 1 }];
    setCart(next);
    localStorage.setItem("ml-cart", JSON.stringify(next));
    setAddedName(g.name);
    setCartPulse(true);
    window.setTimeout(() => setAddedName(""), 2200);
    window.setTimeout(() => setCartPulse(false), 550);
  }

  const totalItems = cart.reduce((a, i) => a + i.quantity, 0);

  return <main className="min-h-screen bg-[#f5f0e5]">
    <header className="border-b border-[#b7975d55] px-5 py-5"><div className="mx-auto flex max-w-6xl items-center justify-between">
      <Link href="/convite" className="serif text-xl">M • L</Link>
      <Link href="/checkout" className="relative grid size-12 place-items-center" aria-label="Carrinho">
        <motion.span animate={cartPulse ? { scale: [1, 1.35, 1], rotate: [0, -8, 8, 0] } : { scale: 1 }} transition={{ duration: .45 }}><ShoppingBag /></motion.span>
        {hydrated && <motion.span key={totalItems} initial={{ scale: .5 }} animate={{ scale: 1 }} className="absolute right-0 top-0 grid size-5 place-items-center rounded-full bg-[#171612] text-[10px] text-white">{totalItems}</motion.span>}
      </Link>
    </div></header>
    <section className="mx-auto max-w-6xl px-5 py-12 md:py-20">
      <p className="text-xs uppercase tracking-[.35em] text-[#8a7042]">Com carinho</p><h1 className="mt-3 text-5xl md:text-7xl">Nossa lista de presentes</h1>
      <p className="mt-5 max-w-2xl leading-7 text-[#6d665d]">Sua presença é o que realmente importa. Mas, se desejar nos presentear, reunimos algumas escolhas que farão parte do nosso novo capítulo.</p>
      <div className="mt-10 grid gap-3 border-y border-[#b7975d55] py-5 md:grid-cols-3">
        <label className="relative"><span className="sr-only">Pesquisar</span><Search className="absolute left-3 top-3" size={18}/><input value={q} onChange={e => setQ(e.target.value)} placeholder="Pesquisar presente" className="field pl-10"/></label>
        <select aria-label="Faixa de preço" value={range} onChange={e => setRange(e.target.value)} className="field"><option value="all">Todos os valores</option><option value="low">Até R$ 200</option><option value="high">Acima de R$ 200</option></select>
        <select aria-label="Ordenação" value={sort} onChange={e => setSort(e.target.value)} className="field"><option value="asc">Menor valor</option><option value="desc">Maior valor</option></select>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{filteredGifts.map(g => <motion.article key={g.id} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="group border border-[#b7975d55] bg-[#faf7f0] p-3">
        <div className="relative aspect-[4/3] overflow-hidden bg-[#d8c8ad]"><GiftImage src={g.imageUrl} alt={g.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/></div>
        <div className="p-4"><p className="text-[9px] uppercase tracking-[.25em] text-[#8a7042]">{g.featured ? "Escolha em destaque" : "Nosso novo capítulo"}</p><h2 className="mt-2 text-3xl">{g.name}</h2><p className="mt-2 min-h-12 text-sm leading-6 text-[#6d665d]">{g.description}</p>
          <div className="mt-5 flex items-end justify-between"><div><strong className="serif text-2xl font-medium">{money(g.price)}</strong><p className="text-[10px] text-[#6d665d]">{g.stock} disponíveis</p></div>
            <motion.button whileTap={{ scale: .94 }} whileHover={{ y: -2 }} onClick={() => add(g)} disabled={!g.stock} className="btn btn-dark disabled:cursor-not-allowed disabled:opacity-40">{g.stock ? "Adicionar" : "Indisponível"}</motion.button>
          </div>
        </div>
      </motion.article>)}</div>
      {!filteredGifts.length && <p className="py-20 text-center text-[#6d665d]">Nenhum presente encontrado.</p>}
    </section>
    <AnimatePresence>{addedName && <motion.div initial={{ opacity: 0, y: 18, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: .96 }} className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 border border-[#b7975d55] bg-[#171612] px-5 py-3 text-sm text-white shadow-xl" role="status"><span className="text-[#d8b978]">Adicionado ao carrinho:</span> {addedName}</motion.div>}</AnimatePresence>
  </main>;
}
