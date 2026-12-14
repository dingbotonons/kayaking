import { TourCardsSection } from "@/components/regions/TourCardsSection";

/**
 * California has no standalone bookable real-glow tour on Viator or
 * elsewhere (checked 15 Dec 2026: LED Tahoe product and a 5-day package
 * only). Honest save-tours: the reliable glowing bays travellers book
 * instead, labelled as such.
 */
export function CaliforniaToursSection() {
  return (
    <TourCardsSection
      variant="hub"
      bg="seafoam"
      sectionVariant="tight"
      title="Top-rated Tours Worth the Trip"
      intro="California's glow can't be booked on a schedule — Tomales Bay outfitters sell direct, San Diego is red-tide luck, and LED kayaks aren't bioluminescence. These are the reliable glowing-water tours travellers book instead."
      tourIds={["v9266P3", "v65756P5", "v203015P1"]}
    />
  );
}
