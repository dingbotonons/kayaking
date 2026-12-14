import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

/** Anti-sell decision helper (Diamond Head pattern): honest DIY case first. */
export function DecisionHelperSection() {
  return (
    <Section bg="white" variant="compact" aria-labelledby="decision-heading">
      <Container>
        <SectionHeader
          titleId="decision-heading"
          eyebrow="Read this before you book"
          title="Do you actually need a guided tour?"
          intro="Sometimes no. Here's the honest split — then the tours worth paying for."
          align="left"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <div className="bg-seafoam/60 border border-teal/15 rounded-[20px] p-6 lg:p-8 h-full">
            <h3 className="font-serif text-xl font-bold text-teal mb-4">You probably don&apos;t need a tour if…</h3>
            <ul className="space-y-3 text-base leading-7 text-ink/80 font-sans list-disc pl-6">
              <li>You just want to <em>see</em> glow from shore on a dark night — check the <Link className="font-bold text-teal underline" href="/glow-forecast">glow forecast</Link> and go to a dark beach or dock.</li>
              <li>You&apos;re an experienced paddler with your own kayak, lights and local knowledge of the launch.</li>
              <li>The moon is near full — no tour fixes a bright sky. Wait for the <Link className="font-bold text-teal underline" href="/moon-phase-calendar">dark window</Link>.</li>
            </ul>
          </div>
          <div className="bg-cream border border-gold/30 rounded-[20px] p-6 lg:p-8 h-full">
            <h3 className="font-serif text-xl font-bold text-teal mb-4">A guided tour makes sense if…</h3>
            <ul className="space-y-3 text-base leading-7 text-ink/80 font-sans list-disc pl-6">
              <li>You want to paddle <em>in</em> the glow — mangrove tunnels and lagoon launches are hard to find unguided at night.</li>
              <li>You need transport (San Juan → Fajardo), a clear kayak, or a swim stop at La Parguera.</li>
              <li>It&apos;s a dark-moon weekend — those departures fill first, so check dates early and prefer cancellable options.</li>
            </ul>
            <p className="mt-4 text-sm text-ink/70 font-sans">
              Watch out: LED-lit &ldquo;glow kayaks&rdquo; are not bioluminescence. Every tour below is a real glowing-water paddle, or we say so plainly.
            </p>
          </div>
        </div>
        <nav aria-label="Tour filters" className="flex flex-wrap gap-2 mt-8">
          {[
            ["Quick picks", "#quick-picks"],
            ["Compare table", "#compare-table"],
            ["Florida tours", "/florida#tours"],
            ["Puerto Rico tours", "/puerto-rico#tours"],
            ["Clear kayaks", "/guides/clear-kayak-vs-regular-kayak"],
          ].map(([label, href]) => (
            <Link key={href} href={href} className="h-10 px-4 inline-flex items-center rounded-full border border-teal/30 text-teal text-sm font-bold hover:bg-seafoam transition-colors">
              {label}
            </Link>
          ))}
        </nav>
      </Container>
    </Section>
  );
}
