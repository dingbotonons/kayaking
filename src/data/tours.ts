import { buildAffiliateUrl, buildViatorUrl } from "@/lib/affiliates";

/**
 * Tour database — GetYourGuide only.
 *
 * Source: manual GetYourGuide catalogue grab, 12 Nov 2026 (the partner
 * CSV export was blocked, so every row was verified on its live
 * GetYourGuide activity page). Prices re-grabbed 26-27 Dec 2026: every
 * rendered listing verified on its live provider page (52 listings),
 * 3 delisted/out-of-stock rows moved to HELD_TOURS, 1 row still
 * unpriced. Prices are that snapshot, stamped with PRICE_CHECKED_DATE
 * wherever they render — never presented as live.
 *
 * TOURS holds only status "current" rows and is the only list components
 * may render. HELD_TOURS holds "legacy-recheck" rows (verified from
 * older crawls, absent from current listings — re-check bookability
 * before use) and "hold" rows (unverified ID or per-group pricing).
 * Nothing renders HELD_TOURS.
 *
 * Rows from the suspended second provider were removed site-wide.
 */

export type TourStatus = "current" | "legacy-recheck" | "hold";

export interface Tour {
  id: string;
  name: string;
  region: string;
  locationSlug: string;
  launchPoint: string;
  provider: "GetYourGuide" | "Viator"; // Viator approved 2026-12-15, pid links only
  providerProductId: string;
  affiliateUrl: string;
  duration: string;
  startingPrice: number | null;
  priceFormatted: string;
  priceCheckedDate: string;
  verdict: string;
  rating: number | null;
  reviewCount: number | null;
  tourType: string;
  status: TourStatus;
  image: string;
  imageAlt: string;
  slug: string;
  /** Viator mapping (approval 2026-12-15). UI stays hidden until pid set. */
  viatorProductCode?: string;
  viatorSlugPath?: string;
  viatorPrice?: number | null;
  viatorRating?: number | null;
  viatorReviews?: number | null;
  viatorCheckedDate?: string;
}

export const PRICE_CHECKED_DATE = "26 Dec 2026";

const COCOA_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBqkA18hVmCaxWldXtFGHmzrFpf1dE9jBL75iP3trbIzOgKIT1KOH80ruoUj6AZgSePZNVBN-UlrHeG1G9nE8c9WGJPtkSRaZpW2sdP3E4UFQgS85Ywdv6XRtaJSi3waOpbBOLPOT9Uak1BKi0FSpa1fWjE_oeZW6oj8uB3MpULIlxUOTCMMljxvPfP2U4_RaCjbeOhy2slNu_y7pjZ9YaPzOIOH4qLayZTz5av0YXn3sI27DPY9fJ5J9WfXB_I-3Lizlfx3N8ZQZ-G";
const COCOA_IMG_ALT =
  "Tourists paddling in clear acrylic kayaks through calm turquoise coastal lagoon waters with subtle glowing blue swirls under night skies";
const MERRITT_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDM2fZw2_v9kHqUhoopapW7BvyNvE_E-onGpCmtDQsXgoAv2k4MY-xUHxCFJ9vZ18WDRBNVSJnPqOsvID6u6SwX9aNwAlxheTmyyMdpV2VnoMmm9I03mPHgueihw4DmEHOwx2SL4WLuvq2ZIyjF7_18nLAQ6Rq3fUVVOBhbfxWm831nwzjUorM5d-Mn_3f-NWtQBDPYeAF2oOqEUteXIkWJkmeFRnCHGQGTKJXikZMo2sIfI6yfGEDcDXElrEiiw0i9TaUf_qkW-SZx";
const MERRITT_IMG_ALT =
  "Classic tandem kayaks launching at Haulover Canal in Merritt Island National Wildlife Refuge";
const COMBJELLY_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDfj_9jUAY2pS2GjbJnOkdiWn7oBKdby63P3sdlgJr-sq_UweTV8DR4CeP5CaOLFz4M4DYZypY6crlcbzD3_ZOsQ-HXXhVDekxj9uDgrSA023Mqj33mKUpv9PHgOdPBNykOTkFhWj6riL6fabYh3naPce1c-ef47IDqw1MK7iLCufeR7-z3XiHX4HFxdleeAIdiaZ-y5XEMydOXBU_rc8B9j5iBGVI0wOtyw8E2I_KugAiBtv0OO6g57tMMIc37aLS-z65qOLgaeblx";
const COMBJELLY_IMG_ALT =
  "Winter night kayaking with comb jellies glowing under paddle blades in Florida";
const VIEQUES_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCpFy0xtn0GszSd67HdDuOe8P74q656zZQCY2w7eHntVCyD9v3_AdrNB_8HJ-OwtxPv8CpevSYKW31tRY02udtKe952KlY4--9NOzBYtzFKDXFrpd17oCtUPskCRrzEUQILmZUKhep21qIWMfednMSZfxv3GS98F7Ca_1meAzC-AGW23t6w2dkiwHE-pIY156YDR2q0jdd2l4Rf2VLVU8yghaUUeY5cFkhawyNi3FP-fYIgCWeDrZ5SELKHx63Bev0QwZxQe36VL3FF";
const VIEQUES_IMG_ALT =
  "Clear kayak resting on quiet waters in Mosquito Bay Vieques Puerto Rico against lush mangroves at evening twilight";
const FAJARDO_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCC6KGXXcV4pQ5Xn04iDN0gfFXdcBM7xrAPLE61effG2pPG5BLxYVLLtVzqox7Dy1aE6KbaCCdjtwdPBLskB6RVl3sXOM88Wtk0SBgFXKCFYIKBrc_XwSVE74_y_18T64FdA1xsXM6Uk0VeCRXAuIWx8eOKwo4Dbg2JfwnMXprQRRKSsaKeQ5tCsWOjbp7UAT3TOz4neZb3vDF8tQz5svOwGm0fEU0ViWjkRJTHlqRQVpqokHwL5SJ9X7pp6b6uMbxVZck5tVtHMnpY";
const FAJARDO_IMG_ALT =
  "Tandem kayak navigating through a mangrove tunnel leading into Laguna Grande Fajardo at dusk";
const PUERTO_RICO_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDjp-tppXdW3LBXTqrAANKOH_KLaMUOIQ8BhH7GvBezlUUtVdGga4kC_oKdu6Hr_yCkgE3eioI7f1n_rG85P5lZ1yH0_OVFjn9i7FlPtZC-s9t4vY-09V_YJKA5nOgybjMOaLgKEQnSvPft4VPgVrKGR2r2gVEyNFfCOqj3WZ8ZqnA5fbfxHaRtftbDLqmJkMmQbSa4kNhDp9dxaKXy7RcSaX7CuH2F-c63Tu4-6FZYHI0HeGvQKZ7zmgW7QJUVW5BQ6Fsci1_uf8nU";
const PUERTO_RICO_IMG_ALT =
  "Tropical palm shoreline and calm Caribbean waters of Vieques Puerto Rico at dusk";
