import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "@/components/ui/Icons";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FaqJsonLd } from "@/components/ui/FaqJsonLd";

/** Shared building blocks for the two Puerto Rico money pages
 *  (San Juan transport decision + best-bay comparison).
 *  Cards render via TourCardsSection: Checked Price +
 *  Check Availability only, no brands, no dates. */

export function MoneyHero({
  crumb,
  h1,
  intro,
  chips,
  image,
  imageAlt,
  parentLabel = "Puerto Rico",
  parentHref = "/puerto-rico",
}: {
  crumb: string;
  h1: string;
  intro: string;
  chips: string[];
  image: string;
  imageAlt: string;
  parentLabel?: string | null;
  parentHref?: string | null;
}) {
  return (
    <section className="relative w-full overflow-hidden bg-[#0B2E35] text-white">
      <Image src={image} alt={imageAlt} fill priority unoptimized className="object-cover opacity-55" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B2E35]/90 via-[#0B2E35]/60 to-transparent" />
      <Container className="relative py-6 lg:py-8">
        <nav aria-label="Breadcrumb" className="mb-3">
          <ol className="flex flex-wrap items-center space-x-2 text-xs text-white/80">
            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
            {parentLabel && parentHref && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-white/50" />
                <li><Link href={parentHref} className="hover:text-white transition-colors">{parentLabel}</Link></li>
              </>
            )}
            <ChevronRight className="w-3.5 h-3.5 text-white/50" />
            <li className="font-semibold text-amber-300" aria-current="page">{crumb}</li>
          </ol>
        </nav>
        <div className="max-w-3xl hero-enter">
          <h1 className="font-serif text-3xl lg:text-4xl font-bold uppercase tracking-wide leading-tight mb-2">{h1}</h1>
          <p className="text-white/90 text-sm lg:text-base leading-6 mb-3">{intro}</p>
          <div className="flex flex-wrap gap-2 text-[11px] font-extrabold uppercase tracking-wider">
            {chips.map((chip) => (
              <span key={chip} className="bg-white/15 border border-white/25 px-2.5 py-1 rounded-md">{chip}</span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function VerdictBox({
  eyebrow,
  title,
  children,
  tone = "seafoam",
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  tone?: "seafoam" | "amber";
}) {
  const styles =
    tone === "amber"
      ? "bg-amber-50 border-amber-300/70"
      : "bg-seafoam/70 border-teal/20";
  return (
    <div className={`rounded-lg border p-5 lg:p-6 ${styles}`}>
      <span className="text-[11px] font-extrabold tracking-[0.2em] uppercase text-[#B97A08] block mb-1.5">{eyebrow}</span>
      <h2 className="font-serif text-2xl lg:text-3xl font-semibold uppercase tracking-wide text-ink leading-tight mb-2">{title}</h2>
      <div className="text-sm lg:text-base leading-7 text-ink/85 space-y-3">{children}</div>
    </div>
  );
}

export function DecisionTable({
  head,
  rows,
  caption,
}: {
  head: string[];
  rows: React.ReactNode[][];
  caption?: string;
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-teal/15 shadow-sm">
      <table className="w-full min-w-[720px] text-left text-sm font-sans">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="bg-[#0B2E35] text-white">
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-serif uppercase tracking-wide text-sm">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-seafoam/50"}>
              {row.map((cell, j) =>
                j === 0 ? (
                  <th key={j} scope="row" className="px-4 py-3.5 font-bold text-teal align-top">{cell}</th>
                ) : (
                  <td key={j} className="px-4 py-3.5 text-ink/85 leading-6 align-top">{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ProseSection({
  eyebrow,
  title,
  intro,
  bg = "white",
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  bg?: "white" | "seafoam";
  children: React.ReactNode;
}) {
  return (
    <Section bg={bg} variant="compact">
      <Container>
        <SectionHeader eyebrow={eyebrow} title={title} intro={intro} align="left" className="!mb-6 lg:!mb-8" />
        <div className="max-w-3xl space-y-4 text-base leading-7 text-ink/85">{children}</div>
      </Container>
    </Section>
  );
}

export function FaqSection({
  title,
  faqs,
  bg = "seafoam",
}: {
  title: string;
  faqs: { question: string; answer: string }[];
  bg?: "white" | "seafoam";
}) {
  return (
    <Section bg={bg} variant="compact">
      <FaqJsonLd faqs={faqs} />
      <Container>
        <SectionHeader eyebrow="Questions" title={title} align="left" className="!mb-6 lg:!mb-8" />
        <div className="max-w-3xl space-y-3">
          {faqs.map((faq) => (
            <details key={faq.question} className="group rounded-lg border border-teal/15 bg-white p-5">
              <summary className="cursor-pointer font-serif text-lg font-semibold uppercase tracking-wide text-ink list-none flex items-center justify-between gap-4">
                {faq.question}
                <span aria-hidden className="text-[#B97A08] font-bold group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-sm lg:text-base leading-7 text-ink/85">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function SourcesAndLinks({
  sources,
  links,
  note = "Drive times are traffic-free estimates — evening traffic out of San Juan runs longer. Tour prices on cards are checked snapshots, not live quotes; the booking page shows the price for your date.",
}: {
  sources: { label: string; href: string }[];
  links: { label: string; href: string; note: string }[];
  note?: string;
}) {
  return (
    <Section bg="white" variant="compact">
      <Container>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-teal/15 bg-seafoam/50 p-5 lg:p-6">
            <h2 className="font-serif text-xl font-semibold uppercase tracking-wide text-ink mb-3">Sources we checked</h2>
            <ul className="space-y-2 text-sm leading-6 text-ink/85">
              {sources.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal underline decoration-teal/40 underline-offset-2 hover:decoration-teal">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs leading-5 text-ink/60">{note}</p>
          </div>
          <div className="rounded-lg border border-teal/15 bg-white p-5 lg:p-6">
            <h2 className="font-serif text-xl font-semibold uppercase tracking-wide text-ink mb-3">Keep planning</h2>
            <ul className="space-y-3 text-sm leading-6">
              {links.map((l) => (
                <li key={l.href + l.label}>
                  <Link href={l.href} className="font-bold text-teal underline decoration-teal/40 underline-offset-2 hover:decoration-teal">
                    {l.label} →
                  </Link>
                  <span className="block text-ink/70">{l.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
