import { ChevronDownIcon } from "@/components/home/Icons";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FaqJsonLd } from "@/components/ui/FaqJsonLd";
import { nextDarkestWindow } from "@/lib/seo-dates";

export function MoonFaqSection() {
  // Computed per request from the same moon maths as the calendar grids,
  // so the next-dark-window answer can never go stale.
  const MOON_FAQS = [
    {
      question: "When is the next dark moon?",
      answer: `The next dark nights are ${nextDarkestWindow()}. "Dark moon" here means the nights around the new moon, when moonlight is weakest and the glow stands out most — if you are asking when the next dark night is, that window is the one to book. The month grids above mark every dark night, and the pattern repeats roughly every 29.5 days.`,
    },
    {
      question: "When do the bioluminescent waves start?",
      answer:
        "There is no start date, in any year. Glowing waves in the surf are a red-tide event — San Diego gets them for a few nights at a time when a Lingulodinium bloom is present, and nobody can schedule that in advance. In the bookable bays the glow is not waves at all: it is sparkle around your paddle and hull, strongest in each bay's peak season on dark-moon nights. Pick the season first, then the dark window inside it.",
    },
    {
      question: "What moon phase is best for bioluminescent kayaking?",
      answer:
        "The new moon, and the two or three nights either side of it. The sky is at its darkest and the glow stands out the most.",
    },
    {
      question: "Can you see bioluminescence during a full moon?",
      answer:
        "Usually much weaker — moonlight washes it out, the same way city lights do. The exception is a full moon that sets before your tour starts, which can still leave you a properly dark window; shaded water away from the moon helps too. Your location's forecast checks moonrise and moonset for every night, so check it before writing a bright-moon date off completely.",
    },
    {
      question: "How far ahead should I book a dark-night tour?",
      answer:
        "New-moon weekends are the first to fill in peak season, especially clear-kayak tours, so booking a few weeks ahead is sensible.",
    },
    {
      question: "Does this calendar work for every location?",
      answer:
        "Yes — the moon is the same everywhere. What changes by location is the season and the moonset time, which is why every location page carries its own forecast.",
    },
  ];

  return (
    <Section bg="seafoam" variant="compact" aria-labelledby="moon-faq-heading">
      <Container size="readable">
      <FaqJsonLd faqs={MOON_FAQS} />
        <SectionHeader
          titleId="moon-faq-heading"
          title="Frequently asked questions"
          intro="Straight answers about moonlight, dark windows and planning a night paddle."
          align="center"
        />

        <div className="space-y-4">
          {MOON_FAQS.map((faq, index) => (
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
