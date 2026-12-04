import type { LucideIcon } from "lucide-react";
import { ArrowDownToLine, ArrowUpFromLine, Home, Building2, Factory, HardHat, ShieldCheck, Sparkles } from "lucide-react";
export const SITE = {
  name: "Enviro Water Tank Cleaning Services Karachi",
  short: "Enviro",
  phone: "03073933551", phoneIntl: "+923073933551", tel: "tel:+923073933551",
  wa: "https://wa.me/923073933551",
  address: "Ghazi Road, Sector 30, Gulzar-e-Hijri, Scheme 33, Karachi, 75330, Pakistan",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
  facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
  reviews: process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_URL || "",
};
export const waLink = (text: string) => `${SITE.wa}?text=${encodeURIComponent(text)}`;
export type Service = { id: string; icon: LucideIcon; title: string; seo: string; text: string; image?: string; imageAlt?: string };
export const SERVICES: Service[] = [
  { id: "underground", image: "/underground.webp", imageAlt: "Technician pressure washing the ceiling and tiled walls of an underground water tank while a colleague watches from the access hatch", icon: ArrowDownToLine, title: "Underground Water Tank Cleaning", seo: "Underground Water Tank Cleaning Karachi",
    text: "Sludge, silt and sediment settle fast in underground tanks. We drain, remove deposits, scrub walls and floor, rinse and disinfect, following confined-space safety practice." },
  { id: "overhead", image: "/overhead.webp", imageAlt: "Technician pressure washing a blue overhead water tank on a Karachi rooftop", icon: ArrowUpFromLine, title: "Overhead Water Tank Cleaning", seo: "Overhead Water Tank Cleaning Karachi",
    text: "Rooftop tanks collect dust, algae and debris. We clean the interior, check lids and fittings, and disinfect so the water you store stays fresh." },
  { id: "residential", image: "/residential.webp", imageAlt: "Technicians cleaning a residential underground water tank in a house courtyard with a brush and pressure washer", icon: Home, title: "Residential Water Tank Cleaning", seo: "Residential Water Tank Cleaning Karachi",
    text: "For houses, apartments and societies. Careful, tidy work that keeps your family's water storage hygienic." },
  { id: "commercial", image: "/commercial.webp", imageAlt: "Technicians pressure washing large black water tanks on the roof of a commercial building in Karachi", icon: Building2, title: "Commercial Water Tank Cleaning", seo: "Commercial Water Tank Cleaning Karachi",
    text: "Offices, plazas, schools, hospitals and restaurants. We plan around your operating hours to limit disruption." },
  { id: "industrial", image: "/industrial.webp", imageAlt: "Two workers scrubbing the floor of a large underground concrete water reservoir with a colleague at the access opening", icon: Factory, title: "Industrial Water Tank Cleaning", seo: "Industrial Water Tank Cleaning Karachi",
    text: "Large-capacity tanks for factories and warehouses, cleaned with suitable equipment and a clear safety routine." },
  { id: "construction", image: "/construction.webp", imageAlt: "Workers removing bricks and construction debris from a newly built concrete water tank with a rope and bucket", icon: HardHat, title: "After Construction Water Tank Cleaning", seo: "After Construction Water Tank Cleaning Karachi",
    text: "Cement dust, debris and residue are removed from new or renovated tanks before they go into use." },
  { id: "disinfection", image: "/disinfection.webp", imageAlt: "Technician pressure rinsing a tiled water tank, then applying chlorine disinfection with a hand sprayer wearing protective gloves and goggles", icon: ShieldCheck, title: "Water Tank Disinfection", seo: "Water Tank Disinfection Karachi",
    text: "Chlorine-based disinfection applied after cleaning, handled with proper safety procedures and rinsed as required." },
  { id: "complete", icon: Sparkles, title: "Complete Water Tank Cleaning Solutions", seo: "Water Tank Cleaning Company Karachi",
    text: "Inspection, cleaning, disinfection and handover in one visit, for any tank type. Tell us your tank and we will advise." },
];
export const PROCESS = [
  ["Customer booking", "Call or message us on WhatsApp with your area and tank type."],
  ["Site inspection", "We check tank size, access and condition, then confirm the plan."],
  ["Water tank cleaning", "Water and sludge are removed and surfaces scrubbed with suitable equipment."],
  ["Proper disinfection", "Chlorine-based disinfection is applied following safety procedures."],
  ["Final inspection and handover", "We inspect the result with you before we leave."],
];
export const AREAS = ["Gulzar-e-Hijri","Scheme 33","Gulshan-e-Iqbal","Gulistan-e-Johar","North Nazimabad","Federal B Area","DHA Karachi","Clifton","Malir","Safoora Goth","Bahria Town Karachi"];
export const FAQS = [
  ["How often should a water tank be cleaned?", "Many households clean tanks every six months. Tanks that show sediment, odor or discoloured water need cleaning sooner."],
  ["Do you clean both underground and overhead tanks?", "Yes. We clean underground, overhead, residential, commercial and industrial tanks."],
  ["Is the disinfection safe?", "We use chlorine-based disinfection with proper safety procedures. Tell us if anyone in the home has specific concerns."],
  ["Which areas do you cover?", "We serve Gulzar-e-Hijri, Scheme 33 and other parts of Karachi, subject to availability. Call to confirm your area."],
  ["How do I book?", "Tap Call Now, message us on WhatsApp, or send the contact form, which opens WhatsApp with your details filled in."],
];
