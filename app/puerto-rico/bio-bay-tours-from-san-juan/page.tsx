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
import { getToursByLocation } from "@/src/data/tours";

export const metadata: Metadata = {
  title: "Bio Bay Tours from San Juan: Drive Yourself or Book Pickup?",
  description:
    "Laguna Grande is about an hour from San Juan, La Parguera about 2.5 hours. Compare driving yourself vs tours with hotel pickup, real costs, timing and checked prices.",
  alternates: {
    canonical: "https://bioluminescentkayaking.us/puerto-rico/bio-bay-tours-from-san-juan",
  },
  openGraph: {
    title: "Bio Bay Tours from San Juan: Drive Yourself or Book Pickup?",
    description:
      "Laguna Grande is about an hour from San Juan, La Parguera about 2.5 hours. Compare driving yourself vs tours with hotel pickup, real costs, timing and checked prices.",
    url: "https://bioluminescentkayaking.us/puerto-rico/bio-bay-tours-from-san-juan",
    siteName: "BioluminescentKayaking.us",
    type: "website",
    images: [
      {
        url: "https://bioluminescentkayaking.us/images/puerto_rico.webp",
        width: 1200,
        height: 630,
        alt: "Clear kayaks glowing under tranquil Caribbean waters in Puerto Rico at twilight",
      },
    ],
  },
};

const FAQS = [
  {
    question: "Which bio bay is closest to San Juan?",
    answer:
      "Laguna Grande in Fajardo. It is roughly 35–40 miles east of San Juan — about 50–70 minutes by car without traffic, longer in evening rush hour. La Parguera is about 110 miles and roughly 2.5 hours each way. Mosquito Bay is on Vieques, reached by ferry or flight from Ceiba, and effectively needs a night on the island.",
  },
  {
    question: "Do I need a rental car for a bio bay tour from San Juan?",
    answer:
      "No. Several Laguna Grande tours include San Juan hotel pickup and return, typically as a 5-hour evening trip. A rental car only wins if you already have one, are travelling as a group splitting costs, or want to pair the paddle with El Yunque or the east-coast beaches on your own schedule.",
  },
  {
    question: "Can I visit Mosquito Bay as a day trip from San Juan?",
    answer:
      "Treat it as an overnight, not a day trip. Mosquito Bay tours run after dark on Vieques, and the last ferry back to Ceiba leaves at 9:30pm on the current timetable — only the earliest tour could theoretically connect, with no margin for delays, and you would still need transport from Ceiba to San Juan late at night. Mosquito Bay is also under a blackout warning: plankton counts hit zero in late September 2026 with no recovery reported through December checks. Book Laguna Grande instead, or stay a night on Vieques with a cancellable tour.",
  },
  {
    question: "What time do bio bay tours leave San Juan?",
    answer:
      "Pickup tours are built around darkness, so departure shifts with sunset through the year. Laguna Grande trips from San Juan usually run about 5 hours door to door; La Parguera trips run 8–9 hours because of the long drive. Check the exact pickup time for your date when you book, and pick a dark-moon night using our moon calendar — a bright moon washes the glow out no matter how you travel.",
  },
  {
    question: "Is driving back from Fajardo at night difficult?",
    answer:
      "The route itself is straightforward — PR-3 and the PR-66/PR-26 expressways back to San Juan — but it is about an hour of night driving after a late paddle. If nobody in your group wants that drive, that alone justifies a pickup tour. For La Parguera, the return is roughly 2.5 hours, which is why most San Juan visitors either book transport or stay overnight on the southwest coast.",
  },
];

