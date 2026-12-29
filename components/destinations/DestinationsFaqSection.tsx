import { ChevronDownIcon } from "@/components/home/Icons";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FaqJsonLd } from "@/components/ui/FaqJsonLd";

const DESTINATIONS_FAQS = [
  {
    question: "What is a bioluminescent bay?",
    answer:
      "A bioluminescent bay is a sheltered bay where light-producing plankton build up to a density the open sea never reaches, so the water flashes blue when it is disturbed — by a paddle, a hull or a fish. The narrow mouth matters: it keeps the organisms, and the glow, from washing away. Puerto Rico's three bio bays and Florida's Indian River Lagoon work this way; San Diego's surf glow is different, because it comes from a red tide on the open coast.",
  },
  {
    question: "Where are the bioluminescent bays in the USA?",
    answer:
      "The ones we cover cluster in six regions: Florida's Space Coast around Cocoa Beach, Titusville and Merritt Island; Puerto Rico's Mosquito Bay, Laguna Grande and La Parguera; Tomales Bay inside Point Reyes National Seashore in California; the San Juan Islands and Hood Canal in Washington; Salt River Bay on St. Croix in the U.S. Virgin Islands; and the Outer Banks in North Carolina, where the glow is occasional and tours book direct. This page maps all fourteen locations, with tonight's glow score where a published season baseline supports one.",
  },
  {
    question: "How many bioluminescent bays are there in the world?",
    answer:
      "There is no single official count, because the glow depends on plankton density, season and darkness rather than a fixed list of places. Famous bays exist in Puerto Rico, Jamaica and elsewhere, and glowing spots are reported in new places whenever conditions line up. This site covers the fourteen USA locations you can actually plan a trip around, and says plainly which ones are bookable, seasonal or unpredictable.",
  },
];

export function DestinationsFaqSection() {
  return (
    <Section bg="seafoam" variant="compact" aria-labelledby="destinations-faq-heading">
      <Container size="readable">
        <FaqJsonLd faqs={DESTINATIONS_FAQS} />
        <SectionHeader
          titleId="destinations-faq-heading"
          title="Frequently asked questions"
          intro="What a glowing bay actually is, and where to find one."
          align="center"
        />

        <div className="space-y-4">
          {DESTINATIONS_FAQS.map((faq, index) => (
            <details
              key={index}
              className="group custom-card bg-white border border-border-soft p-6 rounded-lg shadow-sm transition-all"
              {...(index === 0 ? { open: true } : {})}
            >
              <summary className="flex items-center justify-between cursor-pointer list-none font-serif text-xl text-teal font-bold">
                <h3>{faq.question}</h3>
                <span className="text-teal group-open:rotate-180 transition-transform shrink-0 ml-4">
                  <ChevronDownIcon className="w-5 h-5" />
                </span>
              </summary>
              <p className="mt-4 text-base leading-7 text-ink-muted border-t border-border-soft pt-4 font-sans">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  );
}
