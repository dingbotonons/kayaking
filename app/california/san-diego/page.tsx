import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { LocationPage, locationMetadata } from "@/components/locations/LocationPage";
import { SAN_DIEGO_PAGE } from "@/src/data/location-pages";
import { todayLong } from "@/lib/seo-dates";
import { connection } from "next/server";


export const instant = false; // dynamic date metadata renders per-request

export async function generateMetadata(): Promise<Metadata> {
  "use cache";
  cacheLife({ stale: 3600, revalidate: 86400, expire: 172800 }); // daily revalidation
  const base = locationMetadata(SAN_DIEGO_PAGE);
  const title = "San Diego Bioluminescence Today: Right Now Status & Red Tide Tracker";
  const description = `Is there bioluminescence in San Diego right now (${todayLong()})? Red-tide status for La Jolla & Torrey Pines, why blooms cannot be scheduled, and the LED fake-glow warning.`;
  return { ...base, title, description, openGraph: { ...base.openGraph, title, description } };
}

export default async function SanDiegoPage() {
  await connection(); // status date in meta renders per-request, never stale
  return <LocationPage page={SAN_DIEGO_PAGE} />;
}
