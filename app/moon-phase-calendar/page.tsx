import type { Metadata } from "next";
import { connection } from "next/server";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { MoonHero } from "@/components/moon/MoonHero";
import { BestNightsComingUp } from "@/components/moon/BestNightsComingUp";
import { MonthGrid } from "@/components/moon/MonthGrid";
import { HowToUseSection } from "@/components/moon/HowToUseSection";
import { WhyMoonsetSection } from "@/components/moon/WhyMoonsetSection";
import { MoonFaqSection } from "@/components/moon/MoonFaqSection";
import { MoonCtaBand } from "@/components/moon/MoonCtaBand";

import { getMonthCalendarData } from "@/lib/moon";
import { TourCardsSection } from "@/components/regions/TourCardsSection";


export const metadata: Metadata = {
  title: "Bioluminescence Moon Calendar 2026–2027: Best Dark Sky Nights",
  description:
    "Don't waste money paddling under a bright full moon! See month-by-month dark windows for bioluminescent kayaking, plus the moonset timing trick that saves your trip.",
  alternates: {
    canonical: "https://bioluminescentkayaking.us/moon-phase-calendar",
  },
  openGraph: {
    title: "Bioluminescence Moon Calendar 2026–2027: Best Dark Sky Nights",
    description:
      "Don't waste money paddling under a bright full moon! See month-by-month dark windows for bioluminescent kayaking, plus the moonset timing trick that saves your trip.",
    url: "https://bioluminescentkayaking.us/moon-phase-calendar",
    siteName: "BioluminescentKayaking.us",
    locale: "en_US",
    type: "website",
  },
};

export const instant = false; // rolling months are request-time

export default async function MoonPhaseCalendarPage() {
  await connection(); // rolling months render per-request, never stale
  // Rolling calendar: current month + next two, never stale.
  const now = new Date();
  const months = [0, 1, 2].map((offset) => {
    const d = new Date(now.getFullYear(), now.getMonth() + offset, 1);
    return getMonthCalendarData(d.getFullYear(), d.getMonth());
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://bioluminescentkayaking.us/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Moon Phase Calendar",
        item: "https://bioluminescentkayaking.us/moon-phase-calendar",
      },
    ],
  };

  return (
    <div className="bg-white min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      <main className="flex-grow">
        <MoonHero />
        <BestNightsComingUp months={months} />

        {/* Month Grids: strict alternating rhythm per design system */}
        {months.map((cal, i) => (
          <MonthGrid key={cal.monthName} calendar={cal} bg={i % 2 ? "seafoam" : "white"} />
        ))}
        <TourCardsSection
          tourIds={["t140169", "t697907", "t437542"]}
          title="Tours on the next dark nights"
          intro="Dark-moon departures fill first. These are our current bookable picks — check your exact dates on GetYourGuide before the window closes."
          variant="hub"
          bg="white"
        />

        {/* Section: How to use this calendar */}
        <HowToUseSection />

        {/* Section: Why moonset matters */}
        <WhyMoonsetSection />

        {/* Section: Frequently asked questions */}
        <MoonFaqSection />

        {/* CTA Band */}
        <MoonCtaBand />
      </main>

      <Footer />
    </div>
  );
}
