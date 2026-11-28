import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";
const serif=Cormorant_Garamond({subsets:["latin"],variable:"--font-serif",weight:["400","500","600"]});
const sans=Montserrat({subsets:["latin"],variable:"--font-sans"});
export const metadata:Metadata={title:"Maria Eduarda & Luiz Otavio | Noivado",description:"Convite e lista de presentes"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body className={`${serif.variable} ${sans.variable}`}>{children}</body></html>}
