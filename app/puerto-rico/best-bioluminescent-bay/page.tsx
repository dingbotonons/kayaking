import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TourCardsSection } from "@/components/regions/TourCardsSection";
import {
  MoneyHero,
  VerdictBox,
  DecisionTable,
  ProseSection,
  FaqSection,
  SourcesAndLinks,
} from "@/components/puerto-rico-money/MoneyPage";
import { getFromPriceFormatted } from "@/src/data/tours";

export const metadata: Metadata = {
  title: "Best Bioluminescent Bay in Puerto Rico: Mosquito vs Laguna Grande vs La Parguera",
  description:
    "Laguna Grande is the best Puerto Rico bio bay to book right now. La Parguera is the swim bay. Mosquito Bay is under a blackout warning. Brightness, swim rules, access and prices compared.",
  alternates: {
    canonical: "https://bioluminescentkayaking.us/puerto-rico/best-bioluminescent-bay",
  },
  openGraph: {
    title: "Best Bioluminescent Bay in Puerto Rico: Mosquito vs Laguna Grande vs La Parguera",
    description:
      "Laguna Grande is the best Puerto Rico bio bay to book right now. La Parguera is the swim bay. Mosquito Bay is under a blackout warning. Brightness, swim rules, access and prices compared.",
    url: "https://bioluminescentkayaking.us/puerto-rico/best-bioluminescent-bay",
    siteName: "BioluminescentKayaking.us",
    type: "website",
    images: [
      {
        url: "https://bioluminescentkayaking.us/images/bio_bay.webp",
        width: 1200,
        height: 630,
        alt: "Glowing blue bioluminescent water at night in Puerto Rico",
      },
    ],
  },
};

const FAQS = [
  {
    question: "Which is the best bioluminescent bay in Puerto Rico right now?",
    answer:
      "Laguna Grande in Fajardo. It is glowing reliably, sits about an hour from San Juan, and needs no ferry. Mosquito Bay on Vieques is historically the brightest, but plankton counts hit zero in late September 2026 and no recovery had been reported through December checks, so it cannot be the honest pick today. La Parguera is the choice only if swimming in the glow matters more than brightness or distance.",
  },
  {
    question: "Is Mosquito Bay still the brightest bio bay in the world?",
    answer:
      "Historically, yes — it held the Guinness record as the brightest bioluminescent bay. Right now, no: the glow faded from July 2026 and weekly Pyrodinium bahamense counts reached zero in the last week of September 2026, the third blackout this century. Past blackouts lasted from about a month to roughly eight months. Until a credible recovery report appears, book Mosquito Bay only with a cancellable tour and a dated operator update.",
  },
  {
    question: "Can you swim in Puerto Rico's bioluminescent bays?",
    answer:
      "Only at La Parguera, and even there it is conditional. Discover Puerto Rico, the official tourism organisation, describes La Parguera as the only one of the three where swimming is generally permitted on most nights — never guaranteed, and operator safety rules apply. Swimming is banned at Mosquito Bay and not offered on Laguna Grande tours, where you stay in the kayak.",
  },
  {
    question: "Which bio bay is easiest from San Juan?",
    answer:
      "Laguna Grande, by a wide margin: about 35–40 miles east, roughly 50–70 minutes by car without traffic, with hotel-pickup tours running about five hours door to door. La Parguera is about 110 miles and roughly 2.5 hours each way. Mosquito Bay requires the Ceiba ferry to Vieques and effectively a night on the island, because tours run after dark and the last ferry back leaves at 9:30pm.",
  },
  {
    question: "When is the best night to visit a Puerto Rico bio bay?",
    answer:
      "A dark-moon night, whichever bay you choose. Moonlight washes out the glow even when plankton levels are healthy, so check our moon phase calendar for the darkest window around your dates and the glow forecast for tonight's estimate before booking. Dark-moon weekends fill first, so book cancellable options early.",
  },
];

