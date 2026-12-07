/**
 * Year shown in evergreen SEO titles and copy (yearless URLs only). Evaluated at build/render time
 * in UTC, so titles roll to the new year on the first deploy or revalidation after Jan 1.
 * Pages whose URL carries a year (e.g. /best-boonbuy-finds-2026) keep that year in their copy.
 */
export const SEO_YEAR = new Date().getUTCFullYear();
