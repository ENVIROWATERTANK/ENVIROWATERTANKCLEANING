import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle, CalendarCheck, Check, MapPin, Star } from "lucide-react";
import { SITE, SERVICES, PROCESS, AREAS, waLink } from "@/lib/site";
import Faq from "@/components/Faq";
import ContactForm from "@/components/ContactForm";
const btn = "inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold transition";
const schema = [{
  "@context": "https://schema.org", "@type": "LocalBusiness", name: SITE.name, telephone: SITE.phoneIntl, url: SITE.url,
  address: { "@type": "PostalAddress", streetAddress: "Ghazi Road, Sector 30, Gulzar-e-Hijri, Scheme 33", addressLocality: "Karachi", postalCode: "75330", addressCountry: "PK" },
  areaServed: AREAS.map(a => ({ "@type": "Place", name: a + ", Karachi" })),
}, ...SERVICES.map(s => ({ "@context": "https://schema.org", "@type": "Service", name: s.seo, description: s.text, provider: { "@type": "LocalBusiness", name: SITE.name }, areaServed: "Karachi" }))];
export default function Home() {
  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <section className="bg-navy text-white"><div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-[1fr_1fr] md:py-24">
      <div><h1 className="text-4xl font-extrabold leading-tight md:text-6xl">Professional Water Tank Cleaning Services in Karachi</h1>
        <p className="mt-5 max-w-xl text-lg text-white/80">Reliable, hygienic tank cleaning for homes, businesses and industry. Trained technicians, modern equipment and chlorine-based disinfection.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={SITE.tel} className={`${btn} bg-leaf hover:bg-emerald-600`}><Phone size={18} aria-hidden />Call Now</a>
          <a href={waLink("Hello Enviro, I would like to book a water tank cleaning.")} className={`${btn} bg-[#25D366] hover:brightness-95`}><MessageCircle size={18} aria-hidden />WhatsApp</a>
          <Link href="/#contact" className={`${btn} border border-white/40 hover:bg-white/10`}><CalendarCheck size={18} aria-hidden />Book Your Service</Link></div>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/90">{["Underground and overhead tanks","Homes, offices and factories","Chlorine-based disinfection","Serving Karachi"].map(t => <li key={t} className="flex items-center gap-2"><Check size={16} className="text-leaf" aria-hidden />{t}</li>)}</ul></div>
      <Image src="/hero.webp" alt="Water tank cleaning before and after: muddy tank floor and walls, then clean tiled tank (illustrative comparison)" width={1536} height={1024} priority sizes="(min-width:768px) 520px, 100vw" className="w-full rounded-2xl shadow-2xl ring-1 ring-white/20" /></div></section>

    <section id="services" className="bg-mist px-4 py-20"><div className="mx-auto max-w-6xl">
      <h2 className="text-3xl font-bold md:text-4xl">Our water tank cleaning services</h2>
      <p className="mt-3 max-w-2xl text-navy/70">Every job uses suitable cleaning equipment and, where applicable, chlorine-based disinfection under proper safety procedures.</p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{SERVICES.map(s => (
        <article key={s.id} id={s.id} className="rounded-2xl bg-white p-6 shadow-sm">{s.image && <figure className="-mx-2 mb-4"><Image src={s.image} alt={s.imageAlt ?? s.title} width={1536} height={1024} sizes="(min-width:1024px) 280px, 90vw" className="aspect-[3/2] w-full rounded-xl object-cover" /><figcaption className="mt-1 text-xs text-navy/50">Illustrative image</figcaption></figure>}<div className="grid h-12 w-12 place-items-center rounded-xl bg-mint text-leaf"><s.icon aria-hidden /></div>
          <h3 className="mt-4 text-xl font-bold">{s.title}</h3><p className="mt-2 text-sm text-navy/75">{s.text}</p>
          <a href={waLink(`Hello Enviro, I need ${s.title}.`)} className="mt-4 inline-block text-sm font-bold text-leaf hover:underline">Book on WhatsApp</a></article>))}</div></div></section>

    <section id="about" className="px-4 py-20"><div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
      <div><h2 className="text-3xl font-bold md:text-4xl">About Enviro</h2>
        <p className="mt-4 text-navy/80">Enviro Water Tank Cleaning Services Karachi is based in Gulzar-e-Hijri, Scheme 33. We help Karachi households and businesses keep stored water clean with careful, professional tank cleaning.</p></div>
      <div><h2 className="text-3xl font-bold md:text-4xl">Why choose Enviro?</h2>
        <ul className="mt-4 space-y-3">{["Clean and hygienic water storage","Professional cleaning methods","Trained technicians","Modern cleaning equipment","Customer satisfaction first","Reliable service across Karachi"].map(t => <li key={t} className="flex gap-3"><Check className="mt-1 shrink-0 text-leaf" aria-hidden />{t}</li>)}</ul></div></div></section>

    <section id="process" className="bg-deep px-4 py-20 text-white"><div className="mx-auto max-w-6xl">
      <h2 className="text-3xl font-bold md:text-4xl">Our work process</h2>
      <ol className="mt-10 grid gap-5 md:grid-cols-5">{PROCESS.map(([t, d], i) => (
        <li key={t} className="rounded-2xl border border-white/15 p-5"><span className="grid h-9 w-9 place-items-center rounded-full bg-leaf font-bold">{i + 1}</span><h3 className="mt-3 text-lg font-bold">{t}</h3><p className="mt-1 text-sm text-white/75">{d}</p></li>))}</ol>
      <figure className="mx-auto mt-10 max-w-4xl"><Image src="/process.webp" alt="How we clean your water tank: drain the tank, remove sludge, scrub surfaces, pressure wash, disinfect, rinse and inspect" width={1536} height={1024} sizes="(min-width:1024px) 896px, 100vw" className="w-full rounded-2xl ring-1 ring-white/20" /></figure></div></section>

    <section id="areas" className="px-4 py-20"><div className="mx-auto max-w-6xl">
      <h2 className="text-3xl font-bold md:text-4xl">Water tank cleaning across Karachi</h2>
      <p className="mt-3 text-navy/70">We serve these areas and others across Karachi, subject to availability.</p>
      <ul className="mt-8 flex flex-wrap gap-3">{AREAS.map(a => <li key={a} className="flex items-center gap-2 rounded-full bg-mint px-4 py-2 font-semibold"><MapPin size={16} className="text-leaf" aria-hidden />{a}</li>)}
        <li className="rounded-full border border-navy/20 px-4 py-2">All other Karachi areas</li></ul></div></section>

    <section id="reviews" className="bg-mist px-4 py-20"><div className="mx-auto max-w-3xl text-center">
      <h2 className="text-3xl font-bold md:text-4xl">Customer reviews</h2>
      <p className="mt-3 text-navy/75">We only show real reviews from real customers. Used our service? Tell others about your experience.</p>
      {SITE.reviews ? <a href={SITE.reviews} className={`${btn} mt-6 bg-navy text-white`}><Star size={18} aria-hidden />Read or write a Google review</a>
        : <p className="mt-4 text-sm text-navy/60">Set NEXT_PUBLIC_GOOGLE_REVIEWS_URL to link your Google reviews here.</p>}</div></section>

    <section id="faq" className="px-4 py-20"><div className="mx-auto max-w-3xl"><h2 className="mb-8 text-3xl font-bold md:text-4xl">Frequently asked questions</h2><Faq /></div></section>

    <section id="contact" className="bg-navy px-4 py-20 text-white"><div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
      <div><h2 className="text-3xl font-bold md:text-4xl">Book your tank cleaning</h2>
        <address className="mt-6 space-y-2 not-italic text-white/85"><p className="font-bold text-white">{SITE.name}</p>
          <p>Phone: <a className="underline" href={SITE.tel}>{SITE.phone}</a></p><p>WhatsApp: <a className="underline" href={SITE.wa}>{SITE.phone}</a></p><p>{SITE.address}</p></address>
        <div className="mt-6 flex flex-wrap gap-3"><a href={SITE.tel} className={`${btn} bg-leaf`}><Phone size={18} aria-hidden />Call Now</a><a href={SITE.wa} className={`${btn} bg-[#25D366]`}><MessageCircle size={18} aria-hidden />WhatsApp</a></div>
        <iframe title="Enviro location on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mt-8 h-64 w-full rounded-xl border-0" src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.address)}&output=embed`} /></div>
      <ContactForm /></div></section>
  </>);
}
