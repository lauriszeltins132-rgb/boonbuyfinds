import { getCanonicalProduct, getProductById } from "./products";
import type { Product } from "./types";

/**
 * Hand-picked hero pool: clean single-product shots from the catalog, one per slot,
 * chosen for visual variety (not popularity). Photos are shown as-is.
 */
export const HERO_POOL: Record<"sneakers" | "hoodie" | "puffer" | "bag", string[]> = {
  sneakers: ["102", "118", "114", "116", "83", "1115", "79"],
  hoodie: ["266", "298", "317", "325", "1467", "302"],
  puffer: ["149", "135", "188", "148", "185", "680"],
  bag: ["2677", "621", "2659", "2682", "2698", "2661"],
};

/** Four tiles that rotate once per UTC day; slot order keeps the left/right mix stable. */
export function getHeroPicks(date = new Date()): Product[] {
  const day = Math.floor(date.getTime() / 86_400_000);
  return Object.values(HERO_POOL).flatMap((ids) => {
    const live = ids
      .map((id) => getProductById(id))
      .filter((p): p is Product => Boolean(p?.image) && getCanonicalProduct(p!).id === p!.id);
    return live.length ? [live[day % live.length]] : [];
  });
}
