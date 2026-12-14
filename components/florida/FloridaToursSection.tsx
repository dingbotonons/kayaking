import { TourCardsSection } from "@/components/regions/TourCardsSection";

export function FloridaToursSection() {
  return (
    <TourCardsSection
      variant="hub"
      bg="seafoam"
      sectionVariant="tight"
      title="Top-rated Florida Tours"
      intro="Launch sites, ratings and checked prices — pick a dark-moon night."
      tourIds={[
        "t697907",
        "v65756P5",
        "t1470618",
        "v176157P1",
        "v86301P7",
        "v105290P8",
      ]}
    />
  );
}
