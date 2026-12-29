import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TourCardsSection } from "@/components/regions/TourCardsSection";
import { AuthorByline } from "@/components/about/AuthorByline";
import {
  MoneyHero,
  VerdictBox,
  DecisionTable,
  ProseSection,
  FaqSection,
  SourcesAndLinks,
} from "@/components/puerto-rico-money/MoneyPage";
import { AUTHOR } from "@/src/data/author";

const PAGE_URL =
  "https://bioluminescentkayaking.us/us-virgin-islands/st-croix";
const IMAGE = "/images/us-virgin-islands/st-croix-salt-river-bay.webp";
const IMAGE_ALT =
  "Illustration of two kayakers paddling through blue glowing water in a mangrove lagoon at night under a crescent moon in St. Croix";

export const metadata: Metadata = {
  title: "Bioluminescent Kayaking in St. Croix: Salt River Bay Guide",
  description:
    "Salt River Bay bioluminescent kayak tours in St. Croix: the three direct-book operators, prices checked December 2026, best season and moon timing, and how the glow compares with Puerto Rico.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Bioluminescent Kayaking in St. Croix: Salt River Bay Guide",
    description:
      "Salt River Bay bioluminescent kayak tours in St. Croix: the three direct-book operators, prices checked December 2026, best season and moon timing, and how the glow compares with Puerto Rico.",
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
    question: "Is the Salt River Bay glow as bright as Puerto Rico's bays?",
    answer:
      "Generally no. Salt River is described as softer and more variable than Mosquito Bay at its best, and the 2013 Park Service measurements put its high season on par with Mosquito Bay's fall 2010 levels. Mosquito Bay is currently blacked out, with counts at zero in late September 2026 and no recovery reported through December checks, so Laguna Grande is the reliable Puerto Rico comparison today.",
  },
  {
    question: "Can you swim in Salt River Bay's bioluminescence?",
    answer:
      "None of the three night-tour operators offers swimming; the tours are paddle-only. If swimming matters, choose La Parguera in Puerto Rico, the one bay in the region where swimming is generally permitted on most nights.",
  },
  {
    question: "What is the best time of year for St. Croix bioluminescence?",
    answer:
      "Tours run year-round on dark nights. The one measured season in the research record, June to December 2013, found the strongest bioluminescence from mid-August through the end of November. Within any month, the nights around the new moon beat the nights near the full moon.",
  },
  {
    question: "Why can't I book Salt River tours on GetYourGuide or Viator?",
    answer:
      "As of 27 December 2026, neither platform lists a bookable St. Croix bioluminescent night tour. GetYourGuide carries daytime rentals and Viator a daytime ecology tour. The three night operators take bookings direct through their own sites and phone lines.",
  },
  {
    question: "How much does a Salt River Bay kayak tour cost?",
    answer:
      "Checked 27 December 2026: Virgin Kayak Tours charges $65 per person from mid-November to mid-August and $55 from mid-August to mid-November. BushTribe charges $60 for either an ocean or clear kayak. Sea Thru Kayaks VI does not publish its price on its tour page.",
  },
  {
    question: "Can kids do the Salt River Bay tour?",
    answer:
      "Virgin Kayak Tours sets a minimum age of 6. Sea Thru Kayaks VI requires each child to ride with an adult. Confirm current age and weight limits with your operator when booking, since policies can change.",
  },
];

const linkCls =
  "font-bold text-teal underline decoration-teal/40 underline-offset-2 hover:decoration-teal";
const extCls =
  "font-semibold text-teal underline decoration-teal/40 underline-offset-2 hover:decoration-teal";

