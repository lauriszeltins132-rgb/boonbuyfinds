#!/usr/bin/env node
/**
 * Build vanity redirect registry from catalog brands + fixed shortcuts.
 * Edge/next.config load this JSON so brand short URLs stay dynamic.
 *
 * Run: node scripts/generate-vanity-registry.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { getBrandsFromProducts } from "../src/lib/brands.ts";
import { BRAND_SLUG_ALIASES } from "../src/lib/brand-normalization.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const productsPath = path.join(root, "src/data/products.json");
const outPath = path.join(root, "src/data/vanity-registry.json");

const MIN_INDEXABLE_BRAND_COUNT = 3;

const RESERVED = [
  "coupon",
  "coupons",
  "coupon-code",
  "promo",
  "promo-code",
  "discount",
  "discount-code",
  "finds",
  "spreadsheet",
  "qc",
  "shipping",
  "review",
  "legit",
  "telegram",
  "trending",
  "latest",
  "brands",
  "categories",
  "guides",
  "about",
  "contact",
  "privacy",
  "terms",
  "browse",
  "collections",
  "ai",
  "wishlist",
  "stats",
  "advertise",
  "api",
  "cdn",
  "processed",
  "under50",
  "under-50",
  "sneakers",
  "sneaker",
  "shoes",
  "hoodies",
  "hoodie",
  "jackets",
  "jacket",
  "bags",
  "bag",
  "accessories",
  "jerseys",
  "jersey",
  "nike-finds",
  "moncler-finds",
  "jordan-finds",
  "stussy-finds",
  "boonbuy",
  "boonbuy-finds",
  "boonbuy-coupons",
  "boonbuy-spreadsheet",
  "boonbuy-qc",
  "boonbuy-shipping",
  "boonbuy-review",
  "is-boonbuy-legit",
  "best-under-50",
  "best-jerseys",
  "deals",
  "feed.xml",
  "robots.txt",
  "sitemap.xml",
  "favicon.ico",
  "_next",
];

const MARKETING = {
  coupon: "/boonbuy-coupons",
  coupons: "/boonbuy-coupons",
  "coupon-code": "/boonbuy-coupons",
  promo: "/boonbuy-coupons",
  "promo-code": "/boonbuy-coupons",
  discount: "/boonbuy-coupons",
  "discount-code": "/boonbuy-coupons",
  finds: "/boonbuy-finds",
  spreadsheet: "/boonbuy-spreadsheet",
  qc: "/boonbuy-qc",
  shipping: "/boonbuy-shipping",
  review: "/boonbuy-review",
  legit: "/boonbuy-review",
  telegram: "/boonbuy-telegram",
};

const CATEGORIES = {
  sneakers: "/categories/shoes",
  sneaker: "/categories/shoes",
  shoes: "/categories/shoes",
  hoodies: "/categories/hoodies-and-pants",
  hoodie: "/categories/hoodies-and-pants",
  jackets: "/categories/coats-and-jackets",
  jacket: "/categories/coats-and-jackets",
  bags: "/categories/bags",
  bag: "/categories/bags",
  women: "/categories/women",
  womens: "/categories/women",
  accessories: "/categories/accessories",
  jerseys: "/categories/tshirts-and-shorts",
  jersey: "/categories/tshirts-and-shorts",
};

const COLLECTIONS = {
  trending: "/trending",
  latest: "/latest-finds",
  under50: "/best-budget-finds",
  "under-50": "/best-budget-finds",
  "nike-finds": "/brands/nike",
  "moncler-finds": "/brands/moncler",
  "jordan-finds": "/brands/jordan",
  "stussy-finds": "/brands/stussy",
};

function main() {
  const products = JSON.parse(fs.readFileSync(productsPath, "utf8"));
  const brands = {};
  const thin = [];
  // Same brand list and matching as the /brands pages, so short links never drift.
  for (const { name, slug, count } of getBrandsFromProducts(products)) {
    if (RESERVED.includes(slug) || MARKETING[slug] || CATEGORIES[slug] || COLLECTIONS[slug]) {
      continue;
    }
    if (count >= MIN_INDEXABLE_BRAND_COUNT && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      brands[slug] = slug;
    } else {
      thin.push({ name, slug, count });
    }
  }

  // Alias keys that are not reserved and point at indexable brands
  const brandAliases = {};
  for (const [alias, canonical] of Object.entries(BRAND_SLUG_ALIASES)) {
    if (RESERVED.includes(alias) || MARKETING[alias] || CATEGORIES[alias] || COLLECTIONS[alias]) {
      continue;
    }
    if (alias !== canonical && brands[canonical]) {
      brandAliases[alias] = canonical;
    }
  }

  const registry = {
    generatedAt: new Date().toISOString(),
    minIndexableBrandCount: MIN_INDEXABLE_BRAND_COUNT,
    reserved: RESERVED,
    marketing: MARKETING,
    categories: CATEGORIES,
    collections: COLLECTIONS,
    brands,
    brandAliases,
    thinBrandsExcluded: thin.sort((a, b) => a.slug.localeCompare(b.slug)),
    stats: {
      indexableBrands: Object.keys(brands).length,
      thinBrands: thin.length,
      brandAliases: Object.keys(brandAliases).length,
      categoryShortcuts: Object.keys(CATEGORIES).length,
      collectionShortcuts: Object.keys(COLLECTIONS).length,
    },
  };

  fs.writeFileSync(outPath, JSON.stringify(registry, null, 2) + "\n");
  console.log(
    `Vanity registry → ${outPath} (${registry.stats.indexableBrands} brands, ${registry.stats.thinBrands} thin excluded)`
  );
}

main();