const WASHINGTON_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBzvz4DGvFkr4hlDb2HFn1svmZ_idg7_f2RfevNhQjSkGXlrtg4VKkGHEhknWLQJDSfB44QYhWYAFEXNDkhv98FgU_DIel90s1dc3U4ahRxl9bJpOwkY9L_97V4hj45ifbbsiKiqowumuE3SwaswjwIWEOkIK234cmMrEPWpOemlLnoARG8pvE_8sc4hRwGp_b5ZEGje49UCLmedyH8GmLDXE3dLaVO3SDREZhAVOjc-O1B5BHhjpB-tHjpkGKE8ybrFt83ouA9dKeL";
const WASHINGTON_IMG_ALT =
  "Rocky pine-covered coastline and calm waters of the San Juan Islands Washington at twilight";

type TourSeed = Omit<
  Tour,
  "provider" | "affiliateUrl" | "priceCheckedDate" | "status" | "slug"
>;

function currentTour(seed: TourSeed): Tour {
  return {
    ...seed,
    provider: "GetYourGuide",
    affiliateUrl: buildAffiliateUrl(seed.providerProductId),
    priceCheckedDate: PRICE_CHECKED_DATE,
    status: "current",
    slug: seed.id,
  };
}

/** Viator-only row (approval + pid 2026-12-15, links only, no API).
 *  Price/rating are the dated Viator snapshot in the seed. */
function viatorTour(seed: TourSeed & { viatorProductCode: string }): Tour {
  return {
    ...seed,
    provider: "Viator",
    affiliateUrl: buildViatorUrl(seed.viatorProductCode, seed.viatorSlugPath) ?? "",
    priceCheckedDate: seed.viatorCheckedDate ?? "15 Dec 2026",
    status: "current",
    slug: seed.id,
  };
}

function heldTour(seed: TourSeed, status: "legacy-recheck" | "hold"): Tour {
  return {
    ...seed,
    provider: "GetYourGuide",
    affiliateUrl: seed.providerProductId
      ? buildAffiliateUrl(seed.providerProductId)
      : "",
    priceCheckedDate: PRICE_CHECKED_DATE,
    status,
    slug: seed.id,
  };
}

