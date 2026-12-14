/**
 * Affiliate link builders — GetYourGuide live, Viator ready to switch on.
 *
 * GetYourGuide: https://www.getyourguide.com/activity/-t######?partner_id=AIPSESV
 * Viator approval + pid supplied by Harsha 2026-12-15, links only, no API.
 * Tracked format: ?pid=P00337906&mcid=42383&medium=link
 */
export const GYG_PARTNER_ID = "AIPSESV";

/** Empty until Harsha supplies the approved Viator partner ID. */
export const VIATOR_PID_FALLBACK = "P00337906";
export const VIATOR_PID =
  process.env.NEXT_PUBLIC_VIATOR_PID ?? VIATOR_PID_FALLBACK;
export const VIATOR_LIVE = VIATOR_PID.trim().length > 0;

export function buildAffiliateUrl(productId: string): string {
  return `https://www.getyourguide.com/activity/-${productId}?partner_id=${GYG_PARTNER_ID}`;
}

/**
 * Viator product URL. productCode is the d<dest>-<supplier>P<product>
 * code from the listing URL; slugPath is the /tours/... path when known.
 * Returns null while pid is empty so callers render GYG-only.
 */
export function buildViatorUrl(
  productCode: string | undefined,
  slugPath?: string
): string | null {
  if (!VIATOR_LIVE || !productCode) return null;
  const path = slugPath
    ? slugPath.startsWith("/")
      ? slugPath
      : `/${slugPath}`
    : `/tours/${productCode}`;
  const params = new URLSearchParams({
    pid: VIATOR_PID,
    mcid: "42383",
    medium: "link",
  });
  return `https://www.viator.com${path}?${params.toString()}`;
}

export const AFFILIATE_REL = "sponsored nofollow noopener";
