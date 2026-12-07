import { getListingKey } from "./affiliate-source";
import { buildAgentProductUrl } from "./agents";
import { getDisplayProductName } from "./product-validation";
import { hasExactPrice } from "./pricing";
import type { Product } from "./types";

/** Wishlist haul: one line per listing, subtotal from exact catalog prices only. Shipping excluded. */
export function summarizeHaul(products: Product[]) {
  const seen = new Set<string>();
  const items = products.filter((p) => !seen.has(getListingKey(p)) && seen.add(getListingKey(p)));
  const priced = items.filter((p) => hasExactPrice(p.price));
  const subtotal = Math.round(priced.reduce((sum, p) => sum + (p.price as number), 0) * 100) / 100;
  const text = items
    .map((p) => {
      const price = hasExactPrice(p.price) ? `$${(p.price as number).toFixed(2)}` : "price at checkout";
      return `${getDisplayProductName(p)} — ${price}\n${buildAgentProductUrl(p, "boonbuy") ?? ""}`;
    })
    .join("\n\n");
  return { items, subtotal, unpriced: items.length - priced.length, text };
}
