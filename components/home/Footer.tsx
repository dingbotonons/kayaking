import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";

const COLUMNS: { heading: string; links: [string, string][] }[] = [
  {
    heading: "Plan",
    links: [
      ["/best-bioluminescent-kayaking-tours", "Best tours compared"],
      ["/glow-forecast", "Tonight's glow forecast"],
      ["/moon-phase-calendar", "Moon phase calendar"],
      ["/destinations", "All destinations"],
      ["/guides", "Guides"],
    ],
  },
  {
    heading: "Explore",
    links: [
      ["/florida", "Florida"],
      ["/florida/cocoa-beach", "Cocoa Beach"],
      ["/florida/titusville", "Titusville"],
      ["/puerto-rico", "Puerto Rico"],
      ["/puerto-rico/laguna-grande-fajardo", "Laguna Grande"],
      ["/puerto-rico/mosquito-bay-vieques", "Mosquito Bay (blackout warning)"],
      ["/puerto-rico/la-parguera", "La Parguera"],
      ["/puerto-rico/best-bioluminescent-bay", "Best bio bay compared"],
      ["/puerto-rico/bio-bay-tours-from-san-juan", "Bio bay tours from San Juan"],
      ["/california", "California"],
      ["/california/san-diego", "San Diego"],
      ["/washington", "Washington"],
      ["/us-virgin-islands", "U.S. Virgin Islands"],
      ["/us-virgin-islands/st-croix", "St. Croix"],
      ["/outer-banks", "Outer Banks"],
    ],
  },
  {
    heading: "About",
    links: [
      ["/about", "About & how we research"],
      ["/how-we-rank-tours", "How we rank tours"],
      ["/glow-forecast-method", "Glow forecast method"],
      ["/affiliate-disclosure", "Affiliate disclosure"],
      ["/contact", "Contact & corrections"],
      ["/image-credits", "Image credits"],
      ["/privacy-policy", "Privacy policy"],
      ["/terms", "Terms"],
    ],
  },
];

export async function Footer() {
  "use cache";
  const currentYear = new Date().getFullYear();
  return (
    <footer id="about" className="bg-[#071E24] text-white py-14">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Image src="/images/logo.png" alt="BioluminescentKayaking.us logo" width={640} height={640} className="h-11 w-auto" unoptimized />
              <span className="font-serif font-semibold uppercase tracking-wide">Bioluminescent Kayaking 🇺🇸</span>
            </div>
            <p className="text-sm text-white/70 mb-4 leading-relaxed max-w-sm">
              An independent guide to bioluminescent kayaking in the USA: tour comparisons, a nightly glow forecast and a moon calendar. We don&apos;t run tours.
            </p>
            <p className="text-xs text-white/50">Sources checked against operator and official pages. Spotted an error? <Link href="/contact" className="underline hover:text-coral">Tell us</Link>.</p>
          </div>
          {COLUMNS.map((col) => (
            <nav key={col.heading} aria-label={`Footer — ${col.heading}`}>
              <h4 className="font-serif text-base font-semibold uppercase tracking-wider text-coral mb-4">{col.heading}</h4>
              <ul className="space-y-2.5 text-sm text-white/75">
                {col.links.map(([href, label]) => (
                  <li key={href + label}>
                    <Link href={href} className="hover:text-white transition-colors">{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="py-4 px-5 rounded-md bg-white/5 border border-white/15 text-center mb-8">
          <p className="text-sm text-white/85 leading-relaxed">
            <strong>Affiliate Disclosure:</strong> We compare tours from GetYourGuide and may earn a commission — it never changes the price you pay. <Link href="/affiliate-disclosure" className="underline hover:text-coral">Full disclosure</Link>
          </p>
        </div>
        <div className="pt-6 border-t border-white/15 text-center text-xs text-white/55">
          <p>© {currentYear} BioluminescentKayaking.us. Independent guide — not a tour operator.</p>
        </div>
      </Container>
    </footer>
  );
}
