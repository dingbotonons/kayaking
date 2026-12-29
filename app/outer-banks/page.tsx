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

const PAGE_URL = "https://bioluminescentkayaking.us/outer-banks";
const IMAGE = "/images/outer-banks/outer-banks-night-kayak.webp";
const IMAGE_ALT =
  "Illustration of two kayakers paddling calm sound-side water at night in the Outer Banks, faint blue sparks trailing their paddle strokes beside a maritime forest shoreline and distant dunes under a crescent moon";

export const metadata: Metadata = {
  title: "Bioluminescent Kayaking in the Outer Banks: Night Kayak Guide",
  description:
    "Outer Banks bioluminescent kayak tours in Nags Head and Kitty Hawk: direct-book operators, prices checked December 2026, and an honest guide to when the glow actually appears.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Bioluminescent Kayaking in the Outer Banks: Night Kayak Guide",
    description:
      "Outer Banks bioluminescent kayak tours in Nags Head and Kitty Hawk: direct-book operators, prices checked December 2026, and an honest guide to when the glow actually appears.",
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
    question: "Is bioluminescence guaranteed on an Outer Banks kayak tour?",
    answer:
      "No. Outer Banks glow is episodic: it depends on plankton concentration, warm water, calm conditions and dark skies aligning on the same night. Operators sell guided night paddles in the right places and season. Ask what recent tours have seen before booking, and book early in your trip so weather moves stay possible.",
  },
  {
    question: "When is the best time to see bioluminescence in the Outer Banks?",
    answer:
      "The best chances run from late July through early October on warm, calm, moonless nights, per Visit OBX. The National Park Service puts best viewing in summer and fall on dark nights. Operator tours typically run mid-May to mid-September, so late July and August combine the natural window with tours actually running.",
  },
  {
    question: "How much does an Outer Banks bioluminescent kayak tour cost?",
    answer:
      "Checked 29 December 2026: Kitty Hawk Kites charges from $40 per person for the 2-hour Maritime Forest tour and from $49 for the 1.5-hour Nags Head tour, each plus a 6% online convenience fee. Outer Banks Kayak Adventures charges from $75. All three book direct with the operator.",
  },
  {
    question: "Where do the tours launch?",
    answer:
      "Kitty Hawk Kites launches its Maritime Forest tour from Kitty Hawk Kayak & Surf School in Kitty Hawk and its Nags Head tour from Nags Head Whalebone. Outer Banks Kayak Adventures is based in Kill Devil Hills and confirms the exact launch when you book. All are sound-side launches in the northern Outer Banks.",
  },
  {
    question: "Can kids do the Outer Banks night kayak tour?",
    answer:
      "It depends on the operator. Outer Banks Kayak Adventures states its night tour is not suitable for young children or beginners, and requires children 12 and under to paddle tandem with an adult. Confirm current age, weight and experience limits with your operator before booking, since policies can change.",
  },
  {
    question:
      "Why can't I book Outer Banks bioluminescence tours on GetYourGuide or Viator?",
    answer:
      "As of 28 December 2026, neither platform lists a bookable Outer Banks bioluminescent night tour. GetYourGuide carries a daytime Bodie Island clear-kayak tour. The two night operators take bookings direct through their own sites and phone lines.",
  },
  {
    question: "Is the Outer Banks glow as bright as Florida's?",
    answer:
      "Generally no. Florida's Indian River Lagoon produces a dependable summer display that operators schedule around. Outer Banks displays are usually brief and subtle, spark-like flashes in sound-side water when conditions align. If brightness and reliability decide your trip, choose Florida in season.",
  },
];

const linkCls =
  "font-bold text-teal underline decoration-teal/40 underline-offset-2 hover:decoration-teal";
const extCls =
  "font-semibold text-teal underline decoration-teal/40 underline-offset-2 hover:decoration-teal";

