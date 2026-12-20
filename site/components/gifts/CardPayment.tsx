"use client";
import { Payment, initMercadoPago } from "@mercadopago/sdk-react";
import Link from "next/link";
import { useState } from "react";

type Props={items:{giftId:string;quantity:number}[];getBuyer:()=>Record<string,unknown>;amount:number;onSuccess:(data:unknown)=>void;onError:(message:string)=>void};
export default function CardPayment({items,getBuyer,amount,onSuccess,onError}:Props){
  const [open,setOpen]=useState(false),[busy,setBusy]=useState(false);
  const publicKey=process.env.NEXT_PUBLIC_MERCADO_PAGO_PUBLIC_KEY;
  if(!publicKey)return null;
  if(typeof window!=="undefined"&&window.location.pathname!=="/checkout/cartao")return <Link href="/checkout/cartao" className="btn btn-outline mt-3 w-full">Pagar com Cartão de Crédito</Link>;
  if(amount<0.5)return <p className="mt-4 text-sm text-[#8a7042]">O Mercado Pago aceita cartão a partir de R$ 0,50. Escolha um presente de valor maior para pagar com cartão.</p>;
  if(open)initMercadoPago(publicKey,{locale:"pt-BR"});
  if(!open)return <button type="button" className="btn btn-outline mt-3 w-full" onClick={()=>setOpen(true)}>Pagar com Cartão de Crédito</button>;
  return <div className="mt-5 border-t border-[#b7975d55] pt-5"><p className="mb-4 text-sm text-[#6d665d]">Dados do cartão</p><Payment initialization={{amount}} customization={{paymentMethods:{creditCard:"all"},visual:{style:{customVariables:{baseColor:"#171512"}}}}} onSubmit={async(formData)=>{const f=(formData as any).formData||formData;setBusy(true);try{const r=await fetch("/api/checkout-card",{method:"POST",headers:{"content-type":"application/json","x-idempotency-key":crypto.randomUUID()},body:JSON.stringify({items,buyer:getBuyer(),card:{token:f.token,paymentMethodId:f.payment_method_id,issuerId:f.issuer_id,installments:f.installments,identificationType:f.payer?.identification?.type,identificationNumber:f.payer?.identification?.number}})});const data=await r.json();if(!r.ok)throw new Error(data.error||"Não foi possível criar o pagamento com cartão.");onSuccess(data)}catch(error){onError(error instanceof Error?error.message:"Não foi possível criar o pagamento com cartão.")}finally{setBusy(false)}}} onReady={()=>undefined} onError={()=>onError("Confira os dados do cartão e tente novamente.")}/>{busy&&<p className="mt-3 text-sm text-[#6d665d]">Processando cartão...</p>}</div>;
}
