import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "@/components/ui/Icons";
import { Container } from "@/components/ui/Container";
import { REGIONS } from "@/src/data/locations";
const FLORIDA_REGION = REGIONS.find((r) => r.id === "florida") ?? REGIONS[0];

/** Compact image hero like best-tours: tours visible in first viewport. */
export function FloridaHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0B2E35] text-white">
      <Image src={FLORIDA_REGION.image} alt={FLORIDA_REGION.imageAlt} fill priority unoptimized className="object-cover opacity-55" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B2E35]/90 via-[#0B2E35]/60 to-transparent" />
      <Container className="relative py-6 lg:py-8">
        <nav aria-label="Breadcrumb" className="mb-3">
          <ol className="flex items-center space-x-2 text-xs text-white/80">
            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
            <ChevronRight className="w-3.5 h-3.5 text-white/50" />
            <li className="font-semibold text-amber-300" aria-current="page">Florida</li>
          </ol>
        </nav>
        <div className="max-w-3xl hero-enter">
          <h1 className="font-serif text-3xl lg:text-4xl font-bold uppercase tracking-wide leading-tight mb-2">Bioluminescent Kayaking in Florida</h1>
          <p className="text-white/90 text-sm lg:text-base leading-6 mb-3 line-clamp-3 lg:line-clamp-2">The Indian River Lagoon around Cocoa Beach and Titusville does almost all of Florida&apos;s glowing — dinoflagellate sparkle in summer, comb jellies in winter. A glow in every season.</p>
          <div className="flex flex-wrap gap-2 text-[11px] font-extrabold uppercase tracking-wider">
            <span className="bg-white/15 border border-white/25 px-2.5 py-1 rounded-md">Space Coast</span>
            <span className="bg-white/15 border border-white/25 px-2.5 py-1 rounded-md">Glow every season</span>
            <span className="bg-white/15 border border-white/25 px-2.5 py-1 rounded-md">Checked Prices</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
