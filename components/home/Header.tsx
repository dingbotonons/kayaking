"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MenuIcon, CloseIcon } from "./Icons";
import { Container } from "@/components/ui/Container";
import { getMoonPhase } from "@/lib/moon";

const NAV_LINKS = [
  { href: "/destinations", label: "Destinations" },
  { href: "/glow-forecast", label: "Glow Forecast" },
  { href: "/moon-phase-calendar", label: "Moon Calendar" },
  { href: "/best-bioluminescent-kayaking-tours", label: "Tours" },
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About" },
];

function ConditionsStrip() {
  const [moonPct, setMoonPct] = useState<number | null>(null);
  useEffect(() => {
    const phase = getMoonPhase(new Date());
    setMoonPct(Math.round(((1 - Math.cos(2 * Math.PI * phase)) / 2) * 100));
  }, []);
  const dark =
    moonPct === null ? "" : moonPct <= 25 ? "Dark window" : moonPct <= 60 ? "Part-lit moon" : "Bright moon — glow washed out";
  return (
    <div className="bg-[#071E24] text-white/85 text-xs sm:text-[13px]">
      <Container className="flex flex-wrap items-center gap-x-5 gap-y-1 py-2">
        <span className="font-extrabold tracking-[0.18em] uppercase text-coral">Tonight</span>
        <span>{moonPct === null ? "Moon …" : `Moon ${moonPct}% lit · ${dark}`}</span>
        <span className="hidden sm:inline">Best reliable bay: Laguna Grande, Puerto Rico</span>
        <span className="hidden md:inline text-amber-300">Mosquito Bay: blackout warning</span>
        <Link href="/glow-forecast" className="ml-auto font-bold text-white hover:text-coral">
          Glow forecast →
        </Link>
      </Container>
    </div>
  );
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 w-full bg-[#0B2E35] text-white shadow-md">
      <Container className="flex items-center justify-between h-16 lg:h-[72px]">
        <Link href="/" aria-label="Bioluminescent Kayaking US — home" className="flex items-center gap-2.5 shrink-0">
          <Image src="/images/logo.png" alt="BioluminescentKayaking.us logo" width={640} height={640} className="h-9 sm:h-10 w-auto" unoptimized priority />
          <span className="font-serif font-semibold uppercase tracking-wide text-sm sm:text-base leading-none">
            Bioluminescent<br className="sm:hidden" /> Kayaking <span aria-hidden>🇺🇸</span>
          </span>
        </Link>
        <div className="flex items-center gap-6 ml-auto">
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="text-[13px] font-bold uppercase tracking-wider text-white/85 hover:text-coral transition-colors py-1">
                {link.label}
              </Link>
            ))}
          </nav>
          <Link href="/best-bioluminescent-kayaking-tours" className="hidden sm:inline-flex items-center justify-center h-11 px-5 bg-coral hover:bg-coral-hover text-[#16262B] rounded-md font-extrabold uppercase tracking-wide text-[13px] shadow-sm active:scale-95 transition-all">
            Book a tour
          </Link>
          <button type="button" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-expanded={mobileMenuOpen} aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"} className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-white hover:bg-white/10 border border-white/25 focus:outline-none focus:ring-2 focus:ring-coral/60">
            {mobileMenuOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </Container>
      <ConditionsStrip />
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B2E35] border-t border-white/15 px-4 sm:px-6 py-4 shadow-md">
          <nav aria-label="Mobile Navigation" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)} className="text-base font-bold uppercase tracking-wide text-white hover:text-coral py-3 border-b border-white/10 flex items-center justify-between">
                <span>{link.label}</span><span className="text-coral text-xs">→</span>
              </Link>
            ))}
            <Link href="/best-bioluminescent-kayaking-tours" onClick={() => setMobileMenuOpen(false)} className="mt-4 w-full inline-flex items-center justify-center h-12 px-6 bg-coral hover:bg-coral-hover text-[#16262B] rounded-md font-extrabold uppercase tracking-wide text-sm">
              Book a tour — check dates
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