export default function StCroixPage() {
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
            item: "https://bioluminescentkayaking.us/us-virgin-islands",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "St. Croix",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "TouristAttraction",
        name: "Salt River Bay Bioluminescent Kayaking",
        description:
          "Bioluminescent mangrove lagoon in Salt River Bay National Historical Park and Ecological Preserve, St. Croix, U.S. Virgin Islands, with direct-book night kayak tours from Salt River Marina.",
        url: PAGE_URL,
        image: `https://bioluminescentkayaking.us${IMAGE}`,
        isAccessibleForFree: false,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Christiansted",
          addressRegion: "VI",
          addressCountry: "US",
        },
        touristType: ["Eco-tourism", "Kayaking", "Bioluminescence"],
      },
      {
        "@type": "Article",
        headline: "Bioluminescent Kayaking in St. Croix: Salt River Bay Guide",
        description:
          "Salt River Bay bioluminescent kayak tours in St. Croix: the three direct-book operators, prices checked December 2026, best season and moon timing, and how the glow compares with Puerto Rico.",
        image: `https://bioluminescentkayaking.us${IMAGE}`,
        datePublished: "2026-12-29",
        author: {
          "@type": "Person",
          name: AUTHOR.name,
          url: AUTHOR.linkedinUrl,
        },
        publisher: {
          "@type": "Organization",
          name: "BioluminescentKayaking.us",
          url: "https://bioluminescentkayaking.us/",
        },
        mainEntityOfPage: PAGE_URL,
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
            crumb="St. Croix"
            parentLabel="U.S. Virgin Islands"
            parentHref="/us-virgin-islands"
            h1="Bioluminescent Kayaking in St. Croix"
            intro="Salt River Bay glows all year inside a national historical park and ecological preserve. Three local operators run night kayak tours into the mangrove lagoon — all booked direct, from $55 to $65 per person at December 2026 checked prices."
            chips={[
              "Book direct with operators",
              "From $55 per person",
              "Dark-night tours year-round",
              "Salt River Bay",
            ]}
            image={IMAGE}
            imageAlt={IMAGE_ALT}
          />

          <Section bg="white" variant="tight">
            <Container>
              <VerdictBox
                eyebrow="The short answer — prices checked 27 Dec 2026"
                title="Real Glow, Book Direct, Softer Than Puerto Rico's Brightest"
              >
                <p>
                  Salt River Bay on the north coast of St. Croix glows all
                  year, and three local operators run night kayak tours into
                  it. Prices checked on 27 December 2026 run from{" "}
                  <strong>$55 to $65 per person</strong>. The catch is booking:
                  none of the three sells its night tour through GetYourGuide
                  or Viator, so you book direct with the operator. This page
                  lists all three with their checked prices, then shows
                  featured tours you can book online in nearby Puerto Rico,
                  clearly labelled, for readers comparing the two islands.
                </p>
                <p>
                  Set expectations honestly. Salt River&apos;s glow is
                  generally described as softer and more variable than Puerto
                  Rico&apos;s brightest bay, Mosquito Bay on Vieques. Mosquito
                  Bay is also currently blacked out. Status checked 14
                  December 2026: weekly organism counts hit zero in late
                  September 2026 and no recovery had been reported through the
                  December checks. So the practical Caribbean choice right now
                  is Salt River Bay if you are on St. Croix, or Laguna Grande
                  in Fajardo if you are based in Puerto Rico. Our guide to{" "}
                  <Link href="/puerto-rico/best-bioluminescent-bay" className={linkCls}>
                    which Puerto Rico bio bay to book now
                  </Link>{" "}
                  explains that side of the decision, and the{" "}
                  <Link href="/puerto-rico" className={linkCls}>
                    Puerto Rico bio bay tours
                  </Link>{" "}
                  hub lists the bookable options.
                </p>
                <p>
                  What Salt River offers instead of raw brightness is setting.
                  The glowing lagoon sits inside a national historical park and
                  ecological preserve, ringed by mangroves, with small groups
                  and no cruise-ship crowds. If you are already on St. Croix,
                  it is the island&apos;s signature night experience and priced
                  below most Puerto Rico launch-side tours. Compare that with
                  the ranges in our{" "}
                  <Link
                    href="/guides/how-much-does-bioluminescent-kayaking-cost"
                    className={linkCls}
                  >
                    cost guide by location
                  </Link>
                  .
                </p>
              </VerdictBox>
            </Container>
          </Section>

          <ProseSection
            eyebrow="The bay"
            title="The Bay and What Makes It Glow"
            bg="white"
          >
            <p>
              The glow concentrates in a small mangrove lagoon on the east side
              of Salt River Bay, sometimes called Mangrove Lagoon or the
              Luminous Lagoon. The organism is{" "}
              <em>Pyrodinium bahamense</em>, the same single-celled
              dinoflagellate behind Puerto Rico&apos;s famous bays.
              Peer-reviewed research on the lagoon (Reidhaar and colleagues,{" "}
              <em>Estuaries and Coasts</em>, 2016) confirms the bioluminescence
              comes from dense populations of this species in the water column.
              Each cell flashes blue-green light when the water around it is
              disturbed, so paddle strokes, dripping blades and fish moving
              below the kayak draw the light out.
            </p>
            <p>
              Dinoflagellates are not the only light in the bay. Park species
              records also list comb jellies and the fireworm{" "}
              <em>Odontosyllis phosphorea</em>, and one operator describes five
              bioluminescent organisms in the bay. Treat the exact count as
              operator description rather than settled science. The
              dinoflagellate display is the main event on every tour.
            </p>
            <p>
              Almost all of the bay sits inside Salt River Bay National
              Historical Park and Ecological Preserve. Congress created the
              park on 24 February 1992. The National Park Service puts it at
              1,015 acres, jointly managed by the Park Service and the
              Government of the U.S. Virgin Islands. The preserve protects some
              of the largest remaining mangrove forests in the Virgin Islands,
              plus coral reefs and a submarine canyon offshore. That protection
              is part of why the lagoon still works: restricted water exchange
              and mangrove nutrients help hold the plankton population in
              place.
            </p>
            <p>
              One marketing claim needs care. Operators describe Salt River as
              one of a handful of year-round bioluminescent bays in the world,
              but their counts disagree, at seven and ten respectively. The
              year-round part is consistent across operators and research. The
              ranking number is not verified, so this guide does not repeat it
              as fact.
            </p>
          </ProseSection>

          <ProseSection
            eyebrow="Timing"
            title="Season and Moon: When to Go"
            bg="seafoam"
          >
            <p>
              Operators run tours in every month, scheduled around dark nights.
              Virgin Kayak Tours publishes its tour windows for the full year,
              and the pattern is simple: tours run through the dark stretch
              around each new moon and pause near the full moon, when moonlight
              washes the glow out. BushTribe states the same policy in fewer
              words, operating on optimal moon cycle dates. Pick your night
              from the{" "}
              <Link href="/moon-phase-calendar" className={linkCls}>
                moon phase calendar
              </Link>{" "}
              first, then match it to an operator&apos;s calendar.
            </p>
            <p>
              Season still matters. A National Park Service study measured
              bioluminescence in Mangrove Lagoon from June to December 2013 and
              found three periods: relatively low from June to mid-August, high
              from mid-August through the end of November, and low again in
              November and December. The high period was comparable to levels
              measured in Mosquito Bay in fall 2010. That is one measured
              season, not a guarantee for any given year, and storms affected
              the readings. It does line up with operator pricing: Virgin Kayak
              Tours charges its lower $55 rate from mid-August to mid-November,
              inside that historically stronger window.
            </p>
            <p>
              Two honest limits. First, our{" "}
              <Link href="/glow-forecast" className={linkCls}>
                glow forecast
              </Link>{" "}
              does not cover St. Croix yet, because no published source
              supports the monthly season baseline the forecast needs. Second,
              St. Croix is not in the{" "}
              <Link
                href="/guides/best-time-for-bioluminescent-kayaking-by-location"
                className={linkCls}
              >
                season matrix by location
              </Link>{" "}
              for the same reason. When a source supports monthly values, both
              will include it. Until then, the moon calendar plus the
              operator&apos;s dark-night windows are the planning tools that
              actually exist.
            </p>
          </ProseSection>

          <Section bg="white" variant="compact">
            <Container>
              <SectionHeader
                eyebrow="Book direct"
                title="Salt River Bay Tours: Book Direct With the Operator"
                intro="All three operators launch from Salt River Marina at sunset. Prices below were checked on each operator's own page on 27 December 2026. Booking is direct, by the operator's website or phone, and this site earns nothing from these three links."
                align="left"
                className="!mb-6 lg:!mb-8"
              />
              <DecisionTable
                caption="Salt River Bay direct-book operators compared"
                head={["Operator", "Tour format", "Price per person", "Departure"]}
                rows={[
                  [
                    <a
                      key="virgin"
                      href="https://www.virginkayaktours.com/bioluminescence-kayak-tours-st-croix"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={extCls}
                    >
                      Virgin Kayak Tours
                    </a>,
                    "Pedal-drive Hobie kayaks, hands free to stir the water; published dark-night windows all year",
                    "$65 mid-Nov to mid-Aug; $55 mid-Aug to mid-Nov",
                    "Salt River Marina, meet just before sunset",
                  ],
                  [
                    <a
                      key="bushtribe"
                      href="https://www.bushtribe.com/adventures/bioluminescent-kayak"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={extCls}
                    >
                      BushTribe Eco Adventures
                    </a>,
                    "2 hours, small groups, choice of ocean or clear kayak at the same price, ecology and Arawak history narration",
                    "$60",
                    "Salt River Marina, Christiansted, at sunset",
                  ],
                  [
                    <a
                      key="seathru"
                      href="https://seathrukayaksvi.com/bioluminescent-bay-kayak-tour/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={extCls}
                    >
                      Sea Thru Kayaks VI
                    </a>,
                    "Fully transparent kayaks, 3/4 mile paddle to the bay, about 45 minutes exploring inside it",
                    "Not published on the operator page; check when booking",
                    "Salt River Marina",
                  ],
                ]}
              />
              <div className="max-w-3xl space-y-4 text-base leading-7 text-ink/85 mt-6">
                <p>
                  Choose by boat and style. Virgin Kayak Tours suits anyone
                  nervous about paddling, because the pedal drive leaves hands
                  free and the kayaks are stable; minimum age is 6 and maximum
                  weight is 260 pounds per person. BushTribe suits readers who
                  want the clear-kayak view without a clear-kayak premium, since
                  both hulls cost $60, and its guides cover the bay&apos;s
                  ecology and Arawak history. Sea Thru Kayaks VI suits readers
                  who want maximum time drifting inside the lagoon in a fully
                  transparent boat, with guides stationed rather than leading.
                  Its price is not published on its tour page, so confirm it
                  before comparing totals. We do not print a price we have not
                  verified.
                </p>
                <p>
                  A note on what you will not find: GetYourGuide lists Sea Thru
                  Kayaks VI daytime rentals in St. Croix, and Viator lists a
                  daytime Salt River ecology tour. Neither is a bioluminescence
                  product. If a booking platform shows you a St. Croix kayak
                  listing, check whether it actually goes out at night before
                  paying.
                </p>
              </div>
            </Container>
          </Section>

          <ProseSection
            eyebrow="Featured tours"
            title="Featured Tours You Can Book Online"
            bg="seafoam"
          >
            <p>
              Salt River night tours book direct, as shown above. If your trip
              also takes in Puerto Rico, or you prefer booking through a
              platform with free-cancellation options, these featured
              bioluminescent tours book online through GetYourGuide and Viator.{" "}
              <strong>
                They are Puerto Rico tours, not St. Croix tours.
              </strong>{" "}
              Prices checked 26 December 2026.
            </p>
            <p>
              Disclosure: we compare tours from GetYourGuide and may earn a
              commission — it never changes the price you pay. The same applies
              to Viator booking links on this site.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Laguna Grande, Fajardo (from $82.25):</strong> the
                most-reviewed Laguna Grande paddle in our database and the
                current Puerto Rico pick while Mosquito Bay is blacked out. Two
                hours, launch-side at Fajardo.
              </li>
              <li>
                <strong>La Parguera sunset and bio bay cruise (from $65):</strong>{" "}
                the swimming bay, by boat rather than kayak, for readers who
                want to get in the water.
              </li>
              <li>
                <strong>
                  From San Juan: bioluminescent bay kayak adventure (from
                  $110):
                </strong>{" "}
                Laguna Grande with San Juan transport included, for visitors
                without a car.
              </li>
            </ul>
            <p>
              The cards below carry the live booking links and checked starting
              prices. For the full Puerto Rico comparison, including total trip
              cost from San Juan, see{" "}
              <Link href="/puerto-rico/bio-bay-tours-from-san-juan" className={linkCls}>
                bio bay tours from San Juan
              </Link>{" "}
              and the{" "}
              <Link href="/best-bioluminescent-kayaking-tours" className={linkCls}>
                best tours page
              </Link>
              .
            </p>
          </ProseSection>

          <TourCardsSection
            tourIds={["t140169", "t437542", "t400689"]}
            title="Featured Puerto Rico Tours — Book Online"
            intro="Puerto Rico tours, not St. Croix tours. Salt River Bay night tours book direct with the operators above."
            variant="hub"
            bg="white"
            sectionVariant="tight"
          />

          <ProseSection
            eyebrow="Logistics"
            title="Getting There and What to Expect"
            bg="white"
          >
            <p>
              Salt River Marina sits on St. Croix&apos;s north coast, roughly
              five miles west of Christiansted. All three operators meet there
              shortly before sunset, brief the group, and paddle out as the sky
              darkens. Meeting times shift with sunset, so confirm yours when
              you book. You need your own transport to the marina; none of the
              three operator pages lists a hotel pickup for the night tour.
            </p>
            <p>
              Expect a paddle-only experience. None of the three operators
              sells swimming in the lagoon, so if swimming in the glow is the
              point of your trip, La Parguera in Puerto Rico is the bay that
              allows it. Wear clothes that can get wet. Virgin Kayak Tours asks
              guests not to put bug spray on arms and hands, because it can harm
              the organisms; apply repellent before you arrive and keep it off
              the skin that touches the water. Sea Thru Kayaks VI requires
              children to ride in a kayak with an adult and asks parties with
              more children than adults to call before booking.
            </p>
            <p>
              Glow strength varies night to night with moonlight, cloud, wind
              and the plankton population itself. A dark, calm night in the
              August-to-November window gives you the best odds the research
              supports. No operator can promise a brightness level, and any page
              that does is selling you something.
            </p>
          </ProseSection>

          <FaqSection title="St. Croix Bio Bay Questions" faqs={FAQS} bg="seafoam" />

          <SourcesAndLinks
            note="Operator prices are checked snapshots from 27 December 2026, not live quotes; confirm the price for your date when you book direct. Featured Puerto Rico tour prices were checked 26 December 2026."
            sources={[
              {
                label:
                  "Virgin Kayak Tours — Bioluminescence Kayak Tours St. Croix (operator page, checked 27 Dec 2026)",
                href: "https://www.virginkayaktours.com/bioluminescence-kayak-tours-st-croix",
              },
              {
                label:
                  "BushTribe Eco Adventures — Bioluminescent Kayak Trip (operator page, checked 27 Dec 2026)",
                href: "https://www.bushtribe.com/adventures/bioluminescent-kayak",
              },
              {
                label:
                  "Sea Thru Kayaks VI — St. Croix Bioluminescence Kayak Tour (operator page, checked 27 Dec 2026)",
                href: "https://seathrukayaksvi.com/bioluminescent-bay-kayak-tour/",
              },
              {
                label:
                  "National Park Service — Salt River Bay National Historical Park and Ecological Preserve",
                href: "https://www.nps.gov/sari",
              },
            ]}
            links={[
              {
                label: "U.S. Virgin Islands",
                href: "/us-virgin-islands",
                note: "The region hub: St. Croix is currently the only USVI location we cover.",
              },
              {
                label: "Which Puerto Rico bio bay to book now",
                href: "/puerto-rico/best-bioluminescent-bay",
                note: "Laguna Grande now, La Parguera to swim, Mosquito Bay blackout warning.",
              },
              {
                label: "Puerto Rico bio bay tours",
                href: "/puerto-rico",
                note: "The hub: top-rated tours across all three bays and tonight's glow.",
              },
              {
                label: "Season matrix by location",
                href: "/guides/best-time-for-bioluminescent-kayaking-by-location",
                note: "Month-by-month season baselines for the locations with published data.",
              },
              {
                label: "Cost guide by location",
                href: "/guides/how-much-does-bioluminescent-kayaking-cost",
                note: "Checked prices, medians and what drives the price.",
              },
              {
                label: "All bioluminescent tours compared",
                href: "/best-bioluminescent-kayaking-tours",
                note: "Every tour we track, with checked prices.",
              },
            ]}
          />

          <Section bg="white" variant="tight">
            <Container>
              <div className="max-w-3xl">
                <h2 className="font-serif text-xl font-semibold uppercase tracking-wide text-ink mb-3">
                  Sources checked for this page
                </h2>
                <ul className="space-y-2 text-sm leading-6 text-ink/85 list-disc pl-5">
                  <li>
                    Reidhaar, Lane, Benitez-Nelson and Gamble (2016), Spatial
                    and Temporal Variations in <em>Pyrodinium bahamense</em>{" "}
                    Cyst Concentrations in the Sediments of Bioluminescent
                    Mangrove Lagoon, St. Croix, USVI,{" "}
                    <em>Estuaries and Coasts</em>: organism identification and
                    lagoon ecology.
                  </li>
                  <li>
                    National Park Service DataStore reference 2208878,
                    Complementary Bioluminescent Study in Salt River (2013
                    measurements): June to mid-August low, mid-August to end
                    November high, November to December low.
                  </li>
                  <li>
                    Booking-platform check, 27 December 2026: GetYourGuide
                    Saint Croix catalogue and Sea Thru Kayaks VI supplier page
                    (daytime rentals only); Viator Salt River product 346079P9
                    (daytime ecology tour, out of stock). No bookable
                    bioluminescent night tour on either platform.
                  </li>
                  <li>
                    Featured tour prices: BioluminescentKayaking.us tour
                    database, checked 26 December 2026. Laguna Grande t140169
                    from $82.25; La Parguera t437542 from $65; San Juan
                    departure t400689 from $110.
                  </li>
                  <li>
                    Mosquito Bay status: Vieques Conservation and Historical
                    Trust weekly counts via Primera Hora, DRNA investigation
                    reporting, site status check dated 14 December 2026.
                  </li>
                </ul>
                <div className="mt-8">
                  <AuthorByline />
                </div>
              </div>
            </Container>
          </Section>
        </main>
        <Footer />
      </div>
    </>
  );
}
