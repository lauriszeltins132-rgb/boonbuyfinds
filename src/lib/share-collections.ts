import type { SeoListConfig } from "./top-lists";
import { TOP_LISTS } from "./top-lists";
import { COLLECTION_SEO_BODIES } from "./collection-seo-bodies";
import { getEditorsPicks } from "./discovery";
import { getEngagementPicks } from "./engagement-picks";
import { extractBrand } from "./brands";
import { getCollectionFaqs } from "./collection-faqs";
import { filterFeaturedEligible } from "./product-media";
import { hasExactPrice } from "./pricing";
import { getAllProducts, getTrendingProducts } from "./products";
import { SEO_YEAR } from "@/lib/seo-year";

function priced(items: ReturnType<typeof getAllProducts>) {
  return items.filter((p) => hasExactPrice(p.price));
}

function byBrand(name: string) {
  return priced(
    getAllProducts().filter(
      (p) => extractBrand(p.product_name)?.toLowerCase() === name.toLowerCase()
    )
  );
}

function byCategory(...slugs: string[]) {
  return priced(getAllProducts().filter((p) => slugs.includes(p.category_slug)));
}

function byKeyword(pattern: RegExp) {
  return priced(getAllProducts().filter((p) => pattern.test(p.product_name)));
}

function byMaxPrice(max: number) {
  return priced(getAllProducts().filter((p) => p.price !== null && p.price <= max));
}

function wrap(
  slug: string,
  config: Omit<SeoListConfig, "slug" | "path" | "faqs"> & {
    faqs?: SeoListConfig["faqs"];
  }
): SeoListConfig {
  return {
    slug,
    path: `/collections/${slug}`,
    ...config,
    seoBody: config.seoBody ?? COLLECTION_SEO_BODIES[slug]?.join("\n\n"),
    faqs: config.faqs ?? getCollectionFaqs(slug, config.h1),
  };
}

