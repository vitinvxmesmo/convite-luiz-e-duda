"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import type {CartItem} from "@/types";
import {money} from "@/lib/config";
import GiftImage from "@/components/gifts/GiftImage";

export default function Cart(){
 const [items,setItems]=useState<CartItem[]>([]);
 useEffect(()=>setItems(JSON.parse(localStorage.getItem("ml-cart")||"[]")),[]);
 const save=(x:CartItem[])=>{setItems(x);localStorage.setItem("ml-cart",JSON.stringify(x))};
 const total=items.reduce((a,i)=>a+i.price*i.quantity,0);
 return <main className="min-h-screen px-5 py-10"><div className="mx-auto max-w-5xl"><Link href="/presentes" className="text-xs uppercase tracking-[.2em]">← Voltar à lista</Link><h1 className="mt-8 text-5xl">Seu carrinho</h1><div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_.8fr]"><section>{items.length?items.map(i=><div key={i.id} className="flex items-center justify-between border-b border-[#b7975d55] py-5"><div className="flex items-center gap-4"><GiftImage src={i.imageUrl} alt={i.name} className="h-20 w-24 object-cover"/><div><h2 className="text-2xl">{i.name}</h2><p>{money(i.price)}</p></div></div><div className="flex items-center gap-2"><button className="size-10 border" onClick={()=>save(items.map(x=>x.id===i.id?{...x,quantity:Math.max(1,x.quantity-1)}:x))}>−</button><span>{i.quantity}</span><button className="size-10 border" onClick={()=>save(items.map(x=>x.id===i.id?{...x,quantity:Math.min(x.stock,x.quantity+1)}:x))}>+</button><button className="ml-3 text-xs underline" onClick={()=>save(items.filter(x=>x.id!==i.id))}>Excluir</button></div></div>):<p className="py-16 text-[#6d665d]">Seu carrinho está vazio.</p>}<div className="mt-6 flex justify-between text-2xl"><span>Total</span><strong>{money(total)}</strong></div></section><section className="paper border border-[#b7975d55] p-6"><h2 className="text-3xl">Escolha o pagamento</h2><p className="mt-3 text-[#6d665d]">Na próxima etapa, você preencherá apenas os dados necessários para o método escolhido.</p><div className="mt-7 grid gap-3"><Link href="/checkout/pix" className="btn btn-dark text-center">Pagar com Pix</Link><Link href="/checkout/cartao" className="btn btn-outline text-center">Pagar com Cartão de Crédito</Link></div></section></div></div></main>;
}