export default function OuterBanksPage() {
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
            name: "Outer Banks",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "TouristAttraction",
        name: "Outer Banks Bioluminescent Kayaking",
        description:
          "Occasional dinoflagellate bioluminescence in sound-side waters around Nags Head, Kitty Hawk and Kill Devil Hills, North Carolina, with direct-book night kayak tours.",
        url: PAGE_URL,
        image: `https://bioluminescentkayaking.us${IMAGE}`,
        isAccessibleForFree: false,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Nags Head",
          addressRegion: "NC",
          addressCountry: "US",
        },
        touristType: ["Eco-tourism", "Kayaking", "Bioluminescence"],
      },
      {
        "@type": "Article",
        headline:
          "Bioluminescent Kayaking in the Outer Banks: Night Kayak Guide",
        description:
          "Outer Banks bioluminescent kayak tours in Nags Head and Kitty Hawk: direct-book operators, prices checked December 2026, and an honest guide to when the glow actually appears.",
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
            crumb="Outer Banks"
            parentLabel={null}
            parentHref={null}
            h1="Bioluminescent Kayaking in the Outer Banks"
            intro="Two local operators run night kayak tours around Nags Head, Kitty Hawk and Kill Devil Hills, booked direct from $40 to $75 per person. The glow is real, but occasional — a guided night paddle with a chance of blue sparks, not a scheduled display."
            chips={[
              "Book direct with operators",
              "From $40 per person",
              "Glow occasional, not guaranteed",
              "Nags Head · Kitty Hawk",
            ]}
            image={IMAGE}
            imageAlt={IMAGE_ALT}
          />

          <Section bg="white" variant="tight">
            <Container>
              <VerdictBox
                eyebrow="The short answer — prices checked 29 Dec 2026"
                title="Real Glow, Book Direct, Never Promised"
              >
                <p>
                  Bioluminescence does appear in the Outer Banks, and two local
                  operators run night kayak tours to look for it around Nags
                  Head, Kitty Hawk and Kill Devil Hills. Prices checked on 29
                  December 2026 run from <strong>$40 to $75 per person</strong>.
                  Book direct with the operator: no Outer Banks bioluminescent
                  tour is sold through GetYourGuide or Viator.
                </p>
                <p>
                  Now the part that decides whether this page helps you or
                  wastes your evening.{" "}
                  <strong>Outer Banks glow is occasional, not scheduled.</strong>{" "}
                  It shows up when warm water, calm conditions, dark skies and a
                  plankton bloom line up, and it can be absent on a night that
                  looks perfect on paper. Nobody can promise it on a given date,
                  and any page that does is overselling. What the operators
                  actually sell is a guided night paddle in the right places at
                  the right time of year, with a real chance of blue sparks in
                  the water. Treat the glow as the bonus, not the product.
                </p>
                <p>
                  That makes the Outer Banks a different proposition from
                  Florida. Florida&apos;s lagoon glow runs on a dependable
                  summer season with bookable tours, which is why the featured
                  tours further down this page are Florida tours, clearly
                  labelled. If you are already holidaying on the Outer Banks in
                  summer, a $40 to $49 night paddle is a reasonable bet. If
                  glowing water is the point of the trip, read our{" "}
                  <Link href="/florida" className={linkCls}>
                    Florida bioluminescent kayaking tours
                  </Link>{" "}
                  hub and the{" "}
                  <Link
                    href="/guides/best-time-for-bioluminescent-kayaking-by-location"
                    className={linkCls}
                  >
                    season matrix by location
                  </Link>{" "}
                  before choosing where to go.
                </p>
              </VerdictBox>
            </Container>
          </Section>

          <ProseSection
            eyebrow="The glow"
            title="What Makes the Water Glow Here"
            bg="white"
          >
            <p>
              The light comes from dinoflagellate plankton, microscopic
              organisms that flash blue-green when the water around them is
              disturbed. The National Park Service calls them “sea sparkle” and
              notes the plankton is typically found in tropical waters, swept
              farther north when conditions align. Visit OBX, the local tourism
              board, names <em>Noctiluca scintillans</em> as the example species
              for the North Carolina coast and describes the display accurately:
              brief, subtle, spark-like flashes rather than a glowing lagoon.
            </p>
            <p>
              That distinction matters for expectations. In a Puerto Rico bio
              bay, the whole lagoon lights up around the kayak. In the Outer
              Banks, the reported display is smaller: blue flecks where a paddle
              blade pulls through the water, a short streak behind a fish, faint
              trails on still sound-side nights. Your eyes need time to adjust
              to the dark before the faintest flashes register. It is a quiet
              effect, and on the right night people describe it as electric. On
              the wrong night there is nothing to see, and the tour is a moonlit
              marsh paddle instead.
            </p>
            <p>
              Comb jellies add a second possible light source. Sea walnuts (
              <em>Mnemiopsis leidyi</em>) are documented in North Carolina
              coastal waters and flash when disturbed, and regional reporting
              places them in large numbers in spring and summer. No Outer Banks
              operator markets its tour around comb jellies, so treat them as a
              possible extra sighting rather than the main event. Our guide to{" "}
              <Link href="/guides/dinoflagellates-vs-comb-jellies" className={linkCls}>
                dinoflagellates vs comb jellies
              </Link>{" "}
              explains how the two displays differ.
            </p>
            <p>
              One operator description needs correcting rather than repeating.
              Kitty Hawk Kites attributes the glow to “glowing fluorescent
              bacteria” on its tour pages. The scientific sources above identify
              dinoflagellate plankton, and that is the explanation this guide
              uses. The tours themselves are well established; the label on the
              cause is just loose.
            </p>
          </ProseSection>

          <ProseSection
            eyebrow="Timing"
            title="When It Happens: Season, Moon and Conditions"
            bg="seafoam"
          >
            <p>
              There is no fixed season, and the sources give windows rather than
              dates. The National Park Service puts the best viewing in summer
              and fall, on dark nights before the moon rises or after it sets.
              Visit OBX narrows the best chances to late July through early
              October, after several days of warm weather, with water in the
              mid-to-upper 70s Fahrenheit, calm low-wind nights, and skies near
              a new moon. Documented events fit that pattern of unpredictability:
              in 2016, “electric blue” waves were reported along the Outer Banks
              after southeasterly wind and waves pushed plankton north, and a
              Cape Hatteras photographer quoted by NC Sea Grant needed two years
              of attempts to photograph glowing surf, calling the timing
              completely random.
            </p>
            <p>
              Operator calendars are narrower than the tourism window. Outer
              Banks Kayak Adventures typically schedules its night tour from
              mid-May through mid-September. Kitty Hawk Kites ties its Nags Head
              visibility to summer months when the water is warm enough. Note the
              tension: the operator season ends in mid-September while Visit OBX
              puts good chances into early October. If you visit in late
              September or early October, you may be in the best natural window
              with no tour running, which leaves sound-side DIY viewing from
              docks and launches as the option.
            </p>
            <p>
              The moon decides individual nights inside any window. Both
              operators separate their products honestly: dark nights are sold as
              bioluminescence tours, full-moon nights as moonlight paddles,
              because bright moonlight washes out a faint glow. Pick your date
              from the{" "}
              <Link href="/moon-phase-calendar" className={linkCls}>
                moon phase calendar
              </Link>{" "}
              first. A warm, calm, moonless night in late July or August is the
              best bet the sources support. It is still a bet.
            </p>
            <p>
              Two honest limits on our own tools. The{" "}
              <Link href="/glow-forecast" className={linkCls}>
                glow forecast
              </Link>{" "}
              does not cover the Outer Banks, because an episodic bloom has no
              monthly season baseline to model. The season matrix excludes it for
              the same reason. When a source supports monthly values, both will
              include it. Until then, the moon calendar and the operator&apos;s
              own recent reports are the planning tools that exist.
            </p>
          </ProseSection>

          <Section bg="white" variant="compact">
            <Container>
              <SectionHeader
                eyebrow="Book direct"
                title="Outer Banks Night Kayak Tours: Book Direct"
                intro="Two operators run the tours. Prices below were checked on each operator's own pages on 29 December 2026. Booking is direct, through the operator's website or phone, and this site earns nothing from these links."
                align="left"
                className="!mb-6 lg:!mb-8"
              />
              <DecisionTable
                caption="Outer Banks direct-book night kayak operators compared"
                head={["Operator", "Tour", "Price per person", "Departure"]}
                rows={[
                  [
                    <a
                      key="kitty-hawk-maritime"
                      href="https://www.kittyhawk.com/adventures/kayak-tours/night-time-kayak-tours/maritime-forest-bioluminescence-kayak-tour/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={extCls}
                    >
                      Kitty Hawk Kites
                    </a>,
                    "Maritime Forest Bioluminescence Kayak Tour, 2 hours through Kitty Hawk Woods, minimum 4 participants with 2 guides at night",
                    "From $40, plus 6% online convenience fee",
                    "Kitty Hawk Kayak & Surf School, Kitty Hawk",
                  ],
                  [
                    <a
                      key="kitty-hawk-nags-head"
                      href="https://www.kittyhawk.com/adventures/kayak-tours/night-time-kayak-tours/nags-head-bioluminescence-night-kayak-tour/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={extCls}
                    >
                      Kitty Hawk Kites
                    </a>,
                    "Nags Head Bioluminescence Night Kayak Tour, 1.5 hours in the marsh after dark",
                    "From $49, plus 6% online convenience fee",
                    "Nags Head Whalebone, Nags Head",
                  ],
                  [
                    <a
                      key="outer-banks-kayak-adventures"
                      href="https://obxadventure.com/tours/obx-moonlight-bioluminescence/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={extCls}
                    >
                      Outer Banks Kayak Adventures
                    </a>,
                    "Bioluminescence & Full Moon Night Kayak Tour, just after sunset, mid-May to mid-September, minimum 3 adults to run",
                    "From $75",
                    "Based in Kill Devil Hills; exact launch confirmed when booking",
                  ],
                ]}
              />
              <div className="max-w-3xl space-y-4 text-base leading-7 text-ink/85 mt-6">
                <p>
                  Choose by setting and group. The Maritime Forest tour is the
                  cheapest seat and the most sheltered water: a 2-hour paddle
                  through the Kitty Hawk Woods maritime forest, which suits anyone
                  who wants calm conditions and a longer time on the water. The
                  Nags Head tour is the shorter marsh paddle at 1.5 hours. Outer
                  Banks Kayak Adventures costs more and sets the firmest
                  expectations: its page states the night tour is not suitable for
                  young children or beginners, children 12 and under paddle tandem
                  with an adult, and participants over 275 pounds are asked not to
                  book. Read that as a tour run for people who can manage a kayak
                  in complete darkness.
                </p>
                <p>
                  Before paying any of them, ask two questions. First, what have
                  the last few tours actually seen? A straight answer about recent
                  glow reports tells you more than any season chart. Second, what
                  happens if conditions kill the glow or the weather turns:
                  reschedule, refund, or a moonlight paddle instead? Outer Banks
                  Kayak Adventures advises booking early in your vacation so a
                  weather move is possible. That advice applies to every operator
                  on this page.
                </p>
                <p>
                  A note on what you will not find: GetYourGuide lists a daytime
                  clear-kayak tour at Bodie Island, and neither platform lists a
                  bookable Outer Banks bioluminescence product, checked 28
                  December 2026. If a booking platform shows you an Outer Banks
                  kayak listing, check whether it actually goes out at night before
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
              Outer Banks night tours book direct, as shown above. If glowing
              water is the main goal of your trip, or you prefer booking through a
              platform with free-cancellation options, these featured
              bioluminescent tours book online through GetYourGuide and Viator.{" "}
              <strong>They are Florida tours, not Outer Banks tours.</strong>{" "}
              Florida is the nearest place where glow tours book online, and its
              lagoon glow is more reliable in season than the Outer Banks&apos;
              episodic display. Prices checked 26 December 2026.
            </p>
            <p>
              Disclosure: we compare tours from GetYourGuide and may earn a
              commission — it never changes the price you pay. The same applies to
              Viator booking links on this site.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>
                  Titusville sunset kayak tour, Merritt Island National Wildlife
                  Refuge (from $50):
                </strong>{" "}
                the cheapest Florida departure in our database, a sunset paddle
                into the refuge that ends in the glow.
              </li>
              <li>
                <strong>
                  Cocoa Beach clear-bottom bioluminescent kayak tour (from $80):
                </strong>{" "}
                clear hull from Kiwanis Island Park, so the glow shows under your
                seat as well as around the paddle.
              </li>
              <li>
                <strong>
                  Near Orlando sunset and bioluminescence paddle (from $75):
                </strong>{" "}
                two hours from Kiwanis Island Park, timed for visitors basing
                themselves in Orlando.
              </li>
            </ul>
            <p>
              The cards below carry the live booking links and checked starting
              prices. For the full comparison across every location we track, see
              the{" "}
              <Link href="/best-bioluminescent-kayaking-tours" className={linkCls}>
                best tours page
              </Link>{" "}
              and our{" "}
              <Link
                href="/guides/how-much-does-bioluminescent-kayaking-cost"
                className={linkCls}
              >
                cost guide by location
              </Link>
              .
            </p>
          </ProseSection>

          <TourCardsSection
            tourIds={["v86301P7", "t1470618", "v105290P8"]}
            title="Featured Florida Tours — Book Online"
            intro="Florida tours, not Outer Banks tours. Outer Banks night tours book direct with the operators above."
            variant="hub"
            bg="white"
            sectionVariant="tight"
          />

          <ProseSection eyebrow="Planning" title="Planning the Night" bg="white">
            <p>
              Base yourself in the northern Outer Banks. All three tours launch
              around Kitty Hawk, Kill Devil Hills and Nags Head, on the sound side
              where calmer water gives plankton a chance to concentrate and faint
              flashes a chance to register. Visit OBX also points independent
              viewers to Pamlico Sound off Hatteras Island, Ocracoke&apos;s harbour
              and back creeks, and Roanoke Sound near Manteo, all sound-side and
              sheltered. The Atlantic surf produces the rare glowing-wave
              photographs, but surf disperses plankton quickly, so treat a glowing
              beach as luck rather than a plan.
            </p>
            <p>
              Book the darkest night of your stay, early in the trip. Dark means
              near the new moon, or before moonrise and after moonset on other
              nights. Early in the trip means a weather cancellation can move to
              another evening instead of ending the attempt. Warm and calm beats
              every other factor: several warm days, low wind, and water in the
              mid-to-upper 70s are the conditions Visit OBX lists, and wind alone
              can disperse a bloom.
            </p>
            <p>
              On the water, give your eyes 15 to 20 minutes to adjust before
              judging the night. Keep phone screens and white lights off. Stir the
              water gently with a paddle blade or a hand and watch for blue flecks
              rather than a lagoon-wide glow. Wear clothes that can get wet, bring
              water, and follow your guide&apos;s instructions on staying with the
              group; paddling in complete darkness is the real skill these tours
              require. If the glow does not appear, you still get a guided night
              paddle through marsh or maritime forest, which is why the honest way
              to buy this tour is as a night paddle with a chance of
              bioluminescence, priced accordingly.
            </p>
          </ProseSection>

          <FaqSection
            title="Outer Banks Bio Bay Questions"
            faqs={FAQS}
            bg="seafoam"
          />

          <SourcesAndLinks
            note="Operator prices are checked snapshots from 29 December 2026, not live quotes; confirm the price for your date when you book direct. Featured Florida tour prices were checked 26 December 2026."
            sources={[
              {
                label:
                  "Kitty Hawk Kites — Maritime Forest Bioluminescence Kayak Tour (operator page, checked 29 Dec 2026)",
                href: "https://www.kittyhawk.com/adventures/kayak-tours/night-time-kayak-tours/maritime-forest-bioluminescence-kayak-tour/",
              },
              {
                label:
                  "Kitty Hawk Kites — Nags Head Bioluminescence Night Kayak Tour (operator page, checked 29 Dec 2026)",
                href: "https://www.kittyhawk.com/adventures/kayak-tours/night-time-kayak-tours/nags-head-bioluminescence-night-kayak-tour/",
              },
              {
                label:
                  "Outer Banks Kayak Adventures — Bioluminescence & Full Moon Night Kayak Tour (operator page, checked 29 Dec 2026)",
                href: "https://obxadventure.com/tours/obx-moonlight-bioluminescence/",
              },
              {
                label:
                  "NC Sea Grant / Coastwatch — Summer and Fall Bring Bioluminescence to the Outer Banks",
                href: "https://ncseagrant.ncsu.edu/coastwatch/summer-and-fall-bring-bioluminescence-to-the-outer-banks/",
              },
              {
                label:
                  "Visit OBX — Best Places to See Bioluminescence in OBX (When Conditions Align)",
                href: "https://www.visitobx.com/best-places-to-see-bioluminescence-in-obx-when-conditions-align",
              },
            ]}
            links={[
              {
                label: "Florida bioluminescent kayaking tours",
                href: "/florida",
                note: "The nearest bookable, more reliable summer glow.",
              },
              {
                label: "Season matrix by location",
                href: "/guides/best-time-for-bioluminescent-kayaking-by-location",
                note: "Month-by-month season baselines for locations with published data; the Outer Banks is excluded honestly.",
              },
              {
                label: "Dinoflagellates vs comb jellies",
                href: "/guides/dinoflagellates-vs-comb-jellies",
                note: "How the two possible Outer Banks light sources differ.",
              },
              {
                label: "Moon phase calendar",
                href: "/moon-phase-calendar",
                note: "Pick the darkest night of your stay first.",
              },
              {
                label: "Glow forecast",
                href: "/glow-forecast",
                note: "Tonight's estimates for locations with a published season baseline.",
              },
              {
                label: "All bioluminescent tours compared",
                href: "/best-bioluminescent-kayaking-tours",
                note: "Every bookable tour we track, with checked prices.",
              },
              {
                label: "Cost guide by location",
                href: "/guides/how-much-does-bioluminescent-kayaking-cost",
                note: "Checked prices, medians and what drives the price.",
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
                    Kitty Hawk Kites, Maritime Forest Bioluminescence Kayak Tour
                    (operator page, checked 29 December 2026): from $40 plus 6%
                    online convenience fee, 2 hours, Kitty Hawk Kayak &amp; Surf
                    School location, minimum 4 participants with 2 guides at night.
                  </li>
                  <li>
                    Kitty Hawk Kites, Nags Head Bioluminescence Night Kayak Tour
                    (operator page, checked 29 December 2026): from $49 plus 6%
                    online convenience fee, 1.5 hours, Nags Head Whalebone location.
                  </li>
                  <li>
                    Kitty Hawk Kites, Night Time Kayak Tours overview (operator
                    page, checked 29 December 2026): Nags Head visibility tied to
                    summer months and warm water, full-moon nights separated from
                    bioluminescence nights, minimum 4 participants. The
                    operator&apos;s “glowing fluorescent bacteria” wording is not
                    repeated as fact; see scientific sources below.
                  </li>
                  <li>
                    Outer Banks Kayak Adventures, Bioluminescence &amp; Full Moon
                    Night Kayak Tour (operator page, checked 29 December 2026):
                    dark-night versus full-moon product split, mid-May to
                    mid-September scheduling, minimum 3 adults, children 12 and
                    under tandem with an adult, 275 lb guidance, not suitable for
                    young children or beginners. Price from $75 from the
                    operator&apos;s tours listing, checked 29 December 2026.
                  </li>
                  <li>
                    NC Sea Grant / Coastwatch, “Summer and Fall Bring
                    Bioluminescence to the Outer Banks” (2021, updated 2024):
                    National Park Service identification of dinoflagellate plankton
                    (“sea sparkle”), typically tropical and swept north when
                    conditions align, best viewing summer and fall on dark nights,
                    2016 “electric blue” events, Cape Hatteras glowing-surf
                    photography account.
                  </li>
                  <li>
                    Visit OBX, “Best Places to See Bioluminescence in OBX (When
                    Conditions Align)”: occasionally appears, not guaranteed,
                    dinoflagellates with <em>Noctiluca scintillans</em> as example
                    species, best chances late July to early October, water
                    mid-to-upper 70s Fahrenheit, calm and new-moon conditions,
                    sound-side viewing areas including Pamlico Sound, Ocracoke and
                    Roanoke Sound.
                  </li>
                  <li>
                    Comb jelly presence: sea walnut (<em>Mnemiopsis leidyi</em>)
                    documented in North Carolina coastal waters (Pine Knoll Shores /
                    Crystal Coast reporting) and reported in large numbers in North
                    Carolina in spring and summer (Dogwood Alliance). No Outer Banks
                    operator markets tours around comb jellies; included as possible
                    additional sighting only.
                  </li>
                  <li>
                    Booking-platform gate check, 28 December 2026: no bookable
                    GetYourGuide or Viator Outer Banks bioluminescent tour;
                    GetYourGuide lists a daytime Bodie Island clear-kayak tour only.
                  </li>
                  <li>
                    Featured tour prices: BioluminescentKayaking.us tour database,
                    checked 26 December 2026. Titusville v86301P7 from $50; Cocoa
                    Beach clear-bottom t1470618 from $80 (dual-provider, cards show
                    both prices); Near Orlando v105290P8 from $75.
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
