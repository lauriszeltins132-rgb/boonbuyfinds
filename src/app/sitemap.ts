import type { MetadataRoute } from "next";
import { getBrandCategoryPages, getBrandCategoryPath } from "@/lib/brand-category-pages";
import { CATEGORY_ALIAS_SLUGS, resolveCategorySlug } from "@/lib/category-aliases";
import { COLLECTION_SLUGS, COLLECTIONS } from "@/lib/collections";
import { getIndexableBrands } from "@/lib/brand-indexability";
import { getIndexableCategories } from "@/lib/seo-directories";
import { getAllProductSlugs, getProductBySlug } from "@/lib/slugs";
import { GUIDE_SLUGS, GUIDES_HUB, GUIDE_PAGES } from "@/lib/guides";
import { SEO_LIST_SLUGS, SEO_LIST_ROUTES } from "@/lib/seo-list-routes";
import { STATIC_PAGES } from "@/lib/static-pages";
import { SHARE_COLLECTION_SLUGS, SHARE_COLLECTIONS } from "@/lib/share-collections";
import { BEST_OF_PAGES, BEST_OF_SLUGS } from "@/lib/best-of-pages";
import { FINDS_HUB_PAGES, FINDS_HUB_SLUGS } from "@/lib/finds-hub-pages";
import { SEO_LANDING_PAGES, SEO_LANDING_SLUGS } from "@/lib/seo-landing-pages";
import {
  getPublishedSeoLandingConfigs,
  getSitemapChangeFrequency,
} from "@/lib/seo-landing-engine";
import { AGENT_LANDING_SLUGS } from "@/lib/agent-landing-pages";
import {
  AGENT_COUPON_LANDING_PAGES,
  AGENT_COUPON_LANDING_SLUGS,
  isPrimaryCouponLandingSlug,
} from "@/lib/agent-coupon-landing-pages";
import {
  TELEGRAM_AGENT_LANDING_PAGES,
  TELEGRAM_AGENT_LANDING_SLUGS,
} from "@/lib/telegram-agent-landing-pages";
import {
  TELEGRAM_SEO_PAGES,
  TELEGRAM_SEO_SLUGS,
} from "@/lib/telegram-seo-pages";
import { ADVERTISE_PAGE_PATH } from "@/lib/advertise-page";
import {
  SEO_ARCHITECTURE_PAGES,
  SEO_ARCHITECTURE_SLUGS,
} from "@/lib/seo-architecture/registry";
import { getBoonBuyCouponsLastVerifiedIso } from "@/lib/boonbuy-coupons-hub";
import { getDatasetSyncedAt } from "@/lib/catalog-meta";
import { getSeoContentRevisionDate } from "@/lib/seo-content-revisions";
import { SITE_URL } from "@/lib/site";
import { isNoindexListing } from "@/lib/products";
import consolidatedRedirects from "@/data/consolidated-page-redirects.json";

/** Keep sitemap fresh as catalog quality gates change. */
export const revalidate = 3600;

