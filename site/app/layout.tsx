import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";
const serif=Cormorant_Garamond({subsets:["latin"],variable:"--font-serif",weight:["400","500","600"]});
const sans=Montserrat({subsets:["latin"],variable:"--font-sans"});
const shareTitle="Luiz Otávio & Duda | Nosso Casamento";
const shareDescription="Você é nosso convidado especial! Clique aqui para acessar nosso convite.";
const shareUrl="https://luizotavioeduda.voxtor.app/";
const shareImage={url:"/images/capa_link_og.jpg",width:1200,height:630,type:"image/jpeg",alt:"Luiz Otávio e Duda"};
export const metadata:Metadata={
  metadataBase:new URL(shareUrl),
  title:shareTitle,
  description:shareDescription,
  alternates:{canonical:shareUrl},
  openGraph:{title:shareTitle,description:shareDescription,url:shareUrl,type:"website",locale:"pt_BR",siteName:"Luiz Otávio & Duda",images:[{...shareImage,secureUrl:"https://luizotavioeduda.voxtor.app/images/capa_link_og.jpg"}]},
  twitter:{card:"summary_large_image",title:shareTitle,description:shareDescription,images:[shareImage.url]},
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body className={`${serif.variable} ${sans.variable}`}>{children}</body></html>}
