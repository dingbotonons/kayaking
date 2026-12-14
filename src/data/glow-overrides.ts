/**
 * Dated glow-status overrides. When a bay's real-world status breaks
 * the season-baseline model (e.g. a blackout), add an entry here:
 * the score is capped and the label/summary carry the status
 * everywhere glow renders. Lift the override only when a credible
 * recovery report exists; reviewBy forces a re-check.
 */
export interface GlowOverride {
  locationId: string;
  status: "blackout";
  /** Score ceiling while active. */
  scoreCap: number;
  label: string;
  note: string;
  since: string; // YYYY-MM-DD
  reviewBy: string; // YYYY-MM-DD — re-verify status by this date
  sourceNote: string;
}

export const GLOW_OVERRIDES: GlowOverride[] = [
  {
    locationId: "mosquito-bay",
    status: "blackout",
    scoreCap: 10,
    label: "Blackout — poor chance",
    note: "Blackout reported: Pyrodinium counts hit zero in late September 2026 and no recovery had been reported through December 2026 checks. Check current operator reports before booking Vieques; Laguna Grande is the reliable Puerto Rico pick right now.",
    since: "2026-09-30",
    reviewBy: "2027-01-31",
    sourceNote: "Verified 2026-12-14 from operator/DRNA reporting of zero counts late Sep 2026; no recovery report found through Dec 2026.",
  },
];

export function getGlowOverride(locationId: string, dateLocal: string): GlowOverride | null {
  return (
    GLOW_OVERRIDES.find(
      (o) => o.locationId === locationId && dateLocal >= o.since
    ) ?? null
  );
}
