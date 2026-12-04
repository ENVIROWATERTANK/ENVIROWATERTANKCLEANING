import Image from "next/image";
import { Facebook, Instagram } from "lucide-react";
import { SITE } from "@/lib/site";
export default function Footer() {
  return (<footer className="bg-deep px-4 py-10 text-sm text-white/80"><div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:justify-between">
    <div><Image src="/logo.png" alt="Enviro logo" width={1140} height={510} className="mb-3 h-16 w-auto" /><p className="font-display text-lg font-bold text-white">{SITE.name}</p><p className="max-w-sm">{SITE.address}</p></div>
    <div><a href={SITE.tel} className="block hover:text-leaf">Phone: {SITE.phone}</a><a href={SITE.wa} className="block hover:text-leaf">WhatsApp: {SITE.phone}</a>
      <div className="mt-2 flex gap-3">{SITE.facebook && <a href={SITE.facebook} aria-label="Facebook"><Facebook /></a>}{SITE.instagram && <a href={SITE.instagram} aria-label="Instagram"><Instagram /></a>}</div></div>
  </div><p className="mx-auto mt-6 max-w-6xl border-t border-white/10 pt-4">© {new Date().getFullYear()} {SITE.name}</p></footer>);
}