function entry(
  pathOrUrl: string,
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
  priority: number,
  lastModified?: Date
): MetadataRoute.Sitemap[number] {
  const path = pathOrUrl.startsWith("http")
    ? new URL(pathOrUrl).pathname
    : pathOrUrl;
  const url = pathOrUrl.startsWith("http") ? pathOrUrl : `${SITE_URL}${pathOrUrl}`;
  const revised = getSeoContentRevisionDate(path);
  const catalogSynced = getDatasetSyncedAt();
  // Take the newest of: explicit lastModified, content revision, catalog sync.
  // Content revisions must win even when callers pass catalog `synced`, otherwise
  // authority-page lastmod never moves after SEO copy/schema/CTA changes.
  // Never stamp "today" on every build.
  const offerPage =
    path === "/boonbuy-coupons" ||
    path === "/boonbuy-invite-code" ||
    path === "/boonbuy-shipping-coupon";
  // Offer pages use the manual verification date, not the catalog sync stamp.
  const candidates = [lastModified, revised, offerPage ? undefined : catalogSynced].filter(
    (d): d is Date => d instanceof Date && !Number.isNaN(d.getTime())
  );
  const resolved = candidates.reduce((newest, d) => (d > newest ? d : newest));
  return { url, lastModified: resolved, changeFrequency, priority };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const categories = getIndexableCategories();
  const brands = getIndexableBrands();
  const productSlugs = getAllProductSlugs();
  const synced = getDatasetSyncedAt();

  const routes: MetadataRoute.Sitemap = [
    entry("/", "daily", 1, synced),
    entry("/boonbuy", "weekly", 0.99, synced),
    entry("/boonbuy-finds", "daily", 0.98, synced),
    entry("/latest-finds", "daily", 0.95, synced),
    entry("/rep-finds", "daily", 0.94, synced),
    entry("/boonbuy-spreadsheet", "weekly", 0.96, synced),
    entry("/boonbuy-coupons", "weekly", 0.95, new Date(getBoonBuyCouponsLastVerifiedIso())),
    entry("/boonbuy-invite-code", "weekly", 0.94, new Date(getBoonBuyCouponsLastVerifiedIso())),
    entry("/boonbuy-shipping-coupon", "weekly", 0.94, new Date(getBoonBuyCouponsLastVerifiedIso())),
    entry("/boonbuy-qc", "weekly", 0.93, synced),
    entry("/boonbuy-stats", "weekly", 0.88, synced),
    entry("/boonbuy-link-converter", "monthly", 0.88),
    entry("/boonbuy-shipping", "weekly", 0.92, synced),
    entry("/boonbuy-review", "weekly", 0.92, synced),
    entry("/boonbuy-telegram", "weekly", 0.9, synced),
    entry("/boonbuy-questions", "weekly", 0.94, synced),
    entry("/boonbuy-warehouse", "weekly", 0.88, synced),
    entry("/boonbuy-returns", "weekly", 0.86, synced),
    entry("/boonbuy-payment", "weekly", 0.86, synced),
    entry("/ai", "weekly", 0.55, synced),
    entry("/trending", "daily", 0.9, synced),
    entry("/deals", "daily", 0.9, synced),
    entry("/recently-added", "daily", 0.92, synced),
    entry("/brands", "weekly", 0.85, synced),
    entry("/categories", "weekly", 0.85, synced),
    entry("/collections", "weekly", 0.88, synced),
    entry("/best-finds-by-category", "weekly", 0.85, synced),
    entry(GUIDES_HUB.path, "weekly", 0.9, synced),
  ];

  // Paths that permanently redirect elsewhere — never emit in the sitemap.
  const SITEMAP_REDIRECT_SKIP = new Set([
    "/spreadsheet",
    "/spreadsheet-2026",
    "/boonbuy-discount-code",
    "/boonbuy-referral-code",
    "/boonbuy-invite",
    "/boonbuy-voucher",
    "/best-boonbuy-spreadsheet",
    "/boonbuy-spreadsheet-2026",
    "/best-boonbuy-finds",
    "/is-boonbuy-safe",
    "/is-boonbuy-legit",
    "/what-is-boonbuy",
    "/boonbuy-reviews",
    "/boonbuyfinds",
    "/guides/what-is-boonbuy",
    "/guides/boonbuy-spreadsheet",
    "/guides/boonbuy-spreadsheet-guide",
    "/guides/boonbuy-finds",
    "/guides/boonbuy-qc-photos",
    "/guides/how-to-buy-from-taobao",
    "/guides/how-to-buy-from-weidian",
  ]);

  for (const slug of GUIDE_SLUGS) {
    const guide = GUIDE_PAGES[slug];
    if (SITEMAP_REDIRECT_SKIP.has(guide.path)) continue;
    routes.push(entry(guide.path, "monthly", 0.86, synced));
  }

  for (const slug of SEO_LIST_SLUGS) {
    const list = SEO_LIST_ROUTES[slug];
    routes.push(entry(list.path, "weekly", 0.84, synced));
  }

  for (const slug of SEO_LANDING_SLUGS) {
    const page = SEO_LANDING_PAGES[slug];
    // Authority hubs already listed above with higher priority.
    if (
      page.path === "/boonbuy-finds" ||
      page.path === "/boonbuy-spreadsheet" ||
      page.path === "/boonbuy-qc" ||
      SITEMAP_REDIRECT_SKIP.has(page.path)
    ) {
      continue;
    }
    routes.push(entry(page.path, "weekly", 0.88, synced));
  }

  for (const configEntry of getPublishedSeoLandingConfigs()) {
    routes.push(
      entry(
        `/${configEntry.slug}`,
        getSitemapChangeFrequency(configEntry),
        configEntry.type === "freshness" ? 0.9 : 0.87,
        synced
      )
    );
  }

  for (const slug of AGENT_LANDING_SLUGS) {
    routes.push(entry(`/${slug}`, "weekly", 0.86, synced));
  }

  // Only primary coupon hubs — variants canonicalize elsewhere (doorway mitigation).
  // BoonBuy coupons already listed above at authority priority.
  for (const slug of AGENT_COUPON_LANDING_SLUGS) {
    if (!isPrimaryCouponLandingSlug(slug)) continue;
    if (slug === "boonbuy-coupons") continue;
    const page = AGENT_COUPON_LANDING_PAGES[slug];
    routes.push(entry(page.path, "weekly", 0.9, synced));
  }

  // Skip BoonBuy telegram agent-landing alias — it 301s to the architecture canon.
  const REDIRECTED_COMMUNITY_LANDINGS = new Set([
    "telegram-boonbuy",
  ]);

  for (const slug of TELEGRAM_AGENT_LANDING_SLUGS) {
    if (REDIRECTED_COMMUNITY_LANDINGS.has(slug)) continue;
    const page = TELEGRAM_AGENT_LANDING_PAGES[slug];
    routes.push(entry(page.path, "weekly", 0.9, synced));
  }

  for (const slug of TELEGRAM_SEO_SLUGS) {
    const page = TELEGRAM_SEO_PAGES[slug];
    routes.push(entry(page.path, "weekly", 0.82, synced));
  }

  routes.push(entry(ADVERTISE_PAGE_PATH, "monthly", 0.7, synced));

  for (const slug of BEST_OF_SLUGS) {
    const page = BEST_OF_PAGES[slug];
    routes.push(entry(page.path, "daily", 0.9, synced));
  }

  for (const slug of FINDS_HUB_SLUGS) {
    const page = FINDS_HUB_PAGES[slug];
    // Authority finds hubs already listed with tiered priority above.
    // /finds permanently redirects to /boonbuy-finds — do not sitemap it.
    if (
      page.path === "/finds" ||
      page.path === "/boonbuy-finds" ||
      page.path === "/latest-finds" ||
      page.path === "/rep-finds"
    ) {
      continue;
    }
    routes.push(entry(page.path, "daily", 0.92, synced));
  }

  const highPriorityGuides = new Set([
    "/how-to-buy",
    "/new-user-guide",
    "/best-rep-sneakers",
    "/best-budget-finds",
    "/boonbuy-vs-other-agents",
  ]);

  // Already listed above at authority priority — avoid duplicate sitemap URLs.
  const AUTHORITY_STATIC_SKIP = new Set([
    "/boonbuy",
    "/boonbuy-shipping",
    "/boonbuy-review",
    "/is-boonbuy-legit",
    "/boonbuy-warehouse",
    "/boonbuy-returns",
    "/boonbuy-payment",
  ]);

  for (const page of Object.values(STATIC_PAGES)) {
    if (AUTHORITY_STATIC_SKIP.has(page.path)) continue;
    if (SITEMAP_REDIRECT_SKIP.has(page.path)) continue;
    routes.push(
      entry(page.path, "monthly", highPriorityGuides.has(page.path) ? 0.85 : 0.75, synced)
    );
  }

  for (const slug of COLLECTION_SLUGS) {
    const collection = COLLECTIONS[slug];
    // /new-finds redirects to /latest — skip duplicate sitemap URL.
    if (
      collection.href === "/trending" ||
      collection.href === "/deals" ||
      collection.href === "/new-finds"
    ) {
      continue;
    }
    routes.push(entry(collection.href, "daily", 0.88, synced));
  }

  for (const category of categories) {
    routes.push(entry(`/categories/${category.slug}`, "weekly", 0.8, synced));
  }

  // Useful category aliases with enough inventory (hoodies, jackets, bags, …).
  for (const slug of CATEGORY_ALIAS_SLUGS) {
    const resolved = resolveCategorySlug(slug);
    if (!resolved || resolved.count < 10) continue;
    routes.push(entry(`/categories/${slug}`, "weekly", 0.82, synced));
  }

  // Indexable brands only — never vanity hosts, short aliases, or thin inventory.
  for (const brand of brands) {
    routes.push(entry(`/brands/${brand.slug}`, "weekly", 0.75, synced));
  }
  for (const page of getBrandCategoryPages()) {
    routes.push(entry(getBrandCategoryPath(page), "weekly", 0.7, synced));
  }

  for (const slug of SHARE_COLLECTION_SLUGS) {
    const collection = SHARE_COLLECTIONS[slug];
    routes.push(entry(collection.path, "weekly", 0.87, synced));
  }

  for (const slug of productSlugs) {
    // Image sitemap: the same photo the page and its Product schema show (Google Images discovery).
    const product = getProductBySlug(slug);
    if (product && isNoindexListing(product)) continue;
    const image = product?.image;
    routes.push({ ...entry(`/find/${slug}`, "weekly", 0.6, synced), ...(image && { images: [image] }) });
  }

  for (const slug of SEO_ARCHITECTURE_SLUGS) {
    const page = SEO_ARCHITECTURE_PAGES[slug];
    // Authority hubs already listed above — avoid duplicate sitemap URLs.
    if (
      page.path === "/boonbuy-telegram" ||
      page.path === "/boonbuy-shipping" ||
      page.path === "/boonbuy-review" ||
      page.path === "/is-boonbuy-legit" ||
      page.path === "/boonbuy-warehouse" ||
      SITEMAP_REDIRECT_SKIP.has(page.path)
    ) {
      continue;
    }
    routes.push(
      entry(page.path, "weekly", page.category === "comparison" ? 0.88 : 0.86, synced)
    );
  }

  // Retired by the consolidation map (docs/CONSOLIDATION-MAP.md): they 308 elsewhere.
  const consolidated = consolidatedRedirects as Record<string, string>;
  const seen = new Set<string>();
  return routes.filter((route) => {
    if (consolidated[new URL(route.url).pathname]) return false;
    if (seen.has(route.url)) return false;
    seen.add(route.url);
    return true;
  });
}
