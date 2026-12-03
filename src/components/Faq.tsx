"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/lib/site";
export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (<div className="divide-y divide-navy/10 rounded-xl border border-navy/10 bg-white">{FAQS.map(([q, a], i) => (
    <div key={q}><h3><button aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left text-lg font-semibold">{q}<ChevronDown className={`shrink-0 transition ${open === i ? "rotate-180" : ""}`} aria-hidden /></button></h3>
      <div id={`faq-${i}`} hidden={open !== i} className="px-5 pb-5 text-navy/80">{a}</div></div>))}</div>);
}
