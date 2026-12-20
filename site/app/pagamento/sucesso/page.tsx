import PaymentState from "@/components/PaymentState";

export default async function Page({searchParams}:{searchParams:Promise<{order?:string}>}){
  const params=await searchParams;
  return <PaymentState kind="success" order={params.order}/>;
}
