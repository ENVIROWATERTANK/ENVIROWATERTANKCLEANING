import Link from "next/link";
import { SITE } from "@/lib/site";
export const metadata = { title: "Page not found | Enviro", robots: { index: false } };
export default function NotFound() {
  return (<section className="mx-auto max-w-xl px-4 py-24 text-center"><h1 className="text-5xl font-extrabold">Page not found</h1>
    <p className="mt-4 text-navy/75">This page does not exist. Go back home or call us on {SITE.phone}.</p>
    <div className="mt-6 flex justify-center gap-3"><Link href="/" className="rounded-full bg-leaf px-6 py-3 font-bold text-white">Back to home</Link><a href={SITE.tel} className="rounded-full border border-navy px-6 py-3 font-bold">Call Now</a></div></section>);
}