export const SHARE_COLLECTIONS: Record<string, SeoListConfig> = {
  "best-nike-finds": wrap("best-nike-finds", {
    title: `Best Nike BoonBuy Finds ${SEO_YEAR}`,
    metaDescription:
      "Shareable collection of the best Nike BoonBuy finds — Dunks, Air Max, Travis Scott and more with QC references and direct links.",
    badge: "Collection",
    h1: "Best Nike BoonBuy finds",
    intro:
      "Premium Nike picks from the BoonBuy Finds catalog. Ideal for Telegram shares, Pinterest boards, and haul planning.",
    getProducts: TOP_LISTS["top-nike-finds"].getProducts,
    relatedLinks: [
      { href: "/brands/nike", label: "Top Nike list" },
      { href: "/boonbuy-finds", label: "BoonBuy finds hub" },
    ],
    clusterLinks: [
      { href: "/categories/shoes", label: "Best sneakers" },
      { href: "/brands/jordan", label: "Jordan finds" },
    ],
  }),
  "best-jordan-finds": wrap("best-jordan-finds", {
    title: `Best Jordan BoonBuy Finds ${SEO_YEAR}`,
    metaDescription:
      "Best Jordan finds on BoonBuy — retros, collabs, and grails with photos, QC links, and agent buy buttons.",
    badge: "Collection",
    h1: "Best Jordan BoonBuy finds",
    intro:
      "Jordan-heavy collection ranked for photos and QC. Share this page when someone asks for Jordan links.",
    getProducts: TOP_LISTS["best-jordan-finds-2026"].getProducts,
    relatedLinks: [
      { href: "/brands/jordan", label: "Jordan 2026 list" },
    ],
    clusterLinks: [
      { href: "/brands/nike", label: "Nike finds" },
      { href: "/categories/shoes", label: "Sneakers" },
    ],
  }),
  "best-moncler-finds": wrap("best-moncler-finds", {
    title: "Best Moncler BoonBuy Finds",
    metaDescription:
      "Moncler jackets and outerwear finds on BoonBuy with direct links and QC references.",
    badge: "Collection",
    h1: "Best Moncler BoonBuy finds",
    intro:
      "Moncler picks from the catalog — puffers, vests, and outerwear with strong listing photos.",
    getProducts: () =>
      filterFeaturedEligible(byBrand("Moncler")).slice(0, 72),
    relatedLinks: [
      { href: "/brands/moncler", label: "Moncler guide" },
      { href: "/categories/coats-and-jackets", label: "Best jackets" },
    ],
    clusterLinks: [
      { href: "/boonbuy-qc", label: "QC finds" },
    ],
  }),
  "best-budget-finds": wrap("best-budget-finds", {
    title: "Best Budget BoonBuy Finds Under $30",
    metaDescription:
      "Affordable BoonBuy finds under $30 — budget sneakers, tees, and accessories worth sharing.",
    badge: "Collection",
    h1: "Best budget BoonBuy finds",
    intro:
      "Low-risk haul fillers and starter picks. Confirm live BoonBuy price before checkout.",
    getProducts: TOP_LISTS["top-budget-finds"].getProducts,
    relatedLinks: [
      { href: "/best-budget-finds", label: "Top budget list" },
      { href: "/latest-finds", label: "Deals page" },
    ],
    clusterLinks: [
      { href: "/boonbuy-spreadsheet", label: "Spreadsheet guide" },
    ],
  }),
  "best-qc-approved-finds": wrap("best-qc-approved-finds", {
    title: "Best QC Approved BoonBuy Finds",
    metaDescription:
      "BoonBuy finds with QC photos linked — sneakers, jackets, bags, and more.",
    badge: "Collection",
    h1: "Best finds with QC photos linked",
    intro:
      "Listings with QC references attached. Use these when you want extra confidence before buying.",
    getProducts: TOP_LISTS["best-qc-approved-finds"].getProducts,
    relatedLinks: [
      { href: "/boonbuy-qc", label: "QC list page" },
    ],
    clusterLinks: [
      { href: "/brands/nike", label: "Nike finds" },
    ],
  }),
  "best-jackets": wrap("best-jackets", {
    title: "Best Jacket Finds on BoonBuy",
    metaDescription:
      "Best jacket and outerwear finds — Moncler, Arc'teryx, Stone Island, puffers, and shells.",
    badge: "Collection",
    h1: "Best jacket finds",
    intro:
      "Outerwear-focused collection from coats and jackets categories plus premium brand picks.",
    getProducts: () =>
      filterFeaturedEligible(
        byCategory("coats-and-jackets")
      ).slice(0, 72),
    relatedLinks: [
      { href: "/categories/coats-and-jackets", label: "Jackets category" },
      { href: "/brands/moncler", label: "Moncler finds" },
    ],
    clusterLinks: [
      { href: "/boonbuy-qc", label: "QC finds" },
    ],
  }),
  "best-bags": wrap("best-bags", {
    title: "Best Bag Finds on BoonBuy",
    metaDescription:
      "Designer and streetwear bag finds — Louis Vuitton, Gucci, Goyard, and more on BoonBuy.",
    badge: "Collection",
    h1: "Best bag finds",
    intro:
      "Handbags, crossbody, and backpack picks with photos and direct BoonBuy links.",
    getProducts: TOP_LISTS["top-designer-bags"].getProducts,
    relatedLinks: [
      { href: "/categories/bags", label: "Designer bags list" },
    ],
    clusterLinks: [
      { href: "/best-budget-finds", label: "Budget finds" },
    ],
  }),
  "best-sneakers": wrap("best-sneakers", {
    title: "Best Sneaker Finds on BoonBuy 2026",
    metaDescription:
      "Best sneaker finds on BoonBuy — Nike, Jordan, Adidas, New Balance with QC and direct links.",
    badge: "Collection",
    h1: "Best sneaker finds",
    intro:
      "Sneaker-heavy shareable collection for TikTok bios, and Reddit threads.",
    getProducts: TOP_LISTS["top-rep-sneakers"].getProducts,
    relatedLinks: [
      { href: "/categories/shoes", label: "Top sneakers list" },
    ],
    clusterLinks: [
      { href: "/brands/nike", label: "Nike" },
      { href: "/brands/jordan", label: "Jordan" },
    ],
  }),
  "best-boonbuy-finds-2026": wrap("best-boonbuy-finds-2026", {
    title: "Best BoonBuy Finds 2026",
    metaDescription:
      "The best BoonBuy finds in 2026 — editor picks, products with QC photos linked, and trending sneakers and fashion.",
    badge: "Collection",
    h1: "Best BoonBuy finds 2026",
    intro:
      "A shareable snapshot of standout catalog picks for 2026. The catalog sync date is shown.",
    getProducts: () => getEditorsPicks(96),
    relatedLinks: [
      { href: "/latest-finds", label: "This month" },
      { href: "/trending", label: "Popular today" },
      { href: "/boonbuy-finds", label: "BoonBuy finds hub" },
    ],
    clusterLinks: [
      { href: "/boonbuy-qc", label: "QC finds" },
    ],
  }),
  "boonbuy-spreadsheet-alternative": wrap("boonbuy-spreadsheet-alternative", {
    title: "Best BoonBuy Spreadsheet Alternative",
    metaDescription:
      "BoonBuy Finds is a searchable alternative to raw BoonBuy spreadsheets — browse catalog listings with photos, filters, and QC links.",
    badge: "Collection",
    h1: "BoonBuy spreadsheet alternative",
    intro:
      "Skip endless rows. Search by brand, open product pages with QC badges, and share collection links instead of fragile sheet URLs.",
    getProducts: () => getEditorsPicks(72),
    relatedLinks: [
      { href: "/boonbuy-spreadsheet", label: "Spreadsheet guide" },
      { href: "/boonbuy-finds", label: "BoonBuy finds hub" },
    ],
    clusterLinks: [
      { href: "/boonbuy-finds", label: "Best finds 2026" },
    ],
  }),

  "best-stussy-finds": wrap("best-stussy-finds", {
    title: "Best Stussy BoonBuy Finds",
    metaDescription:
      "Best Stussy finds on BoonBuy — hoodies, tees, and streetwear staples with direct links and QC references.",
    badge: "Collection",
    h1: "Best Stussy BoonBuy finds",
    intro:
      "Stüssy picks from the catalog — logo hoodies, graphic tees, and streetwear layers ranked for photos and QC.",
    getProducts: () => filterFeaturedEligible(byBrand("Stussy")).slice(0, 72),
    relatedLinks: [
      { href: "/brands/stussy", label: "All Stussy" },
      { href: "/categories/hoodies-and-pants", label: "Best hoodies" },
    ],
    clusterLinks: [
      { href: "/brands/corteiz", label: "Corteiz finds" },
    ],
  }),

  "best-corteiz-finds": wrap("best-corteiz-finds", {
    title: "Best Corteiz BoonBuy Finds",
    metaDescription:
      "Best Corteiz finds on BoonBuy — Alcatraz hoodies, cargos, and UK streetwear with direct agent links.",
    badge: "Collection",
    h1: "Best Corteiz BoonBuy finds",
    intro:
      "Corteiz-heavy collection for haul planning and social shares — hoodies, cargos, and graphic pieces.",
    getProducts: () => filterFeaturedEligible(byBrand("Corteiz")).slice(0, 72),
    relatedLinks: [
      { href: "/brands/corteiz", label: "All Corteiz" },
      { href: "/categories/hoodies-and-pants", label: "Best hoodies" },
    ],
    clusterLinks: [
      { href: "/brands/stussy", label: "Stussy finds" },
    ],
  }),

  "best-hoodies": wrap("best-hoodies", {
    title: "Best Hoodie Finds on BoonBuy",
    metaDescription:
      "Best hoodie finds on BoonBuy — Stussy, Corteiz, Nike tech fleece, Supreme, and streetwear layers.",
    badge: "Collection",
    h1: "Best hoodie finds",
    intro:
      "Hoodie and sweatshirt picks from across the catalog — filter by brand on product pages before you buy.",
    getProducts: () =>
      filterFeaturedEligible(
        byCategory("hoodies-and-pants").filter((p) =>
          /hoodie|sweatshirt|crewneck/i.test(p.product_name)
        )
      ).slice(0, 72),
    relatedLinks: [
      { href: "/categories/hoodies-and-pants", label: "Hoodies category" },
    ],
    clusterLinks: [
      { href: "/brands/stussy", label: "Stussy" },
      { href: "/brands/corteiz", label: "Corteiz" },
    ],
  }),

  "best-accessories": wrap("best-accessories", {
    title: "Best Accessory Finds on BoonBuy",
    metaDescription:
      "Best accessory finds — hats, belts, jewelry, eyewear, and streetwear add-ons with BoonBuy links.",
    badge: "Collection",
    h1: "Best accessory finds",
    intro:
      "Small details that complete a fit — accessories ranked for photos, QC, and direct buy links.",
    getProducts: () => filterFeaturedEligible(byCategory("accessories")).slice(0, 72),
    relatedLinks: [
      { href: "/categories/accessories", label: "Accessories category" },
    ],
    clusterLinks: [{ href: "/categories/bags", label: "Best bags" }],
  }),

  "best-under-20": wrap("best-under-20", {
    title: "Best BoonBuy Finds Under $20",
    metaDescription:
      "Best BoonBuy finds under $20 — budget tees, accessories, and low-risk haul fillers.",
    badge: "Collection",
    h1: "Best finds under $20",
    intro: "Lowest-risk picks under $20 — ideal for first hauls or filling shipping weight.",
    getProducts: TOP_LISTS["top-products-under-20"].getProducts,
    relatedLinks: [
      { href: "/best-budget-finds", label: "Under $20 list" },
    ],
    clusterLinks: [{ href: "/best-budget-finds", label: "Budget finds" }],
  }),

  "best-under-30": wrap("best-under-30", {
    title: "Best BoonBuy Finds Under $30",
    metaDescription:
      "Best BoonBuy finds under $30 — affordable sneakers, tees, and accessories worth sharing.",
    badge: "Collection",
    h1: "Best finds under $30",
    intro: "Budget-friendly rotation pieces under $30 with direct BoonBuy links.",
    getProducts: TOP_LISTS["top-budget-finds"].getProducts,
    relatedLinks: [
      { href: "/best-budget-finds", label: "Under $30 list" },
    ],
    clusterLinks: [{ href: "/best-budget-finds", label: "Under $20" }],
  }),

  "best-under-50": wrap("best-under-50", {
    title: "Best BoonBuy Finds Under $50",
    metaDescription:
      "Best BoonBuy finds under $50 — sneakers, hoodies, and streetwear with QC references.",
    badge: "Collection",
    h1: "Best finds under $50",
    intro: "Mid-budget picks under $50 — strong value for haul building and first-time buyers.",
    getProducts: TOP_LISTS["top-products-under-50"].getProducts,
    relatedLinks: [
      { href: "/best-budget-finds", label: "Under $50 list" },
    ],
    clusterLinks: [{ href: "/categories/shoes", label: "Best sneakers" }],
  }),

  "best-under-100": wrap("best-under-100", {
    title: "Best BoonBuy Finds Under $100",
    metaDescription:
      "Best BoonBuy finds under $100 — sneakers, jackets, bags, and designer picks.",
    badge: "Collection",
    h1: "Best finds under $100",
    intro: "Mid-range haul picks under $100 with photos, QC links, and verified agent checkout.",
    getProducts: TOP_LISTS["top-products-under-100"].getProducts,
    relatedLinks: [
      { href: "/best-budget-finds", label: "Under $100 list" },
    ],
    clusterLinks: [{ href: "/categories/coats-and-jackets", label: "Best jackets" }],
  }),

  "top-qc-finds": wrap("top-qc-finds", {
    title: "Top QC Finds on BoonBuy",
    metaDescription:
      "Top QC finds on BoonBuy — products with quality control reference photos for sneakers, jackets, and bags.",
    badge: "Collection",
    h1: "Top QC finds",
    intro:
      "The strongest QC-documented listings in the catalog — compare batches before you order.",
    getProducts: TOP_LISTS["best-qc-approved-finds"].getProducts,
    relatedLinks: [
      { href: "/boonbuy-qc", label: "Top QC page" },
      { href: "/guides/what-are-qc-photos", label: "QC guide" },
    ],
    clusterLinks: [
      { href: "/boonbuy-qc", label: "QC photos linked" },
      { href: "/categories/shoes", label: "Sneakers" },
    ],
  }),

  "trending-this-week": wrap("trending-this-week", {
    title: "Trending BoonBuy Finds This Week",
    metaDescription:
      "Trending BoonBuy finds this week — hottest sneakers, jackets, and streetwear with direct links.",
    badge: "Collection",
    h1: "Trending this week",
    intro:
      "What is gaining momentum right now — ranked from trending imports and engagement signals.",
    getProducts: () => filterFeaturedEligible(priced(getTrendingProducts())).slice(0, 72),
    relatedLinks: [
      { href: "/trending", label: "Trending page" },
      { href: "/latest-finds", label: "Best this week" },
    ],
    clusterLinks: [
      { href: "/boonbuy-finds", label: "Best 2026" },
    ],
  }),

  "most-saved-finds": wrap("most-saved-finds", {
    title: "Most Saved BoonBuy Finds",
    metaDescription:
      "Most saved and clicked BoonBuy finds — community favorites with direct buy links.",
    badge: "Collection",
    h1: "Most saved finds",
    intro:
      "High-engagement picks from visitor clicks and saves — useful when you want what others are bookmarking.",
    getProducts: () => getEngagementPicks(72),
    relatedLinks: [
      { href: "/trending", label: "Popular today" },
    ],
    clusterLinks: [
      { href: "/brands/nike", label: "Nike finds" },
    ],
  }),
};

export const SHARE_COLLECTION_SLUGS = Object.keys(SHARE_COLLECTIONS);

export function getShareCollection(slug: string): SeoListConfig | undefined {
  return SHARE_COLLECTIONS[slug];
}
