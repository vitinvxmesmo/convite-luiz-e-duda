"use client";

import { useState } from "react";
import GiftsPanel from "./GiftsPanel";
import GuestsManager from "./GuestsManager";

export default function AdminPanel() {
  const [tab, setTab] = useState<"gifts" | "guests">("gifts");
  return <main className="min-h-screen bg-[#eee9df] px-4 py-8 sm:px-6 md:px-10"><div className="mx-auto max-w-6xl"><div className="mb-6 flex gap-2 border-b border-[#b7975d55]"><button className={`btn ${tab === "gifts" ? "btn-dark" : ""}`} onClick={() => setTab("gifts")}>Presentes</button><button className={`btn ${tab === "guests" ? "btn-dark" : ""}`} onClick={() => setTab("guests")}>Convidados</button></div>{tab === "gifts" ? <GiftsPanel /> : <><h1 className="mb-6 text-5xl">Convidados</h1><GuestsManager /></>}</div></main>;
}
