import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { PuertoRicoHero } from "@/components/puerto-rico/PuertoRicoHero";
import { ThinGlowStrip } from "@/components/regions/ThinGlowStrip";
import { PuertoRicoComparisonSection } from "@/components/puerto-rico/PuertoRicoComparisonSection";
import { PuertoRicoThreeBaysSection } from "@/components/puerto-rico/PuertoRicoThreeBaysSection";
import { PuertoRicoToursSection } from "@/components/puerto-rico/PuertoRicoToursSection";
import { PuertoRicoPlanTripSection } from "@/components/puerto-rico/PuertoRicoPlanTripSection";
import { PuertoRicoFaqSection } from "@/components/puerto-rico/PuertoRicoFaqSection";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Puerto Rico Bioluminescent Bay Tours & Prices — Laguna Grande, La Parguera, Mosquito Bay",
  description:
    "Which Puerto Rico bio bay should you book now? Laguna Grande is the reliable pick, La Parguera for swimming, Mosquito Bay under a Sep 2026 blackout warning. Checked tour prices.",
  alternates: {
    canonical: "https://bioluminescentkayaking.us/puerto-rico",
  },
  openGraph: {
    title: "Puerto Rico Bioluminescent Bay Tours & Prices — Laguna Grande, La Parguera, Mosquito Bay",
    description:
      "Which Puerto Rico bio bay should you book now? Laguna Grande is the reliable pick, La Parguera for swimming, Mosquito Bay under a Sep 2026 blackout warning. Checked tour prices.",
    url: "https://bioluminescentkayaking.us/puerto-rico",
    siteName: "BioluminescentKayaking.us",
    images: [
      {
        url: "https://bioluminescentkayaking.us/images/puerto_rico.webp",
        width: 1200,
        height: 630,
        alt: "Clear kayaks glowing under tranquil Caribbean waters in Puerto Rico at twilight",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function PuertoRicoRegionPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://bioluminescentkayaking.us/",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Puerto Rico",
            "item": "https://bioluminescentkayaking.us/puerto-rico",
          },
        ],
      },
      {
        "@type": "ItemList",
        "name": "Puerto Rico Bioluminescent Bays and Tours",
        "description": "Puerto Rico's three year-round bioluminescent bays compared: Mosquito Bay, Laguna Grande, and La Parguera.",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Mosquito Bay, Vieques",
            "description": "The Guinness World Record holder for brightest bioluminescent bay on Earth.",
            "url": "https://bioluminescentkayaking.us/puerto-rico/#the-three-bays",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Laguna Grande, Fajardo",
            "description": "Mangrove channel paddle into a glowing lagoon, located about an hour from San Juan.",
            "url": "https://bioluminescentkayaking.us/puerto-rico/#the-three-bays",
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "La Parguera, Lajas",
            "description": "Southwest coast bay and the only bioluminescent bay in Puerto Rico where swimming is permitted.",
            "url": "https://bioluminescentkayaking.us/puerto-rico/#the-three-bays",
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": "Bio Bay Tours from San Juan",
            "description": "Convenient day-trip and evening excursions with round-trip transportation from San Juan.",
            "url": "https://bioluminescentkayaking.us/puerto-rico/#the-three-bays",
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen bg-white text-ink flex flex-col font-sans">
        <Header />
        <main className="flex-grow">
          <PuertoRicoHero />
          <PuertoRicoToursSection />
          <section className="bg-white">
            <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pb-10">
              <p className="text-sm text-ink/70 max-w-3xl">
                Launch-side tickets look cheap until transport joins the bill. Our cost guide breaks down <a href="/guides/how-much-does-bioluminescent-kayaking-cost" className="text-teal font-semibold underline">Puerto Rico bio bay tour costs</a>, including San Juan pickup gaps and the Vieques overnight.
              </p>
              <p className="text-sm text-ink/70 max-w-3xl mt-3">
                Island-hopping in the Caribbean? The other year-round glow nearby is <a href="/us-virgin-islands/st-croix" className="text-teal font-semibold underline">Salt River Bay in St. Croix</a>, where night tours book direct with local operators.
              </p>
            </div>
          </section>
          <ThinGlowStrip
            items={[
              { id: "laguna-grande", name: "Laguna Grande" },
              { id: "la-parguera", name: "La Parguera" },
              { id: "mosquito-bay", name: "Mosquito Bay" },
            ]}
          />
          <section className="bg-white py-6">
            <Container>
              <div className="rounded-lg border border-teal/20 bg-seafoam/70 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
                <div>
                  <h2 className="font-serif text-2xl font-semibold uppercase tracking-wide text-ink">Which bay should you book?</h2>
                  <p className="text-sm leading-6 text-ink/80 mt-1">Laguna Grande now, La Parguera to swim, Mosquito Bay only cancellable while the blackout warning stands.</p>
                </div>
                <div className="flex flex-col gap-2 shrink-0">
                  <Link href="/puerto-rico/best-bioluminescent-bay" className="inline-flex items-center justify-center h-12 px-6 rounded-md bg-coral hover:bg-coral-hover text-[#16262B] font-bold text-sm shadow-sm whitespace-nowrap transition-colors">Compare the three bays →</Link>
                  <Link href="/puerto-rico/bio-bay-tours-from-san-juan" className="inline-flex items-center justify-center h-12 px-6 rounded-md bg-white border border-teal/25 text-teal font-bold text-sm shadow-sm whitespace-nowrap transition-colors">Bio bay tours from San Juan →</Link>
                </div>
              </div>
            </Container>
          </section>
          <PuertoRicoComparisonSection />
          <PuertoRicoThreeBaysSection />
          <PuertoRicoPlanTripSection />
          <PuertoRicoFaqSection />
        </main>
        <Footer />
      </div>
    </>
  );
}