export const TOURS: Tour[] = [
  // ── Featured three (homepage) ──────────────────────────────────────────
  currentTour({
    id: "t697907",
    name: "Bioluminescent Kayak Tour, Cocoa Beach & Merritt Island",
    region: "Florida",
    locationSlug: "florida/cocoa-beach",
    launchPoint: "Cape Crossing Marina, Merritt Island",
    providerProductId: "t697907",
    duration: "1.5 hours",
    startingPrice: 64.2,
    priceFormatted: "from $64.20",
    verdict:
      "The most-reviewed Cocoa Beach paddle, launching into the Indian River Lagoon",
    rating: 4.5,
    reviewCount: 169,
    tourType: "regular kayak",
    image: "/images/tours/t697907.jpg",
    imageAlt: "Bioluminescent Kayak Tour, Cocoa Beach & Merritt Island — tour photo",
  }),
  currentTour({
    id: "t922494",
    name: "Vieques: Bioluminescent Bay Full Clear Kayaking",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/mosquito-bay-vieques",
    launchPoint: "Mosquito Bay, Vieques",
    providerProductId: "t922494",
    duration: "2 hours",
    startingPrice: 112,
    priceFormatted: "from $112",
    verdict: "Full clear-kayak paddle in Mosquito Bay — check current glow reports before booking (blackout reported Sep 2026)",
    rating: 4.7,
    reviewCount: 108,
    tourType: "clear kayak",
    image: "/images/tours/t922494.jpeg",
    imageAlt: "Vieques: Bioluminescent Bay Full Clear Kayaking — tour photo",
  }),
  currentTour({
    id: "t140169",
    name: "Fajardo: Bio Bay Kayak Tour",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/laguna-grande-fajardo",
    launchPoint: "Laguna Grande, Fajardo",
    providerProductId: "t140169",
    duration: "2 hours",
    startingPrice: 82.25,
    priceFormatted: "from $82.25",
    verdict: "The most-reviewed Laguna Grande paddle",
    rating: 4.4,
    reviewCount: 311,
    tourType: "regular kayak",
    image: "/images/tours/t140169.jpeg",
    viatorProductCode: "d23854-115023P2",
    viatorSlugPath: "/tours/Fajardo/Bioluminescent-Bay-Night-Kayaking-Tour-8-00pm-Laguna-Grande-Fajardo/d23854-115023P2",
    viatorPrice: 104.25,
    viatorRating: 4.4,
    viatorReviews: 311,
    viatorCheckedDate: "26 Dec 2026",
    imageAlt: "Fajardo: Bio Bay Kayak Tour — tour photo",
  }),

  // ── Florida: Cocoa Beach ───────────────────────────────────────────────
  currentTour({
    id: "t1470618",
    name: "Florida: Clear Bottom Bioluminescent Kayak Tour",
    region: "Florida",
    locationSlug: "florida/cocoa-beach",
    launchPoint: "Kiwanis Island Park, Merritt Island",
    providerProductId: "t1470618",
    duration: "1.5 hours",
    startingPrice: 100.03,
    priceFormatted: "from $100.03",
    verdict: "Clear-bottom kayak from Kiwanis Island Park — the glow right under your seat",
    rating: 5.0,
    reviewCount: 1,
    tourType: "clear kayak",
    image: "/images/tours/t1470618.png",
    viatorProductCode: "d25319-86301P8",
    viatorSlugPath: "/tours/Cocoa-Beach/Florida-Bioluminescence-Clear-Kayak-Tour-Cocoa-Beach-Kiwanis-Island/d25319-86301P8",
    viatorPrice: 80,
    viatorCheckedDate: "26 Dec 2026",
    imageAlt: "Florida: Clear Bottom Bioluminescent Kayak Tour — tour photo",
  }),
  currentTour({
    id: "t1470567",
    name: "Florida: LED Night Kayak Tour with Comb Jellies",
    region: "Florida",
    locationSlug: "florida/cocoa-beach",
    launchPoint: "Kiwanis Island Park, Merritt Island",
    providerProductId: "t1470567",
    duration: "1.5 hours",
    startingPrice: 100.03,
    priceFormatted: "from $100.03",
    verdict:
      "A clear-kayak night tour built around the seasons — comb jellies in winter, dinoflagellates in summer",
    rating: null,
    reviewCount: null,
    tourType: "clear kayak",
    image: "/images/tours/t1470567.png",
    imageAlt: "Florida: LED Night Kayak Tour with Comb Jellies — tour photo",
  }),

  // ── Florida: Titusville ────────────────────────────────────────────────
  currentTour({
    id: "t1171174",
    name: "Titusville: Bioluminescent Clear Kayak Tour",
    region: "Florida",
    locationSlug: "florida/titusville",
    launchPoint: "Haulover Canal, Merritt Island National Wildlife Refuge",
    providerProductId: "t1171174",
    duration: "1.5 hours",
    startingPrice: 119,
    priceFormatted: "from $119",
    verdict: "Clear kayak from Haulover Canal, inside the refuge — the darkest launch on the Space Coast",
    rating: null,
    reviewCount: null,
    tourType: "clear kayak",
    image: "/images/tours/t1171174.jpg",
    viatorProductCode: "d25319-86301P1",
    viatorSlugPath: "/tours/Cocoa-Beach/Bioluminescence-Kayaking-tour/d25319-86301P1",
    viatorPrice: 60,
    viatorCheckedDate: "26 Dec 2026",
    imageAlt: "Titusville: Bioluminescent Clear Kayak Tour — tour photo",
  }),

  // ── Florida: Near Orlando ──────────────────────────────────────────────
  currentTour({
    id: "t469544",
    name: "Orlando: Magic After Dark Bioluminescence Kayak Tour",
    region: "Florida",
    locationSlug: "florida/bioluminescent-kayaking-near-orlando",
    launchPoint: "Kayak Beach, off Highway 528",
    providerProductId: "t469544",
    duration: "1.5 hours",
    startingPrice: 85,
    priceFormatted: "from $85",
    verdict: "The Orlando-marketed pick, launching off Highway 528 toward Cape Canaveral",
    rating: 4.9,
    reviewCount: 46,
    tourType: "regular kayak",
    image: "/images/cocoa_beach.webp",
    viatorProductCode: "d663-329335P6",
    viatorSlugPath: "/tours/Orlando/Bioluminescence-Kayak-Adventure-Near-Orlando/d663-329335P6",
    viatorPrice: 85,
    viatorRating: 4.9,
    viatorReviews: 46,
    viatorCheckedDate: "26 Dec 2026",
    imageAlt: "Orlando: Magic After Dark Bioluminescence Kayak Tour — tour photo",
  }),

  // ── Puerto Rico: Mosquito Bay, Vieques ─────────────────────────────────
  currentTour({
    id: "t1202092",
    name: "Vieques Island: Clear Kayaking Biobay Tour",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/mosquito-bay-vieques",
    launchPoint: "Esperanza, Vieques",
    providerProductId: "t1202092",
    duration: "1.5 hours",
    startingPrice: 63,
    priceFormatted: "from $63",
    verdict: "Clear kayaking from Esperanza, on the bay's south-shore village",
    rating: 4.7,
    reviewCount: 12,
    tourType: "clear kayak",
    image: "/images/tours/t1202092.png",
    imageAlt: "Vieques Island: Clear Kayaking Biobay Tour — tour photo",
  }),
  currentTour({
    id: "t1083143",
    name: "Transparent Canoe in the Bioluminescent Bay in Vieques",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/mosquito-bay-vieques",
    launchPoint: "Mosquito Bay, Vieques",
    providerProductId: "t1083143",
    duration: "1 hour",
    startingPrice: 57,
    priceFormatted: "from $57",
    verdict: "A transparent canoe instead of a kayak — a slower, stable way to see the glow",
    rating: 4.3,
    reviewCount: 32,
    tourType: "clear canoe",
    image: "/images/tours/t1083143.jpeg",
    imageAlt: "Transparent Canoe in the Bioluminescent Bay in Vieques — tour photo",
  }),
  currentTour({
    id: "t1314316",
    name: "Vieques: Bioluminescent Bay Night Clear Kayak Tour",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/mosquito-bay-vieques",
    launchPoint: "Mosquito Bay, Vieques",
    providerProductId: "t1314316",
    duration: "1.5 hours",
    startingPrice: 69.35,
    priceFormatted: "from $69.35",
    verdict: "A 1.5-hour clear-kayak night tour with a solid run of reviews behind it",
    rating: 4.1,
    reviewCount: 69,
    tourType: "clear kayak",
    image: "/images/tours/t1314316.jpg",
    imageAlt: "Vieques: Bioluminescent Bay Night Clear Kayak Tour — tour photo",
  }),
  currentTour({
    id: "t417387",
    name: "Vieques: Bioluminescent Bay Boat Tour",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/mosquito-bay-vieques",
    launchPoint: "Mosquito Bay, Vieques",
    providerProductId: "t417387",
    duration: "40 minutes",
    startingPrice: 105,
    priceFormatted: "from $105",
    verdict: "The no-paddle option: an electric catamaran trip across the bay",
    rating: 4.5,
    reviewCount: 54,
    tourType: "boat",
    image: "/images/tours/t417387.jpeg",
    imageAlt: "Vieques: Bioluminescent Bay Boat Tour — tour photo",
  }),
  currentTour({
    id: "t1363631",
    name: "Vieques: Bioluminescent Bay Clear Kayak Tour",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/mosquito-bay-vieques",
    launchPoint: "Mosquito Bay, Vieques",
    providerProductId: "t1363631",
    duration: "1.5 hours",
    startingPrice: 80,
    priceFormatted: "from $80",
    verdict: "A newer clear-kayak listing — book it for the format, not a long track record",
    rating: 5.0,
    reviewCount: 1,
    tourType: "clear kayak",
    image: "/images/tours/t1363631.png",
    imageAlt: "Vieques: Bioluminescent Bay Clear Kayak Tour — tour photo",
  }),
  currentTour({
    id: "t1282407",
    name: "Vieques Bio Bay Kayak Experience — From Mainland Puerto Rico",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/mosquito-bay-vieques",
    launchPoint: "Departs Fajardo (mainland)",
    providerProductId: "t1282407",
    duration: "7 hours",
    startingPrice: 295,
    priceFormatted: "from $295",
    verdict: "Mosquito Bay from the mainland: departs Fajardo with the crossing handled",
    rating: 5.0,
    reviewCount: 1,
    tourType: "clear kayak + boat transfer",
    image: "/images/tours/t1282407.png",
    imageAlt: "Vieques Bio Bay Kayak Experience — From Mainland Puerto Rico — tour photo",
  }),

  // ── Puerto Rico: Laguna Grande, Fajardo ────────────────────────────────
  currentTour({
    id: "t22181",
    name: "Fajardo: Bioluminescent Lagoon Kayak or Full Moon Kayak Tour",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/laguna-grande-fajardo",
    launchPoint: "Laguna Grande, Fajardo",
    providerProductId: "t22181",
    duration: "3 hours",
    startingPrice: 85,
    priceFormatted: "from $85",
    verdict: "The long-standing Fajardo listing — the longest of the three on the water",
    rating: 4.6,
    reviewCount: 275,
    tourType: "regular kayak",
    image: "/images/tours/t22181.jpeg",
    imageAlt: "Fajardo: Bioluminescent Lagoon Kayak or Full Moon Kayak Tour — tour photo",
  }),
  currentTour({
    id: "t1057360",
    name: "Fajardo: Bioluminescent Bay Kayak Tour in Puerto Rico",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/laguna-grande-fajardo",
    launchPoint: "Laguna Grande, Fajardo",
    providerProductId: "t1057360",
    duration: "2 hours",
    startingPrice: 75.82,
    priceFormatted: "from $75.82",
    verdict: "A Laguna Grande kayak tour through the mangrove channel",
    rating: 4.0,
    reviewCount: 57,
    tourType: "regular kayak",
    image: "/images/puerto_rico.webp",
    imageAlt: "Fajardo: Bioluminescent Bay Kayak Tour in Puerto Rico — tour photo",
  }),

  // ── Puerto Rico: La Parguera ───────────────────────────────────────────
  currentTour({
    id: "t437542",
    name: "La Parguera: Sunset and Biobay or Late Night Biobay Cruise",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/la-parguera",
    launchPoint: "La Parguera waterfront, Lajas",
    providerProductId: "t437542",
    duration: "2 hours",
    startingPrice: 65,
    priceFormatted: "from $65",
    verdict: "The most-reviewed La Parguera trip — a sunset or late-night cruise with a swim stop",
    rating: 4.8,
    reviewCount: 581,
    tourType: "boat + swim",
    image: "/images/tours/t437542.jpeg",
    imageAlt: "La Parguera: Sunset and Biobay or Late Night Biobay Cruise — tour photo",
  }),
  currentTour({
    id: "t885721",
    name: "La Parguera: Bioluminescent Bay Boat Tour",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/la-parguera",
    launchPoint: "La Parguera waterfront, Lajas",
    providerProductId: "t885721",
    duration: "1 hour",
    startingPrice: 75,
    priceFormatted: "from $75",
    verdict: "The classic 1-hour boat tour with swimming in the glowing water",
    rating: 4.6,
    reviewCount: 296,
    tourType: "boat + swim",
    image: "/images/tours/t885721.jpeg",
    imageAlt: "La Parguera: Bioluminescent Bay Boat Tour — tour photo",
  }),
  currentTour({
    id: "t714293",
    name: "La Parguera: Bioluminescent Bay Water Bike Tour",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/la-parguera",
    launchPoint: "La Parguera waterfront, Lajas",
    providerProductId: "t714293",
    duration: "1.5 hours",
    startingPrice: 79,
    priceFormatted: "from $79",
    verdict: "Water bikes instead of a boat — you pedal above the glow, and there's no swimming on this one",
    rating: 4.8,
    reviewCount: 106,
    tourType: "water bike",
    image: "/images/tours/t714293.jpeg",
    viatorProductCode: "d36-161836P4",
    viatorSlugPath: "/tours/Puerto-Rico/La-Parguera-Bioluminescent-Chiliboats-Guided-Experiences/d36-161836P4",
    viatorPrice: 79,
    viatorRating: 4.8,
    viatorReviews: 106,
    viatorCheckedDate: "27 Dec 2026",
    imageAlt: "La Parguera: Bioluminescent Bay Water Bike Tour — tour photo",
  }),
  currentTour({
    id: "t1370783",
    name: "La Parguera: Bioluminescent Bay Boat Tour — Small Group",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/la-parguera",
    launchPoint: "La Parguera waterfront, Lajas",
    providerProductId: "t1370783",
    duration: "1 hour",
    startingPrice: 79,
    priceFormatted: "from $79",
    verdict: "A small-group catamaran if you want the bay without the swim stop",
    rating: null,
    reviewCount: null,
    tourType: "boat",
    image: "/images/la_parguera.webp",
    viatorProductCode: "d36-161836P15",
    viatorSlugPath: "/tours/Puerto-Rico/La-Parguera-Bioluminescent-Bay-Boat-Tour/d36-161836P15",
    viatorPrice: 79,
    viatorCheckedDate: "26 Dec 2026",
    imageAlt: "La Parguera: Bioluminescent Bay Boat Tour — Small Group — tour photo",
  }),
  currentTour({
    id: "t1427696",
    name: "Puerto Rico Bioluminescent Bay Boat Tour with Swim",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/la-parguera",
    launchPoint: "La Parguera waterfront, Lajas",
    providerProductId: "t1427696",
    duration: "2 hours",
    startingPrice: 100,
    priceFormatted: "from $100",
    verdict: "A 2-hour boat tour with swimming — a newer listing with few reviews so far",
    rating: 5.0,
    reviewCount: 1,
    tourType: "boat + swim",
    image: "/images/tours/t1427696.png",
    imageAlt: "Puerto Rico Bioluminescent Bay Boat Tour with Swim — tour photo",
  }),

  // ── Puerto Rico: Bio bay tours from San Juan ───────────────────────────
  currentTour({
    id: "t400689",
    name: "From San Juan: Bioluminescent Bay Kayak Adventure at Night",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/bio-bay-tours-from-san-juan",
    launchPoint: "San Juan (transport included)",
    providerProductId: "t400689",
    duration: "5 hours",
    startingPrice: 110,
    priceFormatted: "from $110",
    verdict: "The San Juan departure with the deepest review base — Laguna Grande and back in one evening",
    rating: 4.1,
    reviewCount: 615,
    tourType: "regular kayak",
    image: "/images/tours/t400689.jpeg",
    imageAlt: "From San Juan: Bioluminescent Bay Kayak Adventure at Night — tour photo",
  }),
  currentTour({
    id: "t230407",
    name: "San Juan: Bioluminescent Laguna Grande Bay Night Kayaking",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/bio-bay-tours-from-san-juan",
    launchPoint: "San Juan",
    providerProductId: "t230407",
    duration: "5 hours",
    startingPrice: 125,
    priceFormatted: "from $125",
    verdict: "A 5-hour San Juan departure for Laguna Grande with transport included",
    rating: 4.4,
    reviewCount: 96,
    tourType: "regular kayak",
    image: "/images/tours/t230407.jpeg",
    imageAlt: "San Juan: Bioluminescent Laguna Grande Bay Night Kayaking — tour photo",
  }),
  currentTour({
    id: "t400232",
    name: "From San Juan: El Yunque Rainforest & Bio Bay Kayak Combo",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/bio-bay-tours-from-san-juan",
    launchPoint: "San Juan (transport included)",
    providerProductId: "t400232",
    duration: "12 hours",
    startingPrice: 165,
    priceFormatted: "from $165",
    verdict: "The full-day combo: El Yunque rainforest by day, bio bay kayak by night",
    rating: 4.6,
    reviewCount: 167,
    tourType: "regular kayak (combo)",
    image: "/images/tours/t400232.png",
    imageAlt: "From San Juan: El Yunque Rainforest & Bio Bay Kayak Combo — tour photo",
  }),
  currentTour({
    id: "t279767",
    name: "San Juan: El Yunque and Bio Bay Full-Day Tour with Transport",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/bio-bay-tours-from-san-juan",
    launchPoint: "San Juan (transport included)",
    providerProductId: "t279767",
    duration: "12 hours",
    startingPrice: 183.98,
    priceFormatted: "from $183.98",
    verdict: "El Yunque plus bio bay with the transport handled for you",
    rating: 4.7,
    reviewCount: 248,
    tourType: "regular kayak (combo)",
    image: "/images/tours/t279767.jpeg",
    imageAlt: "San Juan: El Yunque and Bio Bay Full-Day Tour with Transport — tour photo",
  }),
  currentTour({
    id: "t406943",
    name: "From San Juan: La Parguera Glowing Bio Bay Boat Tour",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/bio-bay-tours-from-san-juan",
    launchPoint: "San Juan (transport included)",
    providerProductId: "t406943",
    duration: "9 hours",
    startingPrice: 199,
    priceFormatted: "from $199",
    verdict: "La Parguera from San Juan without the drive — boat trip and swim included",
    rating: null,
    reviewCount: null,
    tourType: "boat + swim",
    image: "/images/tours/t406943.png",
    imageAlt: "From San Juan: La Parguera Glowing Bio Bay Boat Tour — tour photo",
  }),
  currentTour({
    id: "t1508483",
    name: "San Juan to La Parguera Bio Bay Boat Ride and Swimming",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/bio-bay-tours-from-san-juan",
    launchPoint: "San Juan (transport included)",
    providerProductId: "t1508483",
    duration: "",
    startingPrice: 65,
    priceFormatted: "from $65",
    verdict: "The lowest-priced San Juan departure we found for La Parguera",
    rating: 4.5,
    reviewCount: 8,
    tourType: "boat + swim",
    image: "/images/tours/t1508483.jpeg",
    imageAlt: "San Juan to La Parguera Bio Bay Boat Ride and Swimming — tour photo",
  }),

  // ── Washington ─────────────────────────────────────────────────────────
  currentTour({
    id: "t781875",
    name: "Bioluminescence Night Paddle",
    region: "Washington",
    locationSlug: "washington/san-juan-island",
    launchPoint: "Jackson's Beach, Friday Harbor",
    providerProductId: "t781875",
    duration: "3 hours",
    startingPrice: 179,
    priceFormatted: "from $179",
    verdict: "Friday Harbor's night paddle in Griffin Bay — a short summer season, June to mid-September",
    rating: 4.3,
    reviewCount: 9,
    tourType: "regular kayak",
    image: "/images/tours/t781875.jpeg",
    imageAlt: "Bioluminescence Night Paddle — tour photo",
  }),
  currentTour({
    id: "t1520890",
    name: "Friday Harbor: Sunset Bioluminescence Kayak Tour",
    region: "Washington",
    locationSlug: "washington/san-juan-island",
    launchPoint: "Friday Harbor",
    providerProductId: "t1520890",
    duration: "4 hours",
    startingPrice: 226,
    priceFormatted: "from $226",
    verdict: "The beginner format: a beach lesson first, then the sunset paddle, with transport from the ferry terminal",
    rating: null,
    reviewCount: null,
    tourType: "regular kayak",
    image: "/images/tours/t1520890.jpg",
    viatorProductCode: "d30630-169809P2",
    viatorSlugPath: "/tours/San-Juan-Islands/Bioluminescence-and-Sunset-Kayak-Tour-in-the-San-Juan-Islands/d30630-169809P2",
    viatorPrice: 175,
    viatorCheckedDate: "26 Dec 2026",
    imageAlt: "Friday Harbor: Sunset Bioluminescence Kayak Tour — tour photo",
  }),
  currentTour({
    id: "t969515",
    name: "Eastsound: Orcas Island Bioluminescent Kayak Tour",
    region: "Washington",
    locationSlug: "washington/orcas-island",
    launchPoint: "Rosario Resort, Eastsound",
    providerProductId: "t969515",
    duration: "2 hours",
    startingPrice: 119,
    priceFormatted: "from $119",
    verdict: "Orcas Island's glow paddle, departing Eastsound in the summer season",
    rating: 4.4,
    reviewCount: 20,
    tourType: "regular kayak",
    image: "/images/tours/t969515.jpg",
    imageAlt: "Eastsound: Orcas Island Bioluminescent Kayak Tour — tour photo",
  }),
  // ── Viator-only rows (added 2026-12-15, pid links only) ────────────────
  viatorTour({
    id: "v9266P3",
    name: "Bio Bay Kayak Tour in Fajardo — Kayaking Puerto Rico",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/laguna-grande-fajardo",
    launchPoint: "Kayak Village, Las Croabas, Fajardo",
    providerProductId: "9266P3",
    duration: "2 hours",
    startingPrice: 89,
    priceFormatted: "from $89",
    verdict: "Laguna Grande's deepest review base — tandem kayaks through the mangrove channel",
    rating: 4.8,
    reviewCount: 2232,
    tourType: "regular kayak",
    image: "/images/puerto_rico.webp",
    imageAlt: "Laguna Grande, Fajardo, Puerto Rico shoreline at dusk",
    viatorProductCode: "d23854-9266P3",
    viatorSlugPath: "/tours/Fajardo/Bio-Bay-Kayak-Tour/d23854-9266P3",
    viatorPrice: 89, viatorRating: 4.8, viatorReviews: 2232, viatorCheckedDate: "27 Dec 2026",
  }),
  viatorTour({
    id: "v203015P1",
    name: "Puerto Rico Bio Bay Kayak Adventure — Yokahu Kayak Trips",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/laguna-grande-fajardo",
    launchPoint: "Las Croabas, Fajardo (green tent)",
    providerProductId: "203015P1",
    duration: "2 hours",
    startingPrice: 67,
    priceFormatted: "from $67",
    verdict: "The budget Laguna Grande paddle, with water and light snacks included",
    rating: 4.6,
    reviewCount: 1845,
    tourType: "regular kayak",
    image: "/images/bio_bay.webp",
    imageAlt: "Bioluminescent bay water glowing at night in Puerto Rico",
    viatorProductCode: "d23854-203015P1",
    viatorSlugPath: "/tours/Fajardo/Bio-Bay-Kayak-Tour/d23854-203015P1",
    viatorPrice: 67, viatorRating: 4.6, viatorReviews: 1845, viatorCheckedDate: "27 Dec 2026",
  }),
  viatorTour({
    id: "v24791P4",
    name: "Laguna Grande Bio Bay Group Kayaking — Pure Adventure",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/laguna-grande-fajardo",
    launchPoint: "Kayak Village, Fajardo",
    providerProductId: "24791P4",
    duration: "2 hours",
    startingPrice: 75.82,
    priceFormatted: "from $75.82",
    verdict: "Marine-biologist-led Laguna Grande group paddle from Kayak Village",
    rating: 4.6,
    reviewCount: 1652,
    tourType: "regular kayak",
    image: "/images/puerto_rico.webp",
    imageAlt: "Laguna Grande, Fajardo, Puerto Rico shoreline at dusk",
    viatorProductCode: "d23854-24791P4",
    viatorSlugPath: "/tours/Fajardo/Bio-Bay-Kayak-Tour-in-Fajardo/d23854-24791P4",
    viatorPrice: 75.82, viatorRating: 4.6, viatorReviews: 1652, viatorCheckedDate: "26 Dec 2026",
  }),
  viatorTour({
    id: "v65756P5",
    name: "Bioluminescence Kayak Tour — A Day Away Kayak Tours",
    region: "Florida",
    locationSlug: "florida/cocoa-beach",
    launchPoint: "Kiwanis Island Park, Merritt Island",
    providerProductId: "65756P5",
    duration: "2 hours",
    startingPrice: 75,
    priceFormatted: "from $75",
    verdict: "Cocoa Beach's most-reviewed bioluminescence paddle, launching at Kiwanis Island Park",
    rating: 4.8,
    reviewCount: 936,
    tourType: "regular kayak",
    image: "/images/cocoa_beach.webp",
    imageAlt: "Cocoa Beach, Florida lagoon shoreline",
    viatorProductCode: "d25319-65756P5",
    viatorSlugPath: "/tours/Cocoa-Beach/Dinoflagellate-Bioluminescence-Kayak-Tour/d25319-65756P5",
    viatorPrice: 75, viatorRating: 4.8, viatorReviews: 936, viatorCheckedDate: "27 Dec 2026",
  }),
  viatorTour({
    id: "v115023P4",
    name: "Bio Bay Night Kayaking with Transport from San Juan",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/bio-bay-tours-from-san-juan",
    launchPoint: "San Juan (transport included)",
    providerProductId: "115023P4",
    duration: "5 hours",
    startingPrice: 137.5,
    priceFormatted: "from $137.50",
    verdict: "Laguna Grande from San Juan with round-trip transport handled,",
    rating: 4.3,
    reviewCount: 140,
    tourType: "regular kayak",
    image: "/images/bio_bay.webp",
    imageAlt: "Bioluminescent bay water glowing at night in Puerto Rico",
    viatorProductCode: "d903-115023P4",
    viatorSlugPath: "/tours/San-Juan/Bio-Bay-Night-Kayaking-6-00pm-with-Transportation-from-San-Juan-area/d903-115023P4",
    viatorPrice: 137.5, viatorRating: 4.3, viatorReviews: 140, viatorCheckedDate: "27 Dec 2026",
  }),
  viatorTour({
    id: "v5535976P5",
    name: "La Parguera Bio Bay Boat Tour with Swim",
    region: "Puerto Rico",
    locationSlug: "puerto-rico/la-parguera",
    launchPoint: "La Parguera waterfront, Lajas",
    providerProductId: "5535976P5",
    duration: "2 hours",
    startingPrice: 80,
    priceFormatted: "from $80",
    verdict: "La Parguera boat trip with a swim stop — the bay where swimming is generally permitted",
    rating: 4.7,
    reviewCount: 64,
    tourType: "boat + swim",
    image: "/images/la_parguera.webp",
    imageAlt: "La Parguera, Puerto Rico waterfront",
    viatorProductCode: "d36-5535976P5",
    viatorSlugPath: "/tours/Puerto-Rico/Bioluminescent-Bay-Night-Boat-Tour-in-La-Parguera-with-Captain/d36-5535976P5",
    viatorPrice: 80, viatorRating: 4.7, viatorReviews: 64, viatorCheckedDate: "27 Dec 2026",
  }),
  // ── Viator rows added 2026-12-15 (Florida/Puerto Rico expansion) ──────
  viatorTour({
    id: "v86301P7", name: "Sunset Kayaking — Wildlife Refuge, Titusville",
    region: "Florida", locationSlug: "florida/titusville",
    launchPoint: "Haulover Canal Kayak Launch, Mims", providerProductId: "86301P7",
    duration: "1.5 hours", startingPrice: 50, priceFormatted: "from $50",
    verdict: "Sunset paddle into the refuge that ends in the glow — the cheapest Florida departure we track",
    rating: null, reviewCount: null, tourType: "regular kayak",
    image: "/images/titusville_img.webp", imageAlt: "Haulover Canal, Merritt Island National Wildlife Refuge, Florida",
    viatorProductCode: "d25319-86301P7",
    viatorSlugPath: "/tours/Cocoa-Beach/Florida-Sunset-kayaking-tour/d25319-86301P7",
    viatorPrice: 50, viatorCheckedDate: "26 Dec 2026",
  }),
  viatorTour({
    id: "v123164P2", name: "Bioluminescent Clear Kayak Tours in Titusville",
    region: "Florida", locationSlug: "florida/titusville",
    launchPoint: "Haulover Canal Kayak Launch, Mims", providerProductId: "123164P2",
    duration: "1.5 hours", startingPrice: 119, priceFormatted: "from $119",
    verdict: "Small-group clear kayaks in the refuge — unobstructed view of the glow under the hull",
    rating: null, reviewCount: null, tourType: "clear kayak",
    image: "/images/titusville_img.webp", imageAlt: "Haulover Canal, Merritt Island National Wildlife Refuge, Florida",
    viatorProductCode: "d25319-123164P2",
    viatorSlugPath: "/tours/Cocoa-Beach/Bioluminescent-Clear-Kayak-Tours-in-Titusville/d25319-123164P2",
    viatorPrice: 119, viatorCheckedDate: "26 Dec 2026",
  }),
  viatorTour({
    id: "v105290P8", name: "Sunset and Bioluminescence Paddle — Near Orlando",
    region: "Florida", locationSlug: "florida/bioluminescent-kayaking-near-orlando",
    launchPoint: "Kiwanis Island Park, Merritt Island", providerProductId: "105290P8",
    duration: "2 hours", startingPrice: 75, priceFormatted: "from $75",
    verdict: "Clear kayak or paddleboard at sunset, then the glow after dark — an easy Orlando evening trip",
    rating: null, reviewCount: null, tourType: "clear kayak",
    image: "/images/cocoa_beach.webp", imageAlt: "Cocoa Beach, Florida lagoon shoreline",
    viatorProductCode: "d25319-105290P8",
    viatorSlugPath: "/tours/Cocoa-Beach/Sunset-and-BioLuminescence-Paddle-Tour/d25319-105290P8",
    viatorPrice: 75, viatorCheckedDate: "26 Dec 2026",
  }),
  viatorTour({
    id: "v176157P1", name: "Clear-Bottom Kayak Bioluminescent Tour — Cocoa Kayaking",
    region: "Florida", locationSlug: "florida/cocoa-beach",
    launchPoint: "Kiwanis Island Park, Merritt Island", providerProductId: "176157P1",
    duration: "1.5 hours", startingPrice: 141, priceFormatted: "from $141",
    verdict: "Clear-bottom kayaks through the Thousand Islands — comb jellies and plankton under the hull",
    rating: 4.9, reviewCount: 129, tourType: "clear kayak",
    image: "/images/cocoa_beach.webp", imageAlt: "Cocoa Beach, Florida lagoon shoreline",
    viatorProductCode: "d25319-176157P1",
    viatorSlugPath: "/tours/Cocoa-Beach/Bioluminescent-Kayak-Tours/d25319-176157P1",
    viatorPrice: 141, viatorRating: 4.9, viatorReviews: 129, viatorCheckedDate: "26 Dec 2026",
  }),
  viatorTour({
    id: "v68072P3", name: "Bioluminescent Kayak Tour — Fin Expeditions, Cocoa Beach",
    region: "Florida", locationSlug: "florida/cocoa-beach",
    launchPoint: "Cocoa Beach Country Club, Cocoa Beach", providerProductId: "68072P3",
    duration: "1.5 hours", startingPrice: 89.82, priceFormatted: "from $89.82",
    verdict: "Banana River Lagoon night paddle with a top-rated Cocoa Beach operator",
    rating: 4.9, reviewCount: 201, tourType: "regular kayak",
    image: "/images/cocoa_beach.webp", imageAlt: "Cocoa Beach, Florida lagoon shoreline",
    viatorProductCode: "d25319-68072P3",
    viatorSlugPath: "/tours/Cocoa-Beach/Bioluminescent-Kayak-Tour-Fin-Expeditions-is-Cocoa-Beaches-Top-Rated-Kayak-Tour/d25319-68072P3",
    viatorPrice: 89.82, viatorRating: 4.9, viatorReviews: 201, viatorCheckedDate: "26 Dec 2026",
  }),
  viatorTour({
    id: "v114689P1", name: "Bio Bay Night Kayaking, Laguna Grande — 6pm",
    region: "Puerto Rico", locationSlug: "puerto-rico/laguna-grande-fajardo",
    launchPoint: "Kayak Village, Las Croabas, Fajardo", providerProductId: "114689P1",
    duration: "1.5 hours", startingPrice: 79, priceFormatted: "from $79",
    verdict: "Sunset departure through the mangroves into Laguna Grande's glow",
    rating: null, reviewCount: null, tourType: "regular kayak",
    image: "/images/puerto_rico.webp", imageAlt: "Laguna Grande, Fajardo, Puerto Rico shoreline at dusk",
    viatorProductCode: "d23854-114689P1",
    viatorSlugPath: "/tours/Fajardo/Bio-Bay-Night-Kayaking/d23854-114689P1",
    viatorPrice: 79, viatorCheckedDate: "27 Dec 2026",
  }),
  viatorTour({
    id: "v180426P1", name: "Bioluminescent Bay Night Kayaking Adventure — Fajardo",
    region: "Puerto Rico", locationSlug: "puerto-rico/laguna-grande-fajardo",
    launchPoint: "Kayak Village, Fajardo", providerProductId: "180426P1",
    duration: "2 hours", startingPrice: 89, priceFormatted: "from $89",
    verdict: "Tandem kayaks through the mangrove channel; guides tarp moonlight to sharpen the glow",
    rating: null, reviewCount: null, tourType: "regular kayak",
    image: "/images/bio_bay.webp", imageAlt: "Bioluminescent bay water glowing at night in Puerto Rico",
    viatorProductCode: "d23854-180426P1",
    viatorSlugPath: "/tours/Fajardo/Glowing-Bay-Adventure/d23854-180426P1",
    viatorPrice: 89, viatorCheckedDate: "26 Dec 2026",
  }),
  viatorTour({
    id: "v393101P24", name: "Fajardo Bioluminescent Bay Kayak Tour",
    region: "Puerto Rico", locationSlug: "puerto-rico/laguna-grande-fajardo",
    launchPoint: "Las Croabas, Fajardo", providerProductId: "393101P24",
    duration: "2 hours", startingPrice: 119, priceFormatted: "from $119",
    verdict: "Laguna Grande kayak tour with equipment and admission covered",
    rating: null, reviewCount: null, tourType: "regular kayak",
    image: "/images/puerto_rico.webp", imageAlt: "Laguna Grande, Fajardo, Puerto Rico shoreline at dusk",
    viatorProductCode: "d36-393101P24",
    viatorSlugPath: "/tours/Puerto-Rico/Bio-Bay-Kayak-Tour-in-Fajardo-Puerto-Rico/d36-393101P24",
    viatorPrice: 119, viatorCheckedDate: "26 Dec 2026",
  }),
  viatorTour({
    id: "v195978P2", name: "La Parguera Bio Bay Boat Ride and Swimming — San Juan Transport",
    region: "Puerto Rico", locationSlug: "puerto-rico/la-parguera",
    launchPoint: "La Parguera dock (San Juan pickup available)", providerProductId: "195978P2",
    duration: "1 hour", startingPrice: 54.99, priceFormatted: "from $54.99",
    verdict: "Boat to the bay plus a 20-minute swim in the sparkles — no paddling needed",
    rating: null, reviewCount: null, tourType: "boat + swim",
    image: "/images/la_parguera.webp", imageAlt: "La Parguera, Puerto Rico waterfront",
    viatorProductCode: "d903-195978P2",
    viatorSlugPath: "/tours/San-Juan/Bioluminescent-Bay-Excursion/d903-195978P2",
    viatorPrice: 54.99, viatorCheckedDate: "26 Dec 2026",
  }),
  viatorTour({
    id: "v9406P29", name: "La Parguera Glowing Bay Boat Tour from San Juan",
    region: "Puerto Rico", locationSlug: "puerto-rico/bio-bay-tours-from-san-juan",
    launchPoint: "San Juan hotel pickup (transport included)", providerProductId: "9406P29",
    duration: "8 hours", startingPrice: null, priceFormatted: "See price",
    verdict: "Full San Juan day trip: appetizers, sunset swim, then La Parguera's glowing bay by boat",
    rating: null, reviewCount: null, tourType: "boat + swim",
    image: "/images/la_parguera.webp", imageAlt: "La Parguera, Puerto Rico waterfront",
    viatorProductCode: "d903-9406P29",
    viatorSlugPath: "/tours/San-Juan/Viator-VIP-La-Parguera-Bioluminescent-Bay/d903-9406P29",
    viatorPrice: null, viatorCheckedDate: "15 Dec 2026",
  }),
  viatorTour({
    id: "v7069P3", name: "La Parguera Bio Bay Swim and Rum Tasting from San Juan",
    region: "Puerto Rico", locationSlug: "puerto-rico/bio-bay-tours-from-san-juan",
    launchPoint: "San Juan pickup (transport included)", providerProductId: "7069P3",
    duration: "9 hours", startingPrice: 250, priceFormatted: "from $250",
    verdict: "Rum tasting and dinner en route, ending with a swim in La Parguera's glowing water",
    rating: null, reviewCount: null, tourType: "boat + swim",
    image: "/images/la_parguera.webp", imageAlt: "La Parguera, Puerto Rico waterfront",
    viatorProductCode: "d903-7069P3",
    viatorSlugPath: "/tours/San-Juan/La-Parguera-Bio-Bay-Boat-Tour-from-San-Juan/d903-7069P3",
    viatorPrice: 250, viatorCheckedDate: "27 Dec 2026",
  }),

];

