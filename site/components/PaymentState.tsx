import Link from "next/link";

export default function PaymentState({kind,order}:{kind:"success"|"pending"|"error";order?:string}){
  const copy={success:["Pagamento confirmado!","Seu Pix foi recebido com sucesso. Muito obrigado pelo carinho e pelo presente!"],pending:["Pagamento em análise","Assim que o Mercado Pago confirmar, o pedido será atualizado automaticamente."],error:["O pagamento não foi concluído","Nenhuma cobrança foi confirmada. Você pode voltar ao carrinho e tentar novamente."]}[kind];
  return <main className="grid min-h-[100dvh] place-items-center p-5"><div className="paper max-w-xl border border-[#b7975d55] p-10 text-center"><p className="text-xs uppercase tracking-[.3em] text-[#8a7042]">M • L</p><h1 className="mt-5 text-5xl">{copy[0]}</h1><p className="mt-5 leading-7 text-[#6d665d]">{copy[1]}</p>{kind==="success"&&order&&<p className="mt-6 text-xs uppercase tracking-[.18em] text-[#8a7042]">Pedido {order}</p>}<Link className="btn btn-dark mt-8" href={kind==="error"?"/presentes/carrinho":"/convite"}>{kind==="error"?"Voltar ao carrinho":"Voltar ao convite"}</Link></div></main>;
}
