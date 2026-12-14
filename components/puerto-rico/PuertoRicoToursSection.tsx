import { TourCardsSection } from "@/components/regions/TourCardsSection";

export function PuertoRicoToursSection() {
  return (
    <TourCardsSection
      variant="hub"
      bg="white"
      sectionVariant="tight"
      title="Top-rated Puerto Rico Tours"
      intro="Laguna Grande is the reliable pick right now; La Parguera for swimming. Launch sites, ratings and checked prices."
      tourIds={[
        "v9266P3",
        "v203015P1",
        "t140169",
        "v114689P1",
        "v195978P2",
        "t437542",
      ]}
    />
  );
}
