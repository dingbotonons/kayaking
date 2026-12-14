import Image from "next/image";
import { TOURS } from "@/src/data/tours";
import Link from "next/link";
import { ChevronRight } from "@/components/ui/Icons";
import { Container } from "@/components/ui/Container";

/** Compact image hero: tours must be visible in the first viewport. */
export function CompareHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0B2E35] text-white">
      <Image
        src="/images/hero.webp"
        alt="Kayakers paddling on glowing bioluminescent water at night"
        fill
        priority
        unoptimized
        className="object-cover opacity-55"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B2E35]/90 via-[#0B2E35]/60 to-transparent" />
      <Container className="relative py-7 lg:py-9">
        <nav aria-label="Breadcrumb" className="mb-3">
          <ol className="flex items-center space-x-2 text-xs text-white/80">
            <li>
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <ChevronRight className="w-3.5 h-3.5 text-white/50" />
            <li className="font-semibold text-amber-300" aria-current="page">
              Best Tours
            </li>
          </ol>
        </nav>
        <div className="max-w-3xl hero-enter">
          <h1 className="font-serif text-3xl lg:text-4xl font-bold uppercase tracking-wide leading-tight mb-2">
            Best Bioluminescent Kayaking Tours
          </h1>
          <p className="text-white/90 text-sm lg:text-base leading-6 mb-3">
            Every bookable tour we track, prices side by
            side. Pick the good one near where you&apos;re staying, on a dark night.
          </p>
          <div className="flex flex-wrap gap-2 text-[11px] font-extrabold uppercase tracking-wider">
            <span className="bg-white/15 border border-white/25 px-2.5 py-1 rounded-md">{TOURS.length} tours</span>
            <span className="bg-white/15 border border-white/25 px-2.5 py-1 rounded-md">2 providers</span>
            <span className="bg-white/15 border border-white/25 px-2.5 py-1 rounded-md">Checked Prices</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
