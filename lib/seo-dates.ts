import { getMoonPhase } from "@/lib/moon";

/** Dynamic date helpers for SEO titles/meta — generated server-side,
 *  never hardcoded, so month/year can never go stale. */

const MONTHS_SHORT = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const MONTHS_LONG = ["January","February","March","April","May","June","July","August","September","October","November","December"];

export function monthYear(date: Date): string {
  return `${MONTHS_SHORT[date.getMonth()]} ${date.getFullYear()}`;
}

/** e.g. "Dec 2026–Feb 2027" — current month through +2 months. */
export function rollingMonthRange(now = new Date()): string {
  const end = new Date(now.getFullYear(), now.getMonth() + 2, 1);
  return `${monthYear(now)}–${monthYear(end)}`;
}

export function todayLong(now = new Date()): string {
  return `${MONTHS_LONG[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;
}

/** Next darkest window: scan 45 days for moon illumination <= ~12%
 *  (phase near 0/1), return e.g. "January 5–10". Computed, not typed. */
export function nextDarkestWindow(now = new Date()): string {
  const dark: Date[] = [];
  for (let i = 0; i < 45; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const phase = getMoonPhase(d);
    const illum = (1 - Math.cos(2 * Math.PI * phase)) / 2;
    if (illum <= 0.12) dark.push(d);
    else if (dark.length >= 3) break;
  }
  if (!dark.length) return "the next new-moon window";
  const first = dark[0], last = dark[dark.length - 1];
  if (first.getMonth() === last.getMonth())
    return `${MONTHS_LONG[first.getMonth()]} ${first.getDate()}–${last.getDate()}`;
  return `${MONTHS_LONG[first.getMonth()]} ${first.getDate()} – ${MONTHS_LONG[last.getMonth()]} ${last.getDate()}`;
}