/**
 * Held rows — never rendered. "legacy-recheck": verified from older
 * GetYourGuide crawls but absent from current category pages; re-check
 * bookability and price before promoting. "hold": activity ID unverified
 * or pricing is per-group, not per-person.
 */
export const HELD_TOURS: Tour[] = [
  // Delisted by GetYourGuide — activity URL redirects to the Vieques destination listing (confirmed 2026-12-27).
  heldTour(
    {
      id: "t999419",
      name: "Vieques: Bioluminescent Bay Kayak Night Tour with Guide",
      region: "Puerto Rico",
      locationSlug: "puerto-rico/mosquito-bay-vieques",
      launchPoint: "Mosquito Bay, Vieques",
      providerProductId: "t999419",
      duration: "1 hour",
      startingPrice: 55,
      priceFormatted: "from $55",
      verdict: "The budget way into Mosquito Bay — a 1-hour guided clear-kayak tour",
      rating: 4.4,
      reviewCount: 53,
      tourType: "clear kayak",
      image: "/images/tours/t999419.jpg",
      imageAlt: "Vieques: Bioluminescent Bay Kayak Night Tour with Guide — tour photo",
    },
    "hold"
  ),
  // Delisted by GetYourGuide — activity URL redirects to the Titusville destination listing (confirmed 2026-12-27).
  heldTour(
    {
      id: "t478208",
      name: "Orlando: Bioluminescence Clear Kayaking or Paddleboarding",
      region: "Florida",
      locationSlug: "florida/bioluminescent-kayaking-near-orlando",
      launchPoint: "Space Coast lagoon launch sites",
      providerProductId: "t478208",
      duration: "",
      startingPrice: 75,
      priceFormatted: "from $75",
      verdict: "Clear kayak or paddleboard across lagoon launch sites on the Space Coast",
      rating: 4.3,
      reviewCount: 79,
      tourType: "clear kayak",
      image: "/images/tours/t478208.jpeg",
      imageAlt: "Orlando: Bioluminescence Clear Kayaking or Paddleboarding — tour photo",
    },
    "hold"
  ),
  // Viator listing live but OutOfStock with no bookable price (confirmed 2026-12-27) — re-check before rendering again.
  heldTour(
    {
      id: "v26315P9", name: "Bioluminescence Night Kayaking — Merritt Island Wildlife Refuge",
      region: "Florida", locationSlug: "florida/cocoa-beach",
      launchPoint: "Haulover Canal Kayak Launch, Mims", providerProductId: "26315P9",
      duration: "1.5 hours", startingPrice: 75, priceFormatted: "from $75",
      verdict: "Small-group night paddle through protected refuge wetlands, away from light pollution",
      rating: null, reviewCount: null, tourType: "regular kayak",
      image: "/images/cocoa_beach.webp", imageAlt: "Cocoa Beach, Florida lagoon shoreline",
      viatorProductCode: "d25319-26315P9",
      viatorSlugPath: "/tours/Cocoa-Beach/Bioluminescence-Comb-Jelly-Kayaking-Tour/d25319-26315P9",
      viatorPrice: 75, viatorCheckedDate: "15 Dec 2026",
    },
    "legacy-recheck"
  ),
  // Delisted by GetYourGuide — activity page returns HTTP 410 (verified 2026-11-13).
  heldTour(
    {
      id: "t340951",
      name: "From San Juan: Bio Bay Magic & Rum Tasting Tour",
      region: "Puerto Rico",
      locationSlug: "puerto-rico/bio-bay-tours-from-san-juan",
      launchPoint: "San Juan (transport included)",
      providerProductId: "t340951",
      duration: "10 hours",
      startingPrice: 250,
      priceFormatted: "from $250",
      verdict: "The big day out: rum tasting, dinner and a sand bar before the glowing swim at La Parguera",
      rating: 4.8,
      reviewCount: 212,
      tourType: "boat + swim (combo)",
      image: PUERTO_RICO_IMG,
      imageAlt: PUERTO_RICO_IMG_ALT,
    },
    "hold"
  ),
  heldTour(
    {
      id: "t1020304",
      name: "Cocoa Beach: Bioluminescent Paddle Raft Tour",
      region: "Florida",
      locationSlug: "florida/cocoa-beach",
      launchPoint: "",
      providerProductId: "t1020304",
      duration: "1.5 hours",
      startingPrice: null,
      priceFormatted: "Prices vary by date",
      verdict: "",
      rating: 4.3,
      reviewCount: null,
      tourType: "raft",
      image: COCOA_IMG,
      imageAlt: COCOA_IMG_ALT,
    },
    "legacy-recheck"
  ),
  heldTour(
    {
      id: "t1020218",
      name: "Titusville: Bioluminescent Kayaking Tour",
      region: "Florida",
      locationSlug: "florida/titusville",
      launchPoint: "",
      providerProductId: "t1020218",
      duration: "1.5 hours",
      startingPrice: null,
      priceFormatted: "Prices vary by date",
      verdict: "",
      rating: 5.0,
      reviewCount: 2,
      tourType: "regular kayak",
      image: MERRITT_IMG,
      imageAlt: MERRITT_IMG_ALT,
    },
    "legacy-recheck"
  ),
  heldTour(
    {
      id: "t1190875",
      name: "Titusville Bioluminescent Raft Tour",
      region: "Florida",
      locationSlug: "florida/titusville",
      launchPoint: "",
      providerProductId: "t1190875",
      duration: "1.5 hours",
      startingPrice: null,
      priceFormatted: "Prices vary by date",
      verdict: "",
      rating: null,
      reviewCount: null,
      tourType: "raft",
      image: MERRITT_IMG,
      imageAlt: MERRITT_IMG_ALT,
    },
    "legacy-recheck"
  ),
  heldTour(
    {
      id: "t1010611",
      name: "Near Orlando: Clear Kayak Bioluminescence — Wildlife Refuge",
      region: "Florida",
      locationSlug: "florida/bioluminescent-kayaking-near-orlando",
      launchPoint: "",
      providerProductId: "t1010611",
      duration: "",
      startingPrice: null,
      priceFormatted: "Prices vary by date",
      verdict: "",
      rating: null,
      reviewCount: null,
      tourType: "clear kayak",
      image: MERRITT_IMG,
      imageAlt: MERRITT_IMG_ALT,
    },
    "legacy-recheck"
  ),
  heldTour(
    {
      id: "vieques-ferry-day-trip-unverified",
      name: "Vieques Beach & BioBay With Ferry & Beach Transfer",
      region: "Puerto Rico",
      locationSlug: "puerto-rico/mosquito-bay-vieques",
      launchPoint: "Departs Ceiba",
      providerProductId: "",
      duration: "11 hours",
      startingPrice: 199,
      priceFormatted: "from $199",
      verdict: "",
      rating: 3.0,
      reviewCount: 4,
      tourType: "clear-bottom kayak + ferry",
      image: VIEQUES_IMG,
      imageAlt: VIEQUES_IMG_ALT,
    },
    "hold"
  ),
  heldTour(
    {
      id: "t843204",
      name: "Private Snorkeling, Sunset and Bioluminescent Swim Boat Tour",
      region: "Puerto Rico",
      locationSlug: "puerto-rico/la-parguera",
      launchPoint: "Departs Ponce",
      providerProductId: "t843204",
      duration: "",
      startingPrice: 1499,
      priceFormatted: "from $1,499",
      verdict: "",
      rating: null,
      reviewCount: null,
      tourType: "boat + swim (private)",
      image: PUERTO_RICO_IMG,
      imageAlt: PUERTO_RICO_IMG_ALT,
    },
    "hold"
  ),
  heldTour(
    {
      id: "t1062844",
      name: "Bioluminescence Kayak Tour: Port Townsend, WA",
      region: "Washington",
      locationSlug: "unassigned/port-townsend",
      launchPoint: "Fort Flagler, Marrowstone Island",
      providerProductId: "t1062844",
      duration: "2.5 hours",
      startingPrice: null,
      priceFormatted: "Prices vary by date",
      verdict: "",
      rating: 5.0,
      reviewCount: 6,
      tourType: "regular kayak",
      image: WASHINGTON_IMG,
      imageAlt: WASHINGTON_IMG_ALT,
    },
    "hold"
  ),
];

/** Tours for one location page, in database order. */
export function getToursByLocation(locationSlug: string): Tour[] {
  return TOURS.filter((t) => t.locationSlug === locationSlug);
}

/** "from $X" for a location, from its cheapest priced current tour. */
export function getFromPriceFormatted(locationSlug: string): string | undefined {
  const prices = getToursByLocation(locationSlug)
    .map((t) => t.startingPrice)
    .filter((p): p is number => p !== null);
  if (prices.length === 0) return undefined;
  const min = Math.min(...prices);
  const tour = getToursByLocation(locationSlug).find(
    (t) => t.startingPrice === min
  );
  return tour?.priceFormatted;
}

/** Homepage Best Tours picks (feature tours from the database report). */
export const FEATURED_TOUR_IDS = ["t697907", "t140169", "t437542"];

export function getTourById(id: string): Tour | undefined {
  return TOURS.find((t) => t.providerProductId === id || t.id === id);
}
