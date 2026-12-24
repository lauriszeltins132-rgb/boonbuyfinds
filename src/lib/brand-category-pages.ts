import { productMatchesBrand } from "./brands";
import { getIndexableBrands } from "./brand-indexability";
import { getAllProductSlugs, getProductBySlug } from "./slugs";
import type { Product } from "./types";

/** Spreadsheet tabs, in the source spreadsheet's order. Shared by the spreadsheet and brand + category pages. */
export const SHEET_TABS: { slug: string; label: string }[] = [
  { slug: "shoes", label: "Shoes" },
  { slug: "hoodies-and-pants", label: "Hoodies & Pants" },
  { slug: "coats-and-jackets", label: "Jackets" },
  { slug: "tshirts-and-shorts", label: "Tees & Shorts" },
  { slug: "accessories", label: "Accessories" },
  { slug: "women", label: "Women" },
  { slug: "electronics", label: "Watches & Tech" },
];

/** Fewer real listings than this and a brand + category page would be thin: no page at all. */
export const MIN_BRAND_CATEGORY_LISTINGS = 12;

export type BrandCategoryPage = {
  brandSlug: string;
  brandName: string;
  tabSlug: string;
  tabLabel: string;
  products: Product[];
};

let cache: BrandCategoryPage[] | null = null;

/** Every brand + category combo with enough real, deduplicated listings, biggest first. */
export function getBrandCategoryPages(): BrandCategoryPage[] {
  if (cache) return cache;
  // One row per listing: the same deduplicated set as the sitemap and the spreadsheet.
  const listings = getAllProductSlugs()
    .map((slug) => getProductBySlug(slug))
    .filter((product): product is Product => Boolean(product));
  const pages: BrandCategoryPage[] = [];
  for (const brand of getIndexableBrands()) {
    const brandListings = listings.filter((product) => productMatchesBrand(product, brand.slug));
    for (const tab of SHEET_TABS) {
      const products = brandListings.filter((product) => product.type_slug === tab.slug);
      if (products.length >= MIN_BRAND_CATEGORY_LISTINGS) {
        pages.push({ brandSlug: brand.slug, brandName: brand.name, tabSlug: tab.slug, tabLabel: tab.label, products });
      }
    }
  }
  cache = pages.sort((a, b) => b.products.length - a.products.length);
  return cache;
}

export function getBrandCategoryPage(brandSlug: string, tabSlug: string): BrandCategoryPage | undefined {
  return getBrandCategoryPages().find((page) => page.brandSlug === brandSlug && page.tabSlug === tabSlug);
}

export function getBrandCategoryPagesForBrand(brandSlug: string): BrandCategoryPage[] {
  return getBrandCategoryPages().filter((page) => page.brandSlug === brandSlug);
}

export function getBrandCategoryPath(page: Pick<BrandCategoryPage, "brandSlug" | "tabSlug">): string {
  return `/brands/${page.brandSlug}/${page.tabSlug}`;
}
