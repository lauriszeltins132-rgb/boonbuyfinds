import popularRankData from "@/data/popular-rank.json";
import type { Product } from "./types";
import { productMatchesBrand } from "./brands";
import { getDisplayBrand } from "./product-validation";
import { getListingKey, getProductSource } from "./affiliate-source";

export { getProductSource } from "./affiliate-source";

export type FilterState = {
  search: string;
  category: string;
  brand: string;
  minPrice: string;
  maxPrice: string;
  sort: string;
  qcOnly?: boolean;
  savedOnly?: boolean;
  savedIds?: Set<string>;
};

export const defaultFilters: FilterState = {
  search: "",
  category: "",
  brand: "",
  minPrice: "",
  maxPrice: "",
  sort: "featured",
  qcOnly: false,
  savedOnly: false,
};

function normalizeSearchText(value: string): string {
  return value.toLowerCase().trim().replace(/\s+/g, " ");
}

/** Search-only synonyms. `cat:` matches a category slug instead of title words. */
const SEARCH_ALIASES: Record<string, string[]> = {
  sneaker: ["cat:shoes", "sneakers"],
  sneakers: ["cat:shoes", "sneakers"],
  trainers: ["cat:shoes", "trainer"],
  kicks: ["cat:shoes"],
  shoe: ["cat:shoes", "shoes"],
  shoes: ["cat:shoes", "shoes"],
  cap: ["cap", "hat"],
  caps: ["cap", "hat"],
  hats: ["hat"],
  tshirt: ["tee", "t shirt"],
  tshirts: ["tee", "t shirt"],
  tees: ["tee"],
  puffer: ["down jacket", "puffer"],
  tnf: ["the north face"],
  rl: ["ralph lauren"],
  lv: ["louis vuitton", "lv"],
  cg: ["canada goose"],
  af1: ["air force 1"],
};

function words(text: string): string[] {
  return normalizeSearchText(text).split(/[^a-z0-9]+/).filter(Boolean);
}

/** Whole word, singular/plural, or a prefix once the user has typed 4+ letters. */
function wordMatches(word: string, token: string): boolean {
  return (
    word === token ||
    word === `${token}s` ||
    token === `${word}s` ||
    (token.length >= 4 && word.startsWith(token))
  );
}

function termMatches(term: string, product: Product, titleWords: string[]): boolean {
  if (term.startsWith("cat:")) return product.category_slug === term.slice(4);
  return words(term).every((part) => titleWords.some((word) => wordMatches(word, part)));
}

/** 0 = no match. Brand/title hits outrank category-only hits; the full phrase outranks scattered words. */
export function scoreSearch(product: Product, search: string): number {
  const query = normalizeSearchText(search);
  const tokens = words(query);
  if (tokens.length === 0) return 1;

  const brand = normalizeSearchText(getDisplayBrand(product) ?? "");
  const titleWords = words(`${product.product_name} ${brand}`);
  let score = 0;

  for (const token of tokens) {
    const terms = SEARCH_ALIASES[token] ?? [token];
    const textHit = terms.some(
      (term) => !term.startsWith("cat:") && termMatches(term, product, titleWords)
    );
    if (textHit) score += 10;
    else if (terms.some((term) => termMatches(term, product, titleWords))) score += 3;
    else return 0;
  }

  if (brand && words(brand).join(" ") === tokens.join(" ")) score += 100;
  if (normalizeSearchText(product.product_name).includes(query)) score += 20;
  return score;
}

let popularRankMap: Map<string, number> | null = null;

function getPopularRankMap(): Map<string, number> {
  if (!popularRankMap) {
    popularRankMap = new Map(
      popularRankData.ids.map((id, index) => [id, index])
    );
  }
  return popularRankMap;
}

export function filterProducts(
  products: Product[],
  filters: FilterState
): Product[] {
  const search = filters.search.trim();
  const min = filters.minPrice ? parseFloat(filters.minPrice) : null;
  const max = filters.maxPrice ? parseFloat(filters.maxPrice) : null;

  const scores = new Map<string, number>();
  const seenListings = new Set<string>();

  let result = products.filter((product) => {
    // One card per marketplace listing.
    const listing = getListingKey(product);
    if (seenListings.has(listing)) return false;

    if (search) {
      const score = scoreSearch(product, search);
      if (score === 0) return false;
      scores.set(product.id, score);
    }

    if (filters.category && product.category_slug !== filters.category) {
      return false;
    }

    if (filters.brand && !productMatchesBrand(product, filters.brand)) {
      return false;
    }

    if (filters.qcOnly && !product.qc_link) return false;

    if (filters.savedOnly && filters.savedIds && !filters.savedIds.has(product.id)) {
      return false;
    }

    if (min !== null && !isNaN(min)) {
      if (product.price === null || product.price < min) return false;
    }

    if (max !== null && !isNaN(max)) {
      if (product.price === null || product.price > max) return false;
    }

    seenListings.add(listing);
    return true;
  });

  const ranks = getPopularRankMap();

  switch (filters.sort) {
    case "price-asc":
      result = [...result].sort(
        (a, b) => (a.price ?? Infinity) - (b.price ?? Infinity)
      );
      break;
    case "price-desc":
      result = [...result].sort(
        (a, b) => (b.price ?? 0) - (a.price ?? 0)
      );
      break;
    case "name":
      result = [...result].sort((a, b) =>
        a.product_name.localeCompare(b.product_name)
      );
      break;
    case "newest":
      result = [...result].sort(
        (a, b) => Number(b.id) - Number(a.id)
      );
      break;
    case "popular":
      result = [...result].sort((a, b) => {
        const aRank = ranks.get(a.id) ?? 999;
        const bRank = ranks.get(b.id) ?? 999;
        if (aRank !== bRank) return aRank - bRank;
        return Number(b.id) - Number(a.id);
      });
      break;
    case "qc":
      result = [...result].sort((a, b) => {
        const qcDiff = Number(Boolean(b.qc_link)) - Number(Boolean(a.qc_link));
        if (qcDiff !== 0) return qcDiff;
        return Number(b.id) - Number(a.id);
      });
      break;
    default:
      if (search) {
        result = [...result].sort(
          (a, b) => (scores.get(b.id) ?? 0) - (scores.get(a.id) ?? 0)
        );
      }
      break;
  }

  return result;
}
