import { ChevronDownIcon } from "@/components/home/Icons";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FaqJsonLd } from "@/components/ui/FaqJsonLd";

const FORECAST_FAQS = [
  {
    question: "Can you see the bioluminescence tonight?",
    answer:
      "It depends where you are — there is no single answer for the whole country. Start with Tonight at a glance at the top of this page: a Good or Excellent score on a dark-moon night in that bay's peak season is your best chance of seeing bioluminescence today. A Poor score usually means a bright moon, cloud, wind or the wrong season, and waiting for a darker night beats hoping. Every score is a labelled estimate from moon, cloud, wind and season, not a live measurement of the water.",
  },
  {
    question: "Is Cocoa Beach bioluminescence right now?",
    answer:
      "Check the Cocoa Beach score in Tonight at a glance and the 7-night outlook further down — both update daily. Cocoa Beach glows in two different ways across the year: dinoflagellate sparkle in the warm months, roughly June to October, and comb jellies from November to May. Either way, a dark moon makes the difference between a faint shimmer and a proper show, so pick the darkest night of your trip rather than the first one.",
  },
  {
    question: "Is there bioluminescence right now in Florida?",
    answer:
      "Check the Florida rows above — the forecast updates every day. Cocoa Beach and Titusville & Merritt Island are scored separately because conditions can differ across the lagoon. In summer the glow is the dinoflagellate sparkle; in winter it's comb jellies.",
  },
  {
    question: "Can you see bioluminescence in the rain?",
    answer:
      "Light rain doesn't stop the glow, and cloud cover can even help by hiding the moon. Lightning and high wind are what cancel tours.",
  },
  {
    question: "How likely am I to see the glow on my trip?",
    answer:
      "Pick an Excellent or Good night near the new moon in the location's peak season and the odds are strongly in your favour. Living things don't do guarantees — that's exactly why this forecast exists.",
  },
  {
    question: "Why did my tour look dimmer than the photos?",
    answer:
      "Glow photos are long exposures: the camera gathers light for seconds at a time. Your eyes see the real, gentler version. A bright moon or a Poor-rated night are the usual reasons a tour looks dim.",
  },
];

export function ForecastFaqSection() {
  return (
    <Section bg="seafoam" aria-labelledby="forecast-faq-heading">
      <Container size="readable">
        <FaqJsonLd faqs={FORECAST_FAQS} />
        <SectionHeader
          titleId="forecast-faq-heading"
          title="Frequently asked questions"
          intro="Clear, practical answers about booking and catching the bioluminescence."
          align="center"
        />

        <div className="space-y-4">
          {FORECAST_FAQS.map((faq, index) => (
            <details
              key={index}
              className="group custom-card bg-white border border-border-soft p-6 rounded-lg shadow-sm transition-all"
              {...(index === 0 ? { open: true } : {})}
            >
              <summary className="flex items-center justify-between cursor-pointer list-none font-serif text-xl text-teal font-bold">
                <h3>{faq.question}</h3>
                <span className="text-teal group-open:rotate-180 transition-transform duration-200 shrink-0 ml-4">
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
