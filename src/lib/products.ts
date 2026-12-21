import type { CategoryInfo, Product } from "./types";
import productsData from "@/data/products.json";
import { getBrandsFromProducts } from "./brands";
import { filterBrowsableProducts } from "./catalog-filters";
import {
  compareProductVisualQuality,
  passesCardDisplayGate,
} from "./product-image-presentation";
import { auditCatalogPrices, hasExactPrice } from "./pricing";
import { isDeadImageUrl } from "./dead-images";
import { validateImageUrl } from "./image-url";
import { getListingKey } from "./affiliate-source";
import { inferCategorySlug } from "./category-inference";
import gscProductImpressions from "@/data/gsc-product-impressions.json";

function normalizeProduct(product: Product): Product {
  const validation = validateImageUrl(product.image);
  const normalized = validation.valid ? validation.normalized : "";
  if (normalized && isDeadImageUrl(normalized)) {
    return { ...product, image: "" };
  }
  return {
    ...product,
    image: normalized,
  };
}

const browsableRows = filterBrowsableProducts(
  (productsData as Product[]).map(normalizeProduct)
);

const gscImpressions = gscProductImpressions as Record<string, number>;

/** Thin listing: no QC link and no Search Console impressions → noindex and out of the sitemap. */
export function isNoindexListing(product: Product): boolean {
  return !product.qc_link?.trim() && !gscImpressions[String(product.id)];
}
const canonicalIdByListing = new Map<string, string>();
const conflictingListings = new Set<string>();
{
  const groups = new Map<string, Product[]>();
  for (const product of browsableRows) {
    const key = getListingKey(product);
    groups.set(key, [...(groups.get(key) ?? []), product]);
  }
  for (const [key, rows] of groups) {
    // A servable page first, then the URL Google already shows, then the richest/oldest row.
    const servable = (p: Product) => Boolean(p.image) && passesCardDisplayGate(p);
    const [canonical] = [...rows].sort(
      (a, b) =>
        Number(servable(b)) - Number(servable(a)) ||
        (gscImpressions[b.id] ?? 0) - (gscImpressions[a.id] ?? 0) ||
        Number(Boolean(b.qc_link)) - Number(Boolean(a.qc_link)) ||
        Number(a.id) - Number(b.id)
    );
    canonicalIdByListing.set(key, canonical.id);
    const prices = new Set(rows.map((row) => row.price).filter((price) => price !== null));
    if (prices.size > 1) conflictingListings.add(key);
  }
}

// Feed rows (Trending / Latest) carry no product type: take it from a category row of the
// same listing, else infer it from the name. Category rows are never overridden.
const categoryNames = new Map<string, string>();
const listingType = new Map<string, string>();
for (const product of browsableRows) {
  if (product.group !== "category") continue;
  categoryNames.set(product.category_slug, product.category);
  listingType.set(getListingKey(product), product.category_slug);
}
function withType(product: Product): Product {
  const slug =
    product.group === "category"
      ? product.category_slug
      : listingType.get(getListingKey(product)) ?? inferCategorySlug(product.product_name);
  const name = slug ? categoryNames.get(slug) : undefined;
  return slug && name ? { ...product, type_slug: slug, type_name: name } : product;
}

// Conflicting duplicate prices are flagged, not guessed.
const normalizedProducts = browsableRows.map((product) =>
  withType(
    conflictingListings.has(getListingKey(product))
      ? { ...product, price: null, price_conflict: true }
      : product
  )
);

const productsById = new Map(normalizedProducts.map((product) => [product.id, product]));

/** The one row whose URL represents this listing. */
export function getCanonicalProduct(product: Product): Product {
  const id = canonicalIdByListing.get(getListingKey(product));
  return (id && productsById.get(id)) || product;
}

/** Distinct listings among these rows (duplicate sheet rows count once). */
export function countListings(items: Product[]): number {
  return items.filter((product) => getCanonicalProduct(product).id === product.id).length;
}

