"use client";
import Link from "next/link";
import { useEffect,useState } from "react";
import type { CartItem } from "@/types";
import { money } from "@/lib/config";
import CardPayment from "@/components/gifts/CardPayment";

export default function CardCheckout(){
  const [items,setItems]=useState<CartItem[]>([]),[error,setError]=useState("");
  useEffect(()=>setItems(JSON.parse(localStorage.getItem("ml-cart")||"[]")),[]);
  const total=items.reduce((sum,item)=>sum+item.price*item.quantity,0);
  const getBuyer=()=>Object.fromEntries(new FormData(document.querySelector("form") as HTMLFormElement));
  const success=(data:unknown)=>{const result=data as {orderId:string;status?:string;statusDetail?:string};if(result.status==="rejected"){setError("O Mercado Pago recusou este cartão por segurança. Tente outro cartão ou use Pix.");return}if(result.status!=="approved"){setError("O pagamento ficou em análise. Aguarde a confirmação do Mercado Pago.");return}localStorage.removeItem("ml-cart");window.location.assign(`/pagamento/sucesso?order=${encodeURIComponent(result.orderId)}`)};
  return <main className="min-h-screen px-5 py-10"><div className="mx-auto max-w-xl"><Link href="/checkout" className="text-xs uppercase tracking-[.2em]">← Voltar ao pagamento</Link><section className="paper mt-8 border border-[#b7975d55] p-7"><p className="text-xs uppercase tracking-[.3em] text-[#8a7042]">Pagamento seguro</p><h1 className="mt-4 text-4xl">Cartão de crédito</h1><p className="mt-3 text-[#6d665d]">Total: <strong>{money(total)}</strong></p><form className="mt-6 grid gap-4"><label>Nome completo<input required name="name" className="field mt-2"/></label><label>Telefone<input required name="phone" className="field mt-2"/></label><label>E-mail<input required name="email" type="email" className="field mt-2"/></label><label>CPF<input required name="cpf" inputMode="numeric" className="field mt-2"/></label>{error&&<p role="alert" className="text-sm text-red-800">{error}</p>}</form>{items.length?<CardPayment items={items.map(i=>({giftId:i.id,quantity:i.quantity}))} amount={total} getBuyer={getBuyer} onSuccess={success} onError={setError}/>:<p className="mt-6 text-[#6d665d]">Seu carrinho está vazio.</p>}</section></div></main>;
}
