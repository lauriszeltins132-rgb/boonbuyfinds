import { BOONBUY_SHIPPING_DISCOUNT_PERCENT } from "./boonbuy-affiliate";
import { PUBLIC_CATALOG_COUNT, PUBLIC_QC_COUNT } from "./catalog-count-public";


export const META_AGENTS = "BoonBuy";

/** Value stack used across descriptions — no weak openers (browse/explore/discover). */
export const META_VALUE_STACK =
  "direct BoonBuy links, QC photos where available, shipping coupons and agent discounts";

const DESCRIPTION_MAX = 158;
const TITLE_MAX = 58;

export function truncateMetaDescription(
  text: string,
  max = DESCRIPTION_MAX
): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= max) return normalized;
  const trimmed = normalized.slice(0, max - 1).trimEnd();
  const lastSpace = trimmed.lastIndexOf(" ");
  const cut =
    lastSpace > max * 0.55 ? trimmed.slice(0, lastSpace) : trimmed;
  return `${cut}…`;
}

/** Keep titles within typical Google SERP display width. */
export function truncateMetaTitle(text: string, max = TITLE_MAX): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= max) return normalized;
  const trimmed = normalized.slice(0, max - 1).trimEnd();
  const lastPipe = trimmed.lastIndexOf("|");
  const lastSpace = trimmed.lastIndexOf(" ");
  const cut =
    lastPipe > max * 0.45
      ? trimmed.slice(0, lastPipe).trimEnd()
      : lastSpace > max * 0.55
        ? trimmed.slice(0, lastSpace)
        : trimmed;
  return `${cut}…`;
}

export function getHomepageMetadataCopy() {
  return {
    title: truncateMetaTitle(
      `BoonBuy Finds: ${PUBLIC_CATALOG_COUNT} Products, ${PUBLIC_QC_COUNT} With QC Photos`,
      72
    ),
    description: truncateMetaDescription(
      `${PUBLIC_CATALOG_COUNT} BoonBuy products, ${PUBLIC_QC_COUNT} with QC photos, each with a direct BoonBuy link. Plus the spreadsheet, shipping guide and new-user coupon.`
    ),
  };
}

export function getBrandsHubMetadataCopy() {
  return {
    title: truncateMetaTitle(
      `Nike, Jordan, Adidas & More | BoonBuy Brand Directory`
    ),
    description: truncateMetaDescription(
      `Brand directory: Nike, Jordan, Adidas, Louis Vuitton, Gucci, Moncler and more, each with its own page of BoonBuy listings, QC photos where available and direct links.`
    ),
  };
}

/** CollectionPage / on-page name — distinct from homepage title to avoid branded cannibalization. */
export const BRANDS_HUB_SCHEMA_NAME = "BoonBuy Brand Directory";

export function getCategoriesHubMetadataCopy() {
  return {
    title: truncateMetaTitle(
      `${PUBLIC_CATALOG_COUNT} QC Finds | Shoes, Jackets, Bags & Streetwear`
    ),
    description: truncateMetaDescription(
      `${PUBLIC_CATALOG_COUNT} categorized QC finds — sneakers, hoodies, jackets, bags and accessories. ${META_VALUE_STACK}. ${META_AGENTS}.`
    ),
  };
}

export function getTrendingMetadataCopy() {
  return {
    title: truncateMetaTitle(
      "Trending QC Finds Today | Hot Picks, Coupons & Agent Links"
    ),
    description: truncateMetaDescription(
      `Today's hottest finds, many with QC photos linked, with ${META_VALUE_STACK}. Multi-agent checkout via ${META_AGENTS}.`
    ),
  };
}

export function getCollectionsHubMetadataCopy() {
  return {
    title: truncateMetaTitle(
      `${PUBLIC_CATALOG_COUNT} Curated Collections | QC Finds, Brands & Deals`
    ),
    description: truncateMetaDescription(
      `Hand-picked Nike, Jordan, Moncler and QC collections with ${META_VALUE_STACK}. ${META_AGENTS}.`
    ),
  };
}

export function getSpreadsheetMetadataCopy() {
  return {
    title: truncateMetaTitle(
      `BoonBuy Spreadsheet | ${PUBLIC_CATALOG_COUNT} QC Photos & Agent Links`
    ),
    description: truncateMetaDescription(
      `Searchable BoonBuy spreadsheet with ${PUBLIC_CATALOG_COUNT} curated finds, QC photos, 40% shipping coupons, ${META_VALUE_STACK}. ${META_AGENTS}.`
    ),
  };
}

