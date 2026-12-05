import type { Metadata } from "next";
import { Bricolage_Grotesque, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const body = Source_Sans_3({ subsets: ["latin"], variable: "--font-body" });
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Water Tank Cleaning Services Karachi | Enviro",
  description: "Professional water tank cleaning in Karachi: underground, overhead, residential, commercial and industrial tanks, with chlorine-based disinfection. Call or WhatsApp 03073933551.",
  alternates: { canonical: "/" },
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
  openGraph: { title: "Water Tank Cleaning Services Karachi | Enviro", description: "Hygienic, professional tank cleaning across Karachi.", url: SITE.url, siteName: SITE.name, locale: "en_PK", type: "website" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={`${display.variable} ${body.variable}`}><body>
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
    <Header /><main id="main">{children}</main><Footer /><FloatingActions />
  </body></html>);
}
