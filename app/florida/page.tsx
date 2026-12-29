import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { FloridaHero } from "@/components/florida/FloridaHero";
import { ThinGlowStrip } from "@/components/regions/ThinGlowStrip";
import { FloridaWhereToPaddle } from "@/components/florida/FloridaWhereToPaddle";
import { FloridaToursSection } from "@/components/florida/FloridaToursSection";
import { FloridaTwoGlowsSection } from "@/components/florida/FloridaTwoGlowsSection";
import { FloridaPlanTripSection } from "@/components/florida/FloridaPlanTripSection";
import { FloridaFaqSection } from "@/components/florida/FloridaFaqSection";

export const metadata: Metadata = {
  title: "Florida Bioluminescent Kayaking Tours — Cocoa Beach & Merritt Island Prices",
  description:
    "Florida bioluminescent kayaking tours compared: Cocoa Beach, Merritt Island & Titusville clear-kayak departures, checked prices from $50, tonight's glow score.",
  alternates: {
    canonical: "https://bioluminescentkayaking.us/florida",
  },
  openGraph: {
    title: "Florida Bioluminescent Kayaking Tours — Cocoa Beach & Merritt Island Prices",
    description:
      "Florida bioluminescent kayaking tours compared: Cocoa Beach, Merritt Island & Titusville clear-kayak departures, checked prices from $50, tonight's glow score.",
    url: "https://bioluminescentkayaking.us/florida",
    siteName: "BioluminescentKayaking.us",
    images: [
      {
        url: "https://bioluminescentkayaking.us/images/florida.webp",
        width: 1200,
        height: 630,
        alt: "Palm trees over a turquoise lagoon and white sand beach in Florida",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function FloridaRegionPage() {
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
            "name": "Florida",
            "item": "https://bioluminescentkayaking.us/florida",
          },
        ],
      },
      {
        "@type": "ItemList",
        "name": "Florida Bioluminescent Kayaking Launch Locations",
        "description": "Primary bioluminescent kayaking launch points and tour regions in Florida's Indian River Lagoon system.",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Cocoa Beach",
            "description": "Banana River and Thousand Islands launches, famous for clear kayak bioluminescence tours.",
            "url": "https://bioluminescentkayaking.us/florida/#where-to-paddle",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Titusville & Merritt Island",
            "description": "Haulover Canal and Mosquito Lagoon in Merritt Island National Wildlife Refuge, providing the darkest skies.",
            "url": "https://bioluminescentkayaking.us/florida/#where-to-paddle",
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Near Orlando",
            "description": "Convenient 45-60 minute day-trip paddles from Disney and Universal resorts to Space Coast waters.",
            "url": "https://bioluminescentkayaking.us/florida/#where-to-paddle",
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
          <FloridaHero />
          <FloridaToursSection />
          <section className="bg-white">
            <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pb-10">
              <p className="text-sm text-ink/70 max-w-3xl">
                Florida holds the cheapest checked seats in the country, from $50 at Titusville. See <a href="/guides/how-much-does-bioluminescent-kayaking-cost" className="text-teal font-semibold underline">how Florida prices compare with other locations</a> before you pick a launch site or a clear kayak. Farther up the Atlantic coast, <a href="/outer-banks" className="text-teal font-semibold underline">bioluminescent kayaking in the Outer Banks</a> is occasional and direct-book only, which is why Florida remains the reliable East Coast choice in season.
              </p>
            </div>
          </section>
          <ThinGlowStrip
            items={[
              { id: "cocoa-beach", name: "Cocoa Beach" },
              { id: "titusville", name: "Titusville & Merritt Island" },
            ]}
          />
          <FloridaWhereToPaddle />
          <FloridaTwoGlowsSection />
          <FloridaPlanTripSection />
          <FloridaFaqSection />
        </main>
        <Footer />
      </div>
    </>
  );
}

