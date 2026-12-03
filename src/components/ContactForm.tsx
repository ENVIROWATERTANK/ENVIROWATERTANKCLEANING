"use client";
import { useState } from "react";
import { SERVICES, waLink } from "@/lib/site";
const clean = (s: string) => s.replace(/[<>]/g, "").trim().slice(0, 300);
export default function ContactForm() {
  const [err, setErr] = useState<Record<string, string>>({});
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("website")) return; // honeypot
    const v = { name: clean(String(f.get("name") || "")), phone: clean(String(f.get("phone") || "")), service: clean(String(f.get("service") || "")), address: clean(String(f.get("address") || "")), message: clean(String(f.get("message") || "")) };
    const errors: Record<string, string> = {};
    if (v.name.length < 2) errors.name = "Enter your name.";
    if (!/^(\+92|0)?3\d{9}$/.test(v.phone.replace(/[\s-]/g, ""))) errors.phone = "Enter a valid mobile number, e.g. 03XXXXXXXXX.";
    if (!v.service) errors.service = "Choose a service.";
    if (v.address.length < 5) errors.address = "Enter your address or area.";
    setErr(errors);
    if (Object.keys(errors).length) return;
    window.open(waLink(`Hello Enviro, I would like to book.\nName: ${v.name}\nPhone: ${v.phone}\nService: ${v.service}\nAddress: ${v.address}\nMessage: ${v.message}`), "_blank", "noopener,noreferrer");
  }
  const input = "mt-1 w-full rounded-lg border border-navy/20 bg-white p-3";
  const Err = ({ k }: { k: string }) => err[k] ? <p role="alert" className="mt-1 text-sm text-red-700">{err[k]}</p> : null;
  return (<form onSubmit={submit} noValidate className="space-y-4 rounded-2xl bg-white p-6 text-navy shadow-xl">
    <div className="hidden" aria-hidden><input name="website" tabIndex={-1} autoComplete="off" /></div>
    <label className="block font-semibold">Name<input name="name" autoComplete="name" className={input} /><Err k="name" /></label>
    <label className="block font-semibold">Phone number<input name="phone" type="tel" autoComplete="tel" className={input} /><Err k="phone" /></label>
    <label className="block font-semibold">Service required<select name="service" defaultValue="" className={input}><option value="" disabled>Select a service</option>{SERVICES.map(s => <option key={s.id}>{s.title}</option>)}</select><Err k="service" /></label>
    <label className="block font-semibold">Address<input name="address" autoComplete="street-address" className={input} /><Err k="address" /></label>
    <label className="block font-semibold">Message (optional)<textarea name="message" rows={3} className={input} /></label>
    <button className="w-full rounded-full bg-leaf py-3 font-bold text-white hover:bg-emerald-700">Send booking on WhatsApp</button>
    <p className="text-xs text-navy/60">Your details are sent only to our WhatsApp. Nothing is stored on this website.</p>
  </form>);
}
