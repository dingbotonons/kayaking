import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  MoneyHero,
  ProseSection,
  FaqSection,
} from "@/components/puerto-rico-money/MoneyPage";

const PAGE_URL = "https://bioluminescentkayaking.us/us-virgin-islands";
const IMAGE = "/images/us-virgin-islands/st-croix-salt-river-bay.webp";
const IMAGE_ALT =
  "Illustration of two kayakers paddling through blue glowing water in a mangrove lagoon at night under a crescent moon in St. Croix";

export const metadata: Metadata = {
  title: "Bioluminescent Kayaking in the U.S. Virgin Islands: St. Croix",
  description:
    "Bioluminescent kayaking in the U.S. Virgin Islands starts with Salt River Bay, St. Croix: direct-book night tours from $55, best season mid-August to November, dark-moon timing.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Bioluminescent Kayaking in the U.S. Virgin Islands: St. Croix",
    description:
      "Bioluminescent kayaking in the U.S. Virgin Islands starts with Salt River Bay, St. Croix: direct-book night tours from $55, best season mid-August to November, dark-moon timing.",
    url: PAGE_URL,
    siteName: "BioluminescentKayaking.us",
    type: "website",
    images: [
      {
        url: `https://bioluminescentkayaking.us${IMAGE}`,
        width: 1376,
        height: 768,
        alt: IMAGE_ALT,
      },
    ],
  },
};

const FAQS = [
  {
    question: "Where can you kayak in bioluminescence in the U.S. Virgin Islands?",
    answer:
      "Salt River Bay on the north coast of St. Croix is the established spot we cover: a mangrove lagoon inside Salt River Bay National Historical Park and Ecological Preserve, with three local operators running night tours from Salt River Marina. It is currently the only U.S. Virgin Islands location on this site.",
  },
  {
    question: "Can you book St. Croix bio bay tours online?",
    answer:
      "Not through GetYourGuide or Viator — as of 27 December 2026 neither platform lists a bookable St. Croix bioluminescent night tour. The three Salt River operators take bookings direct through their own sites and phone lines, from $55 to $65 per person at December 2026 checked prices.",
  },
  {
    question: "When is the best time for bioluminescence in St. Croix?",
    answer:
      "Tours run year-round on dark nights around the new moon. The one measured season in the research record, June to December 2013, found the strongest bioluminescence from mid-August through the end of November.",
  },
];

const linkCls =
  "font-bold text-teal underline decoration-teal/40 underline-offset-2 hover:decoration-teal";