export default function SanJuanBioBayToursPage() {
  const tours = getToursByLocation("puerto-rico/bio-bay-tours-from-san-juan");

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
            name: "Bio Bay Tours from San Juan",
            item: "https://bioluminescentkayaking.us/puerto-rico/bio-bay-tours-from-san-juan",
          },
        ],
      },
      {
        "@type": "ItemList",
        name: "Bio Bay Tours from San Juan with Transport",
        description:
          "Bioluminescent bay tours departing San Juan with hotel pickup or transport included, to Laguna Grande and La Parguera.",
        numberOfItems: tours.length,
        itemListElement: tours.map((tour, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: tour.name,
          description: tour.verdict,
          url: tour.affiliateUrl,
        })),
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
            crumb="Bio Bay Tours from San Juan"
            h1="Bio Bay Tours from San Juan"
            intro="No bio bay is in San Juan — the decision is how you cover the distance. Laguna Grande is about an hour east and the reliable pick right now. Drive yourself if you already have a car; book pickup if you don't."
            chips={["Laguna Grande ≈ 1 hr", "La Parguera ≈ 2.5 hrs", "Pickup tours below", "Checked Prices"]}
            image="/images/puerto_rico.webp"
            imageAlt="Clear kayaks glowing under tranquil Caribbean waters in Puerto Rico at twilight"
          />

          <Section bg="white" variant="tight">
            <Container>
              <VerdictBox eyebrow="The short answer" title="Book Laguna Grande with pickup — unless you already have a car">
                <p>
                  From a San Juan hotel, the sensible default is a{" "}
                  <Link href="/puerto-rico/laguna-grande-fajardo" className="font-bold text-teal underline decoration-teal/40 underline-offset-2">
                    Laguna Grande
                  </Link>{" "}
                  evening tour with transport included: roughly an hour each way, no night driving, no parking hunt in Las Croabas, and the bay that is actually glowing reliably right now.
                </p>
                <p>
                  Drive yourself only if a rental car is already in your plans — then a launch-side tour in Fajardo is cheaper per person and you control the schedule. Skip Mosquito Bay as a San Juan day trip entirely: it needs a ferry, a night on Vieques, and its glow is under a blackout warning (details below).
                </p>
              </VerdictBox>
            </Container>
          </Section>

          <TourCardsSection
            tourIds={["t400689", "v115023P4", "t400232", "t406943", "v9406P29", "t1508483"]}
            title="Top-Rated Tours With San Juan Pickup"
            intro="Transport-included departures from San Juan: Laguna Grande kayak nights, El Yunque combos, and the long La Parguera boat trips for swimmers."
            variant="hub"
            bg="seafoam"
            sectionVariant="tight"
          />

          <Section bg="white" variant="compact">
            <Container>
              <SectionHeader
                eyebrow="The transport decision"
                title="Drive Yourself vs Book Pickup"
                intro="Same bays, very different evenings. Drive times are traffic-free estimates; San Juan evening traffic adds time on the way out."
                align="left"
                className="!mb-6 lg:!mb-8"
              />
              <DecisionTable
                caption="Driving yourself versus booking a tour with San Juan pickup, by bay"
                head={["Bay", "Drive yourself", "Tour with pickup", "Our call"]}
                rows={[
                  [
                    "Laguna Grande, Fajardo",
                    "35–40 miles, about 50–70 min each way via PR-26, PR-66 and PR-3. Launch-side tours from $65.78 in our checked prices, plus fuel and tolls.",
                    "About 5 hours door to door from San Juan hotels, from $110 in our checked prices. Someone else drives home in the dark.",
                    "Pickup for most visitors. Drive only with a car already rented.",
                  ],
                  [
                    "La Parguera, Lajas",
                    "About 110 miles, roughly 2.5 hours each way via PR-52, PR-2 and PR-116. Boat tours at the dock from $54.99 checked.",
                    "8–9 hour trips from San Juan; the long-haul option in our list runs to $199. You return late, but you don't drive it.",
                    "Only for the swim. Better as an overnight on the southwest coast than a San Juan day trip.",
                  ],
                  [
                    "Mosquito Bay, Vieques",
                    "Drive to Ceiba, ferry to Vieques, taxi to Esperanza — then the last ferry back leaves 9:30pm, before most tours end.",
                    "No reliable same-night return product. The honest version is a night on Vieques.",
                    "Not a San Juan day trip — and under a blackout warning. See below.",
                  ],
                ]}
              />
              <p className="mt-4 max-w-3xl text-sm leading-6 text-ink/70">
                One price caution: the cheapest San Juan–La Parguera card above is far below the other long-haul trips. Before booking any unusually cheap departure, confirm on the booking page that San Juan pickup is genuinely included for your date and hotel zone — pickup zones are where these products differ most.
              </p>
            </Container>
          </Section>

          <ProseSection eyebrow="Timing" title="Sunset, Darkness and the Drive Home" bg="seafoam">
            <p>
              Every option on this page is timed by darkness, not by the clock. Operators launch after sunset so the paddle happens in full dark, which means winter departures run earlier and summer departures later — and a bright moon can wash the glow out on any date. Before choosing transport, choose the night: our{" "}
              <Link href="/moon-phase-calendar" className="font-bold text-teal underline decoration-teal/40 underline-offset-2">moon phase calendar</Link>{" "}
              shows the darkest windows, and the{" "}
              <Link href="/glow-forecast" className="font-bold text-teal underline decoration-teal/40 underline-offset-2">glow forecast</Link>{" "}
              estimates tonight bay by bay.
            </p>
            <p>
              Budget the whole evening honestly. A Laguna Grande pickup tour is about five hours from hotel to hotel. Driving yourself is roughly an hour out (more in rush hour), a two-hour tour window in Fajardo, and an hour back — similar total, but the last hour is yours behind the wheel. La Parguera from San Juan is a full day however you do it: about 2.5 hours of road each way around a one-to-two-hour boat trip. That maths is why La Parguera works best paired with a night near Cabo Rojo, Ponce or Rincón, while Laguna Grande is the true San Juan evening trip.
            </p>
            <p>
              El Yunque combo tours solve a different problem: rainforest by day, bio bay by night, one pickup. They run about 12 hours and cost more, but for a short San Juan stay they replace two separate excursions and two rounds of transport. If you only care about the glow, the plain evening pickup is better value; if your itinerary is tight, the combo earns its price.
            </p>
          </ProseSection>

          <Section bg="white" variant="compact">
            <Container>
              <VerdictBox eyebrow="Blackout warning — status checked 14 Dec 2026" title="Mosquito Bay Is Not a San Juan Day Trip Right Now" tone="amber">
                <p>
                  Two separate problems stack up. First, logistics: Mosquito Bay is on Vieques. Tours meet in Esperanza after dark, and on the current ferry timetable the last boat back to Ceiba leaves at 9:30pm — only the earliest tour could even attempt that connection, with zero margin, and Ceiba is still about an hour from San Juan. Plan a night on Vieques or don't go.
                </p>
                <p>
                  Second, the glow itself: weekly counts of the glowing plankton <em>Pyrodinium bahamense</em> hit zero in late September 2026 — the bay's third blackout this century — and December checks found no recovery report. Until that changes, Mosquito Bay only makes sense with a cancellable tour and a dated operator report that the glow is back. Our{" "}
                  <Link href="/puerto-rico/best-bioluminescent-bay" className="font-bold text-teal underline decoration-teal/40 underline-offset-2">
                    best bio bay comparison
                  </Link>{" "}
                  tracks the status bay by bay.
                </p>
              </VerdictBox>
            </Container>
          </Section>

          <ProseSection eyebrow="Costs" title="What the Transport Really Costs" bg="seafoam">
            <p>
              Compare totals, not ticket prices. A launch-side Laguna Grande tour starts from $65.78 in our checked prices; the same evening with San Juan pickup starts from $110. That gap is the transport — for one or two people without a car, it is usually cheaper than renting one for the day once fuel, tolls and parking are counted, and it removes the night drive. For a group of four who already have a rental, driving wins on price and flexibility.
            </p>
            <p>
              La Parguera flips the maths: dockside boat trips start from $54.99 checked, while San Juan departures run far higher because you are buying five hours of road. Nobody should pay that premium accidentally — pay it only if swimming in the glow is the point of the trip, since La Parguera is the one Puerto Rico bio bay where swimming is generally permitted on most nights. Otherwise Laguna Grande gives San Juan visitors the stronger, shorter, cheaper night.
            </p>
          </ProseSection>

          <FaqSection title="San Juan Bio Bay Questions" faqs={FAQS} bg="white" />

          <SourcesAndLinks
            sources={[
              { label: "Laguna Grande drive times and route (PuertoRico.com)", href: "https://www.puertorico.com/laguna-grande-bioluminescent-bay" },
              { label: "San Juan to La Parguera distance and drive time (Rome2Rio)", href: "https://www.rome2rio.com/s/San-Juan/La-Parguera" },
              { label: "Ceiba–Vieques ferry timetable and last sailing (PuertoRico.com)", href: "https://www.puertorico.com/how-to-get-to-vieques" },
              { label: "Mosquito Bay blackout reporting (PuertoRico.com)", href: "https://www.puertorico.com/news/bioluminescent-bay-in-vieques-loses-brightness-as-officials-investigate" },
              { label: "La Parguera swimming position (Discover Puerto Rico)", href: "https://www.discoverpuertorico.com/profile/la-parguera-bioluminescent-bay/9054" },
            ]}
            links={[
              { label: "Best bioluminescent bay in Puerto Rico", href: "/puerto-rico/best-bioluminescent-bay", note: "Mosquito vs Laguna Grande vs La Parguera, with current glow status." },
              { label: "Puerto Rico bio bay tours & prices", href: "/puerto-rico", note: "All three bays, top-rated tours and tonight's glow strip." },
              { label: "Laguna Grande, Fajardo", href: "/puerto-rico/laguna-grande-fajardo", note: "The mangrove-channel paddle an hour from San Juan." },
              { label: "All bioluminescent tours compared", href: "/best-bioluminescent-kayaking-tours", note: "Every tour we track, filterable by region and transport." },
              { label: "Moon phase calendar", href: "/moon-phase-calendar", note: "Pick a dark night before you pick a tour." },
            ]}
          />
        </main>
        <Footer />
      </div>
    </>
  );
}
