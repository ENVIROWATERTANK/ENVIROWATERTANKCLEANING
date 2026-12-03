import { MessageCircle, Phone } from "lucide-react";
import { SITE, waLink } from "@/lib/site";
export default function FloatingActions() {
  return (<div className="fixed bottom-4 right-4 z-40 flex flex-col gap-3">
    <a href={SITE.tel} aria-label="Call now" className="grid h-14 w-14 place-items-center rounded-full bg-navy text-white shadow-xl lg:hidden"><Phone /></a>
    <a href={waLink("Hello Enviro, I would like to book a water tank cleaning.")} aria-label="Book on WhatsApp" className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl"><MessageCircle /></a>
  </div>);
}