export default function UsVirginIslandsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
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
            name: "U.S. Virgin Islands",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "ItemList",
        name: "Bioluminescent Kayaking Locations in the U.S. Virgin Islands",
        description:
          "Bioluminescent kayaking locations covered in the U.S. Virgin Islands, currently Salt River Bay, St. Croix.",
        numberOfItems: 1,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "St. Croix — Salt River Bay",
            url: "https://bioluminescentkayaking.us/us-virgin-islands/st-croix",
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
        <main className="flex-1">
          <MoneyHero
            crumb="U.S. Virgin Islands"
            parentLabel="Destinations"
            parentHref="/destinations"
            h1="Bioluminescent Kayaking in the U.S. Virgin Islands"
            intro="One covered location so far: Salt River Bay on St. Croix, a glowing mangrove lagoon inside a national historical park and ecological preserve, with direct-book night tours from $55 per person."
            chips={[
              "1 location covered",
              "St. Croix — Salt River Bay",
              "Book direct",
              "Glows year-round",
            ]}
            image={IMAGE}
            imageAlt={IMAGE_ALT}
          />

          <Section bg="white" variant="compact">
            <Container>
              <SectionHeader
                eyebrow="Where to paddle"
                title="St. Croix, U.S. Virgin Islands"
                intro="St. Croix is currently the only U.S. Virgin Islands location we cover. We add a location only when its glow, season and tours can be verified from named sources — no placeholder pages for islands we have not checked."
                align="left"
                className="!mb-6 lg:!mb-8"
              />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
                <article className="bg-white rounded-lg border border-teal/15 overflow-hidden shadow-sm hover:shadow-md transition-shadow h-full flex flex-col justify-between group lg:col-span-1">
                  <div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={IMAGE}
                        alt={IMAGE_ALT}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-[1.025] transition-transform duration-500 ease-out"
                      />
                    </div>
                    <div className="p-6">
                      <span className="text-xs font-semibold text-ink/60">
                        Salt River Bay National Historical Park
                      </span>
                      <h3 className="font-serif text-xl font-bold text-ink leading-snug mb-2 mt-1">
                        St. Croix — Salt River Bay
                      </h3>
                      <p className="text-sm leading-relaxed text-ink/80 font-sans">
                        Year-round glow in a protected mangrove lagoon, softer
                        and more variable than Puerto Rico&apos;s brightest
                        bays. Three operators, dark-night tours, book direct.
                      </p>
                      <ul className="mt-4 space-y-1.5 text-sm text-ink/80">
                        <li>Strongest measured season: mid-Aug to end Nov</li>
                        <li>Direct-book from $55 per person (checked Dec 2026)</li>
                        <li>No glow score — no published monthly baseline</li>
                      </ul>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-4 border-t border-teal/10 flex items-center justify-between gap-4 mt-auto">
                    <div>
                      <span className="text-xs text-ink/60 block">
                        Starting price
                      </span>
                      <span className="text-sm font-bold text-teal">
                        from $55
                      </span>
                    </div>
                    <Link
                      href="/us-virgin-islands/st-croix"
                      className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-seafoam text-teal hover:bg-teal hover:text-white text-xs font-bold transition-colors shrink-0"
                    >
                      Explore →
                    </Link>
                  </div>
                </article>

                <div className="lg:col-span-2 rounded-lg border border-teal/15 bg-seafoam/50 p-5 lg:p-6">
                  <h3 className="font-serif text-xl font-semibold uppercase tracking-wide text-ink mb-3">
                    How St. Croix compares
                  </h3>
                  <div className="space-y-3 text-sm lg:text-base leading-7 text-ink/85">
                    <p>
                      Salt River Bay glows from the same organism as Puerto
                      Rico&apos;s famous bays,{" "}
                      <em>Pyrodinium bahamense</em>, but the display is
                      generally softer and more variable than Mosquito Bay at
                      its best. Mosquito Bay is currently blacked out (status
                      checked 14 December 2026), so the honest Caribbean
                      comparison today is Salt River if you are on St. Croix,
                      or Laguna Grande in Fajardo if you are based in Puerto
                      Rico. See{" "}
                      <Link
                        href="/puerto-rico/best-bioluminescent-bay"
                        className={linkCls}
                      >
                        which Puerto Rico bio bay to book now
                      </Link>{" "}
                      and the{" "}
                      <Link href="/puerto-rico" className={linkCls}>
                        Puerto Rico bio bay tours
                      </Link>{" "}
                      hub.
                    </p>
                    <p>
                      Booking works differently here. Salt River night tours
                      are not sold on GetYourGuide or Viator (checked 27
                      December 2026), so you book direct with the operator and
                      this site earns nothing from those links. The St. Croix
                      page lists all three operators with checked prices, plus
                      featured Puerto Rico tours you can book online if your
                      trip takes in both islands.
                    </p>
                    <p>
                      Timing is moon first, season second: pick a dark night
                      from the{" "}
                      <Link href="/moon-phase-calendar" className={linkCls}>
                        moon phase calendar
                      </Link>
                      , then match it to an operator&apos;s dark-night windows.
                      Our{" "}
                      <Link href="/glow-forecast" className={linkCls}>
                        glow forecast
                      </Link>{" "}
                      does not score St. Croix yet, because no published source
                      supports the monthly season baseline the forecast needs.
                    </p>
                  </div>
                </div>
              </div>
            </Container>
          </Section>

          <ProseSection
            eyebrow="Planning"
            title="Plan a U.S. Virgin Islands Glow Trip"
            bg="seafoam"
          >
            <p>
              Base yourself on St. Croix and treat the tour as an evening:
              operators meet at Salt River Marina, roughly five miles west of
              Christiansted, shortly before sunset. You need your own transport
              to the marina, and none of the three operator pages lists a hotel
              pickup for the night tour. Full logistics, operator comparison
              and rules are on the{" "}
              <Link href="/us-virgin-islands/st-croix" className={linkCls}>
                St. Croix, U.S. Virgin Islands
              </Link>{" "}
              page.
            </p>
            <p>
              Budget honestly: direct-book tickets run $55 to $65 per person at
              December 2026 checked prices, below most Puerto Rico launch-side
              tours. Compare ranges in the{" "}
              <Link
                href="/guides/how-much-does-bioluminescent-kayaking-cost"
                className={linkCls}
              >
                cost guide by location
              </Link>
              , and check how St. Croix&apos;s season sits alongside other
              regions in the{" "}
              <Link
                href="/guides/best-time-for-bioluminescent-kayaking-by-location"
                className={linkCls}
              >
                season matrix by location
              </Link>
              .
            </p>
          </ProseSection>

          <FaqSection
            title="U.S. Virgin Islands Bio Bay Questions"
            faqs={FAQS}
            bg="white"
          />
        </main>
        <Footer />
      </div>
    </>
  );
}