const CATEGORY_TITLE_SUFFIX: Record<string, string> = {
  shoes: "Nike, Jordan, Adidas & More",
  hoodies: "Streetwear Layers & QC Picks",
  jackets: "Moncler, Stone Island & More",
  tshirts: "Graphic Tees & Daily Staples",
  bags: "Designer Bags & Backpacks",
  pants: "Joggers, Cargos & Streetwear",
  "hoodies-and-pants": "Streetwear Layers & QC Picks",
  "coats-and-jackets": "Moncler, Canada Goose & More",
  "tshirts-and-shorts": "Tees, Shorts & Summer Picks",
  accessories: "Bags, Belts & Designer Picks",
  "electronic-products": "Tech & Gadget Picks",
  electronics: "Tech & Gadget Picks",
  women: "Women's Clothing, Bags & Shoes",
};

export function buildCategoryMetaTitle(name: string, slug: string): string {
  const suffix =
    CATEGORY_TITLE_SUFFIX[slug] ?? "QC Photos & BoonBuy Links";
  // Women rows have no QC links yet, so the title must not promise QC.
  if (slug === "women") return truncateMetaTitle(`BoonBuy Women's Finds | ${suffix}`);
  return truncateMetaTitle(`${name} QC Finds | ${suffix}`);
}

export function buildCategoryMetaDescription(
  name: string,
  count: number
): string {
  return truncateMetaDescription(
    `${count.toLocaleString()} ${name.toLowerCase()} finds with ${META_VALUE_STACK}. ${META_AGENTS}.`
  );
}

/** "{Brand} BoonBuy Finds" matches brand + agent searches; no "coupons" (we have no brand coupons). */
export function buildBrandMetaTitle(name: string, hasQc = true): string {
  return truncateMetaTitle(`${name} BoonBuy Finds | ${hasQc ? "QC Photos" : "Prices"} & Direct Links`);
}

export function buildBrandMetaDescription(
  name: string,
  count: number,
  categoryLine: string
): string {
  return truncateMetaDescription(
    `${count.toLocaleString()} ${name} listings — ${categoryLine}. Direct BoonBuy links, QC photos where available, and the ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% new-user shipping coupon.`
  );
}

export function buildProductMetaTitle(productName: string): string {
  return truncateMetaTitle(
    `${productName} | QC Photos & BoonBuy Link`
  );
}

/** Avoid "Nike Nike Dunk" when the display name already starts with the brand. */
export function joinBrandAndProductName(
  name: string,
  brand: string | null | undefined
): string {
  const trimmedName = name.trim();
  const trimmedBrand = brand?.trim() ?? "";
  if (!trimmedBrand) return trimmedName;
  const nameLower = trimmedName.toLowerCase();
  const brandLower = trimmedBrand.toLowerCase();
  if (nameLower === brandLower || nameLower.startsWith(`${brandLower} `)) {
    return trimmedName;
  }
  return `${trimmedBrand} ${trimmedName}`;
}

export function buildProductMetaDescription(options: {
  name: string;
  brand: string | null;
  price: string | null;
  hasQc: boolean;
}): string {
  const { name, brand, price, hasQc } = options;
  const lead = joinBrandAndProductName(name, brand);
  const priceBit = price ? ` from ${price}` : "";
  const qcBit = hasQc ? "QC photos, " : "";

  return truncateMetaDescription(
    `${lead}${priceBit} — ${qcBit}streetwear find with direct BoonBuy checkout, shipping coupons and agent discounts.`
  );
}

/** Richer PDP title when brand + category are known. */
export function buildProductMetaTitleDetailed(options: {
  name: string;
  brand: string | null;
  category: string;
}): string {
  const { name, brand, category } = options;
  const lead = joinBrandAndProductName(name, brand);
  // Skip category when it already appears in the lead (e.g. "Nike Shoes" + category Shoes).
  // "Trending Now" / "Latest Finds" are homepage feeds, not product types nobody searches for.
  const cat =
    category &&
    !/^(trending now|latest finds)$/i.test(category.trim()) &&
    !lead.toLowerCase().includes(category.trim().toLowerCase())
      ? ` ${category.trim()}`
      : "";
  return truncateMetaTitle(`${lead}${cat} Find — QC Photos & BoonBuy Link`, 70);
}
