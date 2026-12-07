import history from "@/data/catalog-history.json";
import { getListingKey } from "./affiliate-source";
import type { Product } from "./types";

export type ListingHistory = { firstSeen: string; prices: [string, number][] };

/** First-seen date in this catalog and recorded price changes (server-only: the JSON is ~170 kB). */
export function getListingHistory(product: Product): ListingHistory | null {
  return (history as unknown as Record<string, ListingHistory>)[getListingKey(product)] ?? null;
}
