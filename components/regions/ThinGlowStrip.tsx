import Link from "next/link";
import { getTonightConditions } from "@/lib/conditions";
import { Container } from "@/components/ui/Container";

/**
 * Thin tonight strip (Harsha, 2026-12-15): location name + score only.
 * All detail lives on /glow-forecast — this strip just links there.
 */
export async function ThinGlowStrip({
  items,
}: {
  items: { id: string; name: string }[];
}) {
  const rows = await Promise.all(
    items.map(async (item) => ({
      ...item,
      conditions: await getTonightConditions(item.id),
    }))
  );
  return (
    <div className="bg-[#0B2E35] text-white">
      <Container className="flex flex-wrap items-center gap-x-6 gap-y-1 py-2.5 text-sm">
        <span className="font-extrabold uppercase tracking-[0.18em] text-coral text-xs">
          Tonight&apos;s glow
        </span>
        {rows.map((r) => (
          <span key={r.id} className="whitespace-nowrap">
            {r.name}{" "}
            <strong className="text-coral">
              {r.conditions.bloomTracker
                ? "no bloom reported"
                : `${r.conditions.score}/100`}
            </strong>
          </span>
        ))}
        <Link
          href="/glow-forecast"
          className="ml-auto font-bold hover:text-coral whitespace-nowrap"
        >
          Full forecast →
        </Link>
      </Container>
    </div>
  );
}
