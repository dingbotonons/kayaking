import Link from "next/link";
import { Container } from "@/components/ui/Container";

/** Contextual internal links with money-page anchors (SEO CTR package). */
export function SeoInternalLinks() {
  return (
    <section className="bg-white py-8">
      <Container>
        <p className="mx-auto max-w-3xl text-center text-sm leading-6 text-slate-600">
          New to{" "}
          <Link href="/" className="font-semibold text-teal-800 underline underline-offset-2">
            bioluminescent kayaking
          </Link>
          ? Start with tonight&apos;s glow and the darkest moon nights, then
          compare{" "}
          <Link
            href="/best-bioluminescent-kayaking-tours"
            className="font-semibold text-teal-800 underline underline-offset-2"
          >
            bioluminescent kayak tours
          </Link>{" "}
          near where you&apos;re staying — checked prices, clear kayaks, swim
          stops and transport included.
        </p>
      </Container>
    </section>
  );
}
