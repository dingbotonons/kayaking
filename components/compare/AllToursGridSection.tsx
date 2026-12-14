"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { TOURS, type Tour } from "@/src/data/tours";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { ProviderPrices } from "@/components/regions/ProviderPrices";

/**
 * All-tours filterable grid (Diamond Head /diamond-head-tours pattern):
 * every current tour, GYG + Viator deduped (dual-provider = one card,
 * both prices). Filters are client-side; count updates live.
 */
const REGIONS = ["All regions", "Florida", "Puerto Rico", "Washington", "California"];
const PROVIDERS = ["All providers", "GetYourGuide", "Viator"];

function hasViator(t: Tour) {
  return t.provider === "Viator" || Boolean(t.viatorProductCode);
}
function lowestPrice(t: Tour) {
  const prices = [t.startingPrice, t.viatorPrice].filter(
    (p): p is number => p != null
  );
  return prices.length ? Math.min(...prices) : Number.POSITIVE_INFINITY;
}

export function AllToursGridSection() {
  const [region, setRegion] = useState("All regions");
  const [provider, setProvider] = useState("All providers");
  const [clearOnly, setClearOnly] = useState(false);
  const [swimOnly, setSwimOnly] = useState(false);
  const [transportOnly, setTransportOnly] = useState(false);
  const [sort, setSort] = useState("recommended");

  const filtered = useMemo(() => {
    const list = TOURS.filter((t) => {
      if (region !== "All regions" && t.region !== region) return false;
      if (provider === "GetYourGuide" && t.provider !== "GetYourGuide") return false;
      if (provider === "Viator" && !hasViator(t)) return false;
      if (clearOnly && !t.tourType.toLowerCase().includes("clear")) return false;
      if (swimOnly && !t.tourType.toLowerCase().includes("swim")) return false;
      if (
        transportOnly &&
        !/transport included|from san juan/i.test(
          `${t.launchPoint} ${t.name} ${t.locationSlug}`
        )
      )
        return false;
      return true;
    });
    if (sort === "price") list.sort((a, b) => lowestPrice(a) - lowestPrice(b));
    if (sort === "rating")
      list.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    return list;
  }, [region, provider, clearOnly, swimOnly, transportOnly, sort]);

  const chip = (active: boolean) =>
    `h-9 px-3.5 rounded-md border text-sm font-bold whitespace-nowrap shrink-0 transition-colors ${
      active
        ? "bg-teal text-white border-teal"
        : "bg-white text-teal border-teal/25 hover:border-teal"
    }`;

  return (
    <Section id="all-tours" bg="seafoam" variant="tight">
      <Container>
        <div className="text-center mb-4">
          <span className="text-[11px] font-extrabold tracking-[0.2em] uppercase text-[#B97A08]">Every bookable tour we track</span>
          <h2 className="font-serif text-2xl lg:text-3xl leading-tight font-semibold uppercase text-ink tracking-wide">All bioluminescent tours</h2>
        </div>

        <div className="flex flex-nowrap overflow-x-auto lg:flex-wrap items-center justify-start lg:justify-center gap-2 mb-2 pb-1" role="group" aria-label="Filter by region">
          {REGIONS.map((r) => (
            <button key={r} onClick={() => setRegion(r)} className={chip(region === r)} aria-pressed={region === r}>
              {r}
            </button>
          ))}
        </div>
        <div className="flex flex-nowrap overflow-x-auto lg:flex-wrap items-center justify-start lg:justify-center gap-2 mb-2 pb-1" role="group" aria-label="Filter by provider and features">
          {PROVIDERS.map((p) => (
            <button key={p} onClick={() => setProvider(p)} className={chip(provider === p)} aria-pressed={provider === p}>
              {p}
            </button>
          ))}
          <button onClick={() => setClearOnly(!clearOnly)} className={chip(clearOnly)} aria-pressed={clearOnly}>Clear kayak</button>
          <button onClick={() => setSwimOnly(!swimOnly)} className={chip(swimOnly)} aria-pressed={swimOnly}>Swim allowed</button>
          <button onClick={() => setTransportOnly(!transportOnly)} className={chip(transportOnly)} aria-pressed={transportOnly}>Transport included</button>
          <label className="text-sm font-bold text-teal ml-2">
            Sort{" "}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="h-9 rounded-md border border-teal/25 bg-white px-2 text-sm font-bold text-teal"
            >
              <option value="recommended">Recommended</option>
              <option value="price">Price: low to high</option>
              <option value="rating">Rating: high to low</option>
            </select>
          </label>
        </div>

        <p className="text-center text-sm font-bold text-ink/70 mb-4" aria-live="polite">
          Showing {filtered.length} of {TOURS.length} tours
          {region === "California" && filtered.length === 0
            ? " — no bookable real-glow tours in California right now; San Diego glow is unpredictable red tide, and the clear-illuminated kayaks there are LED, not bioluminescence."
            : ""}
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filtered.map((tour) => (
            <article key={tour.id} className="bg-white rounded-lg border border-teal/15 shadow-sm overflow-hidden flex flex-col h-full">
              <div className="relative aspect-[16/10]">
                <Image src={tour.image} alt={tour.imageAlt} fill unoptimized className="object-cover" sizes="(max-width:1024px) 50vw, 33vw" />
                <span className="absolute top-3 left-3 bg-[#0B2E35]/90 text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                  {tour.region}
                </span>
                {tour.locationSlug.includes("mosquito") && (
                  <span className="absolute top-3 right-3 bg-amber-400 text-[#16262B] text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md">
                    Blackout warning
                  </span>
                )}
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="bg-seafoam text-teal text-[11px] font-bold px-2.5 py-1 rounded-md">
                    {tour.provider === "Viator"
                      ? "Viator"
                      : hasViator(tour)
                        ? "GetYourGuide · Viator"
                        : "GetYourGuide"}
                  </span>
                  <span className="bg-seafoam text-teal text-[11px] font-bold px-2.5 py-1 rounded-md capitalize">{tour.tourType}</span>
                  {tour.duration && (
                    <span className="bg-seafoam text-teal text-[11px] font-bold px-2.5 py-1 rounded-md">{tour.duration}</span>
                  )}
                </div>
                <h3 className="font-serif text-xl font-bold uppercase text-teal leading-tight mb-2">{tour.name}</h3>
                <p className="text-sm text-ink/70 mb-1">📍 {tour.launchPoint}</p>
                {tour.rating != null && (
                  <p className="text-sm text-ink/70 mb-2">
                    ★ {tour.rating.toFixed(1)}
                    {tour.reviewCount ? ` · ${tour.reviewCount.toLocaleString()} reviews` : ""} on {tour.provider}
                  </p>
                )}
                <p className="text-sm text-ink/80 mb-5 flex-1">{tour.verdict}</p>
                <ProviderPrices tour={tour} />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