export default function BestBioluminescentBayPage() {
  const lagunaFrom = getFromPriceFormatted("puerto-rico/laguna-grande-fajardo") ?? "from $67";
  const pargueraFrom = getFromPriceFormatted("puerto-rico/la-parguera") ?? "from $54.99";
  const mosquitoFrom = getFromPriceFormatted("puerto-rico/mosquito-bay-vieques") ?? "from $57";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://bioluminescentkayaking.us/" },
          { "@type": "ListItem", position: 2, name: "Puerto Rico", item: "https://bioluminescentkayaking.us/puerto-rico" },
          {
            "@type": "ListItem",
            position: 3,
            name: "Best Bioluminescent Bay in Puerto Rico",
            item: "https://bioluminescentkayaking.us/puerto-rico/best-bioluminescent-bay",
          },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="min-h-screen flex flex-col bg-white text-ink">
        <Header />
        <main className="flex-1">
          <MoneyHero
            crumb="Best Bioluminescent Bay"
            h1="Best Bioluminescent Bay in Puerto Rico"
            intro="Three bays, three different nights. Right now Laguna Grande is the reliable glow, La Parguera is the swim, and Mosquito Bay — historically the brightest on Earth — is blacked out. Here is the honest comparison."
            chips={["Laguna Grande: book now", "La Parguera: swim", "Mosquito: blackout warning", "Checked Prices"]}
            image="/images/bio_bay.webp"
            imageAlt="Glowing blue bioluminescent water at night in Puerto Rico"
          />

          <Section bg="white" variant="tight">
            <Container>
              <VerdictBox eyebrow="Verdict — status checked 14 Dec 2026" title="Laguna Grande Now, La Parguera to Swim, Mosquito Only Cancellable">
                <p>
                  Most guides still crown Mosquito Bay and copy each other. The data no longer supports that: its glowing plankton counts hit zero in late September 2026, with no recovery reported through December checks. So the current ranking is{" "}
                  <strong>1. Laguna Grande</strong> for a reliable glowing paddle near San Juan,{" "}
                  <strong>2. La Parguera</strong> if swimming in the sparkles is the point, and{" "}
                  <strong>3. Mosquito Bay</strong> only with a cancellable tour and a dated operator report that the glow has returned.
                </p>
              </VerdictBox>
            </Container>
          </Section>

          <Section bg="seafoam" variant="compact">
            <Container>
              <SectionHeader
                eyebrow="Side by side"
                title="The Three Bays Compared"
                intro="Brightness is judged on current status, not reputation. Prices are the cheapest checked tour we track at each bay."
                align="left"
                className="!mb-6 lg:!mb-8"
              />
              <DecisionTable
                caption="Mosquito Bay, Laguna Grande and La Parguera compared"
                head={["", "Laguna Grande, Fajardo", "La Parguera, Lajas", "Mosquito Bay, Vieques"]}
                rows={[
                  [
                    "Glow right now",
                    "Reliable year-round glow; unaffected by the Mosquito Bay report. Our current pick.",
                    "Faintest of the three, but real — best seen from the boat and in the water.",
                    "Blackout warning: plankton counts zero late Sep 2026, no recovery reported through Dec checks.",
                  ],
                  [
                    "Swimming",
                    "No — you stay in the kayak, paddling a mangrove channel into the lagoon.",
                    "Generally permitted on most nights, never guaranteed. The only swim bay of the three.",
                    "Banned. Licensed operators only, no swimming.",
                  ],
                  [
                    "Access",
                    "About 1 hour from San Juan by car; hotel-pickup tours run ~5 hours door to door.",
                    "About 2.5 hours from San Juan; easy from Ponce, Cabo Rojo and Rincón.",
                    "Ferry or flight from Ceiba, taxi to Esperanza, night on Vieques effectively required.",
                  ],
                  [
                    "Checked prices",
                    `Tours ${lagunaFrom} at the launch; San Juan pickup from $110.`,
                    `Boat tours ${pargueraFrom} at the dock; San Juan day trips cost far more.`,
                    `Tours ${mosquitoFrom} on Vieques, before ferry and lodging.`,
                  ],
                  [
                    "Best for",
                    "First bio bay, short stays, San Juan bases, mangrove paddle.",
                    "Swimmers, boat-not-kayak travellers, southwest-coast stays.",
                    "Vieques stays with flexible, cancellable plans — once glow reports recover.",
                  ],
                ]}
              />
            </Container>
          </Section>

          <ProseSection eyebrow="Pick 1 — book now" title="Laguna Grande: The Reliable Glow" bg="white">
            <p>
              Laguna Grande wins on the combination that matters: it is glowing, it is close, and it is bookable tonight. The paddle itself is the experience — out of Las Croabas, through a dark mangrove channel, and into an open lagoon where every paddle stroke trails blue-green light. There is no swimming and no beach stop; the kayak is the viewing platform, which keeps the night focused and works for first-timers.
            </p>
            <p>
              From San Juan it is the only bay that fits an evening: about an hour each way, or a five-hour pickup tour with no driving. That is why it is our default recommendation while Mosquito Bay is dark — see{" "}
              <Link href="/puerto-rico/bio-bay-tours-from-san-juan" className="font-bold text-teal underline decoration-teal/40 underline-offset-2">
                bio bay tours from San Juan
              </Link>{" "}
              for the drive-versus-pickup decision, and the{" "}
              <Link href="/puerto-rico/laguna-grande-fajardo" className="font-bold text-teal underline decoration-teal/40 underline-offset-2">
                Laguna Grande page
              </Link>{" "}
              for launch details.
            </p>
          </ProseSection>

          <TourCardsSection
            tourIds={["t140169", "v203015P1", "v9266P3"]}
            title="Top-Rated Laguna Grande Tours"
            intro="Launch-side departures in Fajardo. Staying in San Juan? The pickup tours are on the San Juan page."
            variant="hub"
            bg="seafoam"
            sectionVariant="tight"
          />

          <ProseSection eyebrow="Pick 2 — the swim" title="La Parguera: Faintest Glow, Only Swim" bg="white">
            <p>
              La Parguera trades brightness for something neither rival offers: getting in the water. Discover Puerto Rico describes it as the only one of the three bays where swimming is generally permitted on most nights — conditional on operator safety rules, never promised for a specific date. Most trips are by boat rather than kayak, often pairing a sunset cruise with a swim stop after dark, which also suits travellers who don't want to paddle.
            </p>
            <p>
              The cost is distance. From San Juan it is roughly 110 miles and 2.5 hours each way, so as a day trip it is long and expensive; from Ponce, Cabo Rojo or Rincón it is an easy evening. Choose La Parguera when you are based on the southwest coast or when swimming in the glow outranks everything else — and confirm the swim is on for your night when you book. Details on the{" "}
              <Link href="/puerto-rico/la-parguera" className="font-bold text-teal underline decoration-teal/40 underline-offset-2">
                La Parguera page
              </Link>
              .
            </p>
          </ProseSection>

          <TourCardsSection
            tourIds={["t437542", "t885721", "v195978P2"]}
            title="Top-Rated La Parguera Tours"
            intro="Boat trips from the La Parguera waterfront, including swim stops where conditions allow."
            variant="hub"
            bg="seafoam"
            sectionVariant="tight"
          />

          <Section bg="white" variant="compact">
            <Container>
              <VerdictBox eyebrow="Blackout warning — status checked 14 Dec 2026" title="Mosquito Bay: Historically Brightest, Currently Dark" tone="amber">
                <p>
                  Mosquito Bay's reputation is earned — it held the Guinness record for the brightest bioluminescent bay on Earth. But the glow faded from July 2026, weekly counts of <em>Pyrodinium bahamense</em> hit zero in the last week of September, and officials were still investigating in November with no recovery reported through December checks. It is the bay's third blackout this century; past ones lasted from about a month to roughly eight months.
                </p>
                <p>
                  Add the logistics — ferry to Vieques, tours after dark in Esperanza, last ferry back at 9:30pm, a night on the island effectively required, swimming banned — and Mosquito Bay is currently the highest-effort, lowest-certainty choice. If you are staying on Vieques anyway, book only a cancellable tour and ask the operator for a dated glow report before you commit. We will lift this warning when a credible recovery report appears; the{" "}
                  <Link href="/puerto-rico/mosquito-bay-vieques" className="font-bold text-teal underline decoration-teal/40 underline-offset-2">
                    Mosquito Bay page
                  </Link>{" "}
                  carries the same status.
                </p>
              </VerdictBox>
            </Container>
          </Section>

          <TourCardsSection
            tourIds={["t1083143", "t1202092", "t922494"]}
            title="Mosquito Bay Tours — Book Cancellable Only"
            intro="Vieques departures for travellers already staying on the island. Confirm current glow with the operator before booking while the blackout warning stands."
            variant="hub"
            bg="seafoam"
            sectionVariant="tight"
          />

          <ProseSection eyebrow="Timing" title="The Night Matters as Much as the Bay" bg="white">
            <p>
              Whichever bay you pick, moonlight is the silent variable: a near-full moon can wash out a healthy bay, while a dark night makes even La Parguera's fainter glow obvious. Check the{" "}
              <Link href="/moon-phase-calendar" className="font-bold text-teal underline decoration-teal/40 underline-offset-2">moon phase calendar</Link>{" "}
              for the darkest window in your dates and tonight's estimate on the{" "}
              <Link href="/glow-forecast" className="font-bold text-teal underline decoration-teal/40 underline-offset-2">glow forecast</Link>
              . If your dates are fixed and moonlit, a cancellable booking protects you better than any bay choice.
            </p>
            <p>
              Budget the whole trip, not the ticket. Laguna Grande from San Juan is an evening; La Parguera from San Juan is a day; Mosquito Bay is ferry, lodging and a night. The cheapest checked tour prices — Laguna Grande {lagunaFrom}, La Parguera {pargueraFrom}, Mosquito Bay {mosquitoFrom} — only compare fairly once transport and nights are added, which is exactly how the verdict above was reached.
            </p>
          </ProseSection>

          <FaqSection title="Best Bio Bay Questions" faqs={FAQS} bg="seafoam" />

          <SourcesAndLinks
            sources={[
              { label: "Mosquito Bay blackout reporting (PuertoRico.com)", href: "https://www.puertorico.com/news/bioluminescent-bay-in-vieques-loses-brightness-as-officials-investigate" },
              { label: "La Parguera swimming position (Discover Puerto Rico)", href: "https://www.discoverpuertorico.com/profile/la-parguera-bioluminescent-bay/9054" },
              { label: "Laguna Grande drive times and route (PuertoRico.com)", href: "https://www.puertorico.com/laguna-grande-bioluminescent-bay" },
              { label: "Ceiba–Vieques ferry timetable and last sailing (PuertoRico.com)", href: "https://www.puertorico.com/how-to-get-to-vieques" },
            ]}
            links={[
              { label: "Puerto Rico bio bay tours & prices", href: "/puerto-rico", note: "The hub: top-rated tours across all three bays and tonight's glow." },
              { label: "Bio bay tours from San Juan", href: "/puerto-rico/bio-bay-tours-from-san-juan", note: "Drive yourself or book pickup — the transport decision." },
              { label: "Laguna Grande, Fajardo", href: "/puerto-rico/laguna-grande-fajardo", note: "Our current pick, an hour from San Juan." },
              { label: "La Parguera, Lajas", href: "/puerto-rico/la-parguera", note: "The swim bay on the southwest coast." },
              { label: "Mosquito Bay, Vieques", href: "/puerto-rico/mosquito-bay-vieques", note: "Blackout status and Vieques logistics." },
              { label: "All bioluminescent tours compared", href: "/best-bioluminescent-kayaking-tours", note: "Every tour we track, with checked prices." },
              { label: "the other Caribbean bio bay, in St. Croix", href: "/us-virgin-islands/st-croix", note: "Salt River Bay glows year-round; night tours book direct with local operators." },
            ]}
          />
        </main>
        <Footer />
      </div>
    </>
  );
}
