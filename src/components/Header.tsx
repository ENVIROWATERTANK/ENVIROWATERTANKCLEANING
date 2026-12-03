import Link from "next/link";
import { Phone, Droplets } from "lucide-react";
import { SITE } from "@/lib/site";
const links = [["Services","/#services"],["Process","/#process"],["About","/#about"],["Areas","/#areas"],["FAQ","/#faq"],["Contact","/#contact"]];
export default function Header() {
  return (<header className="sticky top-0 z-40 bg-deep text-white shadow-lg">
    <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
      <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold"><Droplets className="text-leaf" aria-hidden />{SITE.short}<span className="hidden text-sm font-normal text-white/70 sm:inline">Water Tank Cleaning</span></Link>
      <nav aria-label="Main" className="hidden gap-6 text-sm lg:flex">{links.map(([l,h])=><Link key={l} href={h} className="hover:text-leaf">{l}</Link>)}</nav>
      <a href={SITE.tel} className="flex items-center gap-2 rounded-full bg-leaf px-4 py-2 text-sm font-bold hover:bg-emerald-600"><Phone size={16} aria-hidden />Call Now</a>
    </div></header>);
}
