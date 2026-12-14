import { AFFILIATE_REL, buildViatorUrl, VIATOR_LIVE } from "@/lib/affiliates";
import type { Tour } from "@/src/data/tours";

/**
 * Dual-provider price/CTA block. Renders GetYourGuide only until a
 * Viator pid is configured AND the tour has a mapped Viator product —
 * no empty Viator UI, no fake links.
 */
export function ProviderPrices({ tour }: { tour: Tour }) {
  const viatorUrl = buildViatorUrl(tour.viatorProductCode, tour.viatorSlugPath);
  const showViator = VIATOR_LIVE && viatorUrl && tour.provider !== "Viator";

  if (tour.provider === "Viator") {
    return (
      <div className="flex items-center justify-between gap-3">
        <div>
          <span className="text-[11px] text-ink/60 uppercase tracking-wider block font-sans">
            Viator · checked {tour.priceCheckedDate}
          </span>
          <span className="font-serif text-xl font-extrabold text-teal">
            {tour.priceFormatted}
          </span>
        </div>
        <a href={tour.affiliateUrl} target="_blank" rel={AFFILIATE_REL}
          className="inline-flex items-center justify-center h-12 px-6 rounded-md bg-coral hover:bg-coral-hover text-[#16262B] font-bold text-sm shadow-sm whitespace-nowrap shrink-0 transition-colors duration-150">
          Check Availability
        </a>
      </div>
    );
  }

  if (!showViator) {
    return (
      <div className="flex items-center justify-between gap-3">
        <div>
          <span className="text-[11px] text-ink/60 uppercase tracking-wider block font-sans">
            Checked price
          </span>
          <span className="font-serif text-xl font-extrabold text-teal">
            {tour.priceFormatted}
          </span>
        </div>
        <a
          href={tour.affiliateUrl}
          target="_blank"
          rel={AFFILIATE_REL}
          className="inline-flex items-center justify-center h-12 px-6 rounded-md bg-coral hover:bg-coral-hover text-[#16262B] font-bold text-sm shadow-sm whitespace-nowrap shrink-0 transition-colors duration-150"
        >
          Check Availability
        </a>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 w-full">
      <a
        href={tour.affiliateUrl}
        target="_blank"
        rel={AFFILIATE_REL}
        className="rounded-md border border-teal/20 p-3 hover:border-teal transition-colors"
      >
        <span className="block text-[11px] uppercase tracking-wider text-ink/60 font-sans">
          GetYourGuide
        </span>
        <span className="font-serif text-lg font-extrabold text-teal">
          {tour.priceFormatted}
        </span>
        <span className="block text-[11px] font-bold mt-1 whitespace-nowrap">Check Availability</span>
      </a>
      <a
        href={viatorUrl}
        target="_blank"
        rel={AFFILIATE_REL}
        className="rounded-md border border-teal/20 p-3 hover:border-teal transition-colors"
      >
        <span className="block text-[11px] uppercase tracking-wider text-ink/60 font-sans">
          Viator
          {tour.viatorRating
            ? ` · ★ ${tour.viatorRating.toFixed(1)}${tour.viatorReviews ? ` (${tour.viatorReviews})` : ""}`
            : ""}
        </span>
        <span className="font-serif text-lg font-extrabold text-teal">
          {tour.viatorPrice ? `from $${tour.viatorPrice}` : "See price"}
        </span>
        <span className="block text-[11px] font-bold mt-1 whitespace-nowrap">Check Availability</span>
      </a>
    </div>
  );
}