/** Catalog listings — excludes poor-quality or missing images. */
const catalogProducts = normalizedProducts.filter((product) => {
  if (!product.image) return false;
  return passesCardDisplayGate(product);
});

/** Sorted once at module load — getAllProducts() is called heavily on homepage rails. */
const catalogProductsSorted = sortWithImagesFirst(catalogProducts);

export function sortWithImagesFirst(items: Product[]): Product[] {
  return [...items].sort((a, b) => {
    const visual = compareProductVisualQuality(a, b);
    if (visual !== 0) return visual;
    const aScore = (a.image ? 2 : 0) + (a.qc_link ? 1 : 0);
    const bScore = (b.image ? 2 : 0) + (b.qc_link ? 1 : 0);
    return bScore - aScore;
  });
}

export function getAllProducts(): Product[] {
  return catalogProductsSorted;
}

export function getProductById(id: string): Product | undefined {
  return productsById.get(id);
}

export function getTrendingProducts(): Product[] {
  return sortWithImagesFirst(
    catalogProducts.filter((product) => product.category_slug === "trending-now")
  );
}

export function getLatestProducts(): Product[] {
  return sortWithImagesFirst(
    catalogProducts.filter((product) => product.category_slug === "latest-finds")
  );
}

export function getDealProducts(maxPrice = 30): Product[] {
  return sortWithImagesFirst(
    catalogProducts.filter(
      (product) =>
        hasExactPrice(product.price) && (product.price as number) <= maxPrice
    )
  );
}

export function getQcProducts(): Product[] {
  return sortWithImagesFirst(
    catalogProducts.filter((product) => product.qc_link && product.qc_link.length > 0)
  );
}

export function getProductsByCategorySlug(slug: string): Product[] {
  return sortWithImagesFirst(
    catalogProducts.filter(
      (product) =>
        product.category_slug === slug ||
        // Feed-only listings join their type's category page (once, via the canonical row).
        (product.group === "featured" &&
          product.type_slug === slug &&
          !listingType.has(getListingKey(product)) &&
          getCanonicalProduct(product).id === product.id)
    )
  );
}

export function getCatalogStats() {
  const withImages = catalogProducts.filter((p) => p.image).length;
  const withQc = catalogProducts.filter((p) => p.qc_link).length;
  const uniqueUrls = new Set(catalogProducts.map((p) => p.affiliate_link)).size;

  const priceAudit = auditCatalogPrices(catalogProducts);

  return {
    total: catalogProducts.length,
    withImages,
    withQc,
    uniqueUrls,
    brands: getBrandsFromProducts(catalogProducts).length,
    categories: getCategories().filter((c) => c.group === "category").length,
    prices: {
      exact: priceAudit.exact,
      unavailable: priceAudit.unavailable,
      checkLatest: priceAudit.checkLatest,
      nullInSource: priceAudit.nullInSource,
    },
  };
}

export function getCategories(): CategoryInfo[] {
  const map = new Map<string, CategoryInfo>();

  for (const product of catalogProducts) {
    const existing = map.get(product.category_slug);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(product.category_slug, {
        name: product.category,
        slug: product.category_slug,
        count: 1,
        href:
          product.group === "featured"
            ? product.category_slug === "trending-now"
              ? "/trending"
              : "/latest-finds"
            : `/categories/${product.category_slug}`,
        group: product.group,
      });
    }
  }

  const categoryOrder = [
    "trending-now",
    "latest-finds",
    "shoes",
    "hoodies-and-pants",
    "coats-and-jackets",
    "tshirts-and-shorts",
    "accessories",
    "electronics",
    "women",
  ];

  for (const info of map.values()) {
    if (info.group === "category") info.count = getProductsByCategorySlug(info.slug).length;
  }

  return categoryOrder
    .filter((slug) => map.has(slug))
    .map((slug) => map.get(slug)!);
}

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return getCategories().find((category) => category.slug === slug);
}

export { catalogProducts, catalogProducts as products };
