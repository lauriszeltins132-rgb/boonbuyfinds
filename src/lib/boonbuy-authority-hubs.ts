import { BOONBUY_INVITE_CODE, BOONBUY_SHIPPING_DISCOUNT_PERCENT, SOCIAL_LINKS } from "@/lib/constants";
import type { AuthorityHubConfig } from "@/lib/boonbuy-authority-hub-types";
import { getAuthorityCatalogStats } from "@/lib/boonbuy-authority-stats";
import { SEO_YEAR } from "@/lib/seo-year";

const AUTHORITY_GRAPH = [
  { href: "/boonbuy", label: "What is BoonBuy" },
  { href: "/boonbuy-finds", label: "BoonBuy Finds" },
  { href: "/boonbuy-spreadsheet", label: "Spreadsheet" },
  { href: "/boonbuy-qc", label: "QC" },
  { href: "/boonbuy-shipping", label: "Shipping" },
  { href: "/boonbuy-coupons", label: "Coupons" },
  { href: "/boonbuy-invite-code", label: "Invite code" },
  { href: "/boonbuy-warehouse", label: "Warehouse" },
  { href: "/boonbuy-review", label: "Review" },
  { href: "/boonbuy-review", label: "Is BoonBuy legit?" },
  { href: "/boonbuy-telegram", label: "Telegram" },
] as const;

function related(...paths: string[]) {
  return AUTHORITY_GRAPH.filter((l) => paths.includes(l.href));
}

function buildHubs(): Record<string, AuthorityHubConfig> {
  const stats = getAuthorityCatalogStats();
  const brandsList = stats.topBrandNames.join(", ");
  const catsList = stats.topCategoryNames.join(", ");

  return {
    "boonbuy-spreadsheet": {
      slug: "boonbuy-spreadsheet",
      path: "/boonbuy-spreadsheet",
      badge: "BoonBuy spreadsheet",
      breadcrumbLabel: "BoonBuy Spreadsheet",
      title: `BoonBuy Spreadsheet ${SEO_YEAR} | ${stats.findCountLabel} Finds, ${stats.qcCountLabel} With QC Photos`,
      metaDescription: `The BoonBuy spreadsheet as a searchable table: ${stats.findCountLabel} finds, ${stats.qcCountLabel} with QC photos, each with category, price and a direct BoonBuy link.`,
      h1: `BoonBuy Spreadsheet ${SEO_YEAR}`,
      intro: "Search updated BoonBuy finds with product links, prices, brands and QC references.",
      keywords: [
        "boonbuy spreadsheet",
        `boonbuy spreadsheet ${SEO_YEAR}`,
        "best boonbuy spreadsheet",
        "boonbuy finds spreadsheet",
        "boonbuy spreadsheet links",
        "updated boonbuy spreadsheet",
        "boonbuy product spreadsheet",
        "boonbuy spreadsheet qc",
      ],
      intentCluster: [
        "boonbuy spreadsheet",
        "best boonbuy spreadsheet",
        `boonbuy spreadsheet ${SEO_YEAR}`,
        "boonbuy finds spreadsheet",
        "boonbuy product spreadsheet",
        "updated boonbuy spreadsheet",
        "boonbuy spreadsheet links",
        "boonbuy spreadsheet QC",
        "boonbuy clothing spreadsheet",
        "boonbuy shoes spreadsheet",
      ],
      directAnswer: `The BoonBuy spreadsheet on BoonBuy Finds is a live searchable catalog of ${stats.findCountLabel} catalog listings with photos, QC references (${stats.qcCountLabel}), brand/category filters, and direct BoonBuy buy links — updated ${stats.lastUpdatedLabel}.`,
      keyFacts: [
        `${stats.findCountLabel} catalog listings (counted from the catalog, not an estimate)`,
        `${stats.qcCountLabel} finds with QC reference links`,
        `${stats.brandCountLabel} indexable brands · ${stats.categoryCountLabel} categories`,
        `Catalog last synced ${stats.syncTimestamp}`,
        "Discovery here · checkout, warehouse QC, and shipping on BoonBuy",
      ],
      heroStatsKind: "spreadsheet",
      catalogSearch: true,
      primaryCtas: [
        { href: "/boonbuy-spreadsheet.csv", label: "Download Spreadsheet (CSV)", primary: true },
        { href: "/browse", label: "Browse BoonBuy Spreadsheet", primary: true },
        { href: "/latest-finds", label: "Latest Finds" },
      ],
      sections: [
        {
          id: "what-makes-it-good",
          title: "What makes a BoonBuy spreadsheet good?",
          paragraphs: [
            "A useful BoonBuy spreadsheet is the one you can actually search on a phone: live product links, current prices, QC when it exists, brand and category filters, and a timestamp that matches the file you are looking at. A frozen Google Sheet with a bigger headline number is not automatically better.",
            `BoonBuy Finds currently provides ${stats.findCountLabel} active finds, ${stats.qcCountLabel} QC references, brand and category filters, price filters on /browse, mobile pages, and direct BoonBuy product links. Last sync: ${stats.syncTimestamp}. We do not claim a larger catalog than the dataset contains.`,
          ],
          bullets: [
            "Active product links, not a downloaded file",
            "Search plus brand, category, and price filters",
            "QC references where the catalog has them",
            "Current prices from the synced catalog",
            "Visible sync timestamp",
          ],
          links: [
            { href: "/browse", label: "Search the catalog" },
            { href: "/boonbuy-qc", label: "QC hub" },
            { href: "/boonbuy-stats", label: "Live stats" },
          ],
        },
        {
          id: "what-is",
          title: "What is the BoonBuy spreadsheet?",
          paragraphs: [
            "Community BoonBuy spreadsheets are product lists — names, seller URLs, prices, and sometimes QC notes. They are powerful for power users but hard to search on mobile and awkward to share one product at a time.",
            "BoonBuy Finds is the spreadsheet alternative: the same Weidian/Taobao product universe structured as product pages with photos, filters, QC references, and direct BoonBuy checkout links.",
          ],
        },
        {
          id: "current-catalog",
          title: "Current BoonBuy spreadsheet / catalog",
          paragraphs: [
            `This hub tracks the live BoonBuy Finds catalog: ${stats.findCountLabel} active finds, ${stats.qcCountLabel} QC-linked rows, last sync ${stats.lastUpdatedLabel}. Numbers come from the catalog dataset — we do not invent larger marketing figures.`,
            `Top brands currently include ${brandsList}. Categories include ${catsList}.`,
          ],
          links: [
            { href: "/brands", label: "All brands" },
            { href: "/categories", label: "All categories" },
            { href: "/trending", label: "Trending" },
          ],
        },
        {
          id: "how-to-use",
          title: "How to use the BoonBuy spreadsheet",
          paragraphs: [
            "Search by brand or keyword, open a product page, check QC when available, then use the direct BoonBuy buy link. Keep any personal Google Sheet for notes — use this catalog for daily discovery and sharing.",
          ],
        },
        {
          id: "whats-included",
          title: "What information is included",
          paragraphs: [
            "Typical spreadsheet fields map to catalog fields: product name, image, price context, brand/category tags, QC reference links where available, and a BoonBuy agent checkout URL.",
          ],
          bullets: [
            "Photos and product titles",
            "Brand and category context",
            "QC reference links when present",
            "Direct BoonBuy buy links",
            "Filters for discovery (not raw row scrolling)",
          ],
        },
        {
          id: "how-often-updated",
          title: "How often it is updated",
          paragraphs: [
            `The catalog syncs on a regular cadence. Last sync: ${stats.syncTimestamp}. New rows surface on Latest Finds and trending rails after each sync — you do not need to download a new file weekly.`,
          ],
          links: [{ href: "/latest-finds", label: "Latest finds" }],
        },
        {
          id: "brands-categories",
          title: "Brands & categories available",
          paragraphs: [
            `Indexable brands and categories with enough inventory are listed in the directories. Use brand hubs (Nike, Jordan, Moncler, …) and category hubs (shoes, jackets, bags, …) instead of scanning an entire sheet.`,
          ],
          links: [
            { href: "/brands/nike", label: "Nike" },
            { href: "/brands/jordan", label: "Jordan" },
            { href: "/categories/shoes", label: "Shoes" },
            { href: "/categories/coats-and-jackets", label: "Jackets" },
          ],
        },
        {
          id: "spreadsheet-qc",
          title: "QC photos and spreadsheet QC",
          paragraphs: [
            "Many buyers search “BoonBuy spreadsheet QC” when they want rows that include quality-check references. Open finds with QC links before you order, then still request warehouse QC on BoonBuy for your exact item.",
          ],
          links: [
            { href: "/boonbuy-qc", label: "BoonBuy QC hub" },
          ],
        },
        {
          id: "vs-database",
          title: "Spreadsheet vs searchable BoonBuy Finds database",
          paragraphs: [
            "A Google Sheet is a file. BoonBuy Finds is a searchable database with shareable product URLs, filters, and mobile-friendly pages. Same product universe; better discovery layer.",
          ],
        },
        {
          id: "find-product",
          title: "How to find a specific product",
          paragraphs: [
            "Use homepage or /browse search for brand + model keywords. If you already have a seller URL from an old sheet, you can still paste it into BoonBuy at checkout — this catalog helps you find candidates faster first.",
          ],
          links: [
            { href: "/browse", label: "Open browse/search" },
            { href: "/ai", label: "BoonBuy AI" },
          ],
        },
        {
          id: "mistakes",
          title: "Common spreadsheet mistakes",
          paragraphs: [
            "Trusting stale prices, skipping QC, shipping without a coupon, and sharing entire sheets instead of one product URL. Confirm live BoonBuy price and warehouse photos before you pay freight.",
          ],
          links: [
            { href: "/boonbuy-coupons", label: "Coupons" },
            { href: "/boonbuy-shipping", label: "Shipping" },
          ],
        },
      ],
      stepsTitle: "Best ways to search the spreadsheet catalog",
      steps: [
        {
          name: "Open browse or search",
          text: "Start at /browse or the homepage search with a brand or product keyword.",
        },
        {
          name: "Filter by brand or category",
          text: "Use brand and category hubs when you know the lane (shoes, jackets, bags).",
        },
        {
          name: "Check QC references",
          text: "Prefer finds with QC links for high-value items, then still request warehouse QC on BoonBuy.",
        },
        {
          name: "Open the direct buy link",
          text: "Checkout on BoonBuy with the catalog link — confirm live price and size before paying.",
        },
      ],
      dataTables: [
        {
          title: "Live spreadsheet category stats",
          headers: ["Category", "Products", "QC", "QC %", "Median", "Latest"],
          rows: stats.categoryTableRows,
        },
        {
          title: "Top brands in the spreadsheet",
          headers: ["Brand", "Products", "QC", "QC %", "Median", "Latest"],
          rows: stats.brandTableRows,
        },
        {
          title: "Spreadsheet intent → where to go",
          headers: ["You searched", "Use this"],
          rows: [
            [`boonbuy spreadsheet / ${SEO_YEAR}`, "This page + /browse"],
            ["best boonbuy spreadsheet", "This page (canonical)"],
            ["spreadsheet QC", "/boonbuy-qc + QC filters"],
            ["shoes / clothing spreadsheet", "/categories + this catalog"],
            ["shipping savings", "/boonbuy-coupons"],
          ],
        },
      ],
      faqs: [
        {
          question: "Is BoonBuy Finds the same as a BoonBuy spreadsheet?",
          answer:
            "Same product universe. BoonBuy Finds is the searchable spreadsheet alternative with product pages, filters, and direct buy links — not a replacement for your BoonBuy account.",
        },
        {
          question: `What is the best BoonBuy spreadsheet in ${SEO_YEAR}?`,
          answer: `For most buyers, the best “spreadsheet” experience is this live catalog (${stats.findCountLabel} finds, updated ${stats.lastUpdatedLabel}) rather than downloading a new Google Sheet every week.`,
        },
        {
          question: "How often is the BoonBuy spreadsheet updated?",
          answer: `The catalog last synced ${stats.syncTimestamp}. Check Latest Finds after syncs for new rows.`,
        },
        {
          question: "Does the spreadsheet include QC links?",
          answer: `Yes where available — ${stats.qcCountLabel} finds currently include QC reference links. Warehouse QC for your order still happens on BoonBuy.`,
        },
      ],
      relatedResources: related(
        "/boonbuy-finds",
        "/boonbuy-qc",
        "/boonbuy-coupons",
        "/boonbuy-invite-code",
        "/boonbuy-shipping",
        "/boonbuy-telegram"
      ),
      productPreview: { title: "Latest spreadsheet finds", kind: "latest", limit: 6 },
      productPreviews: [
        { title: "Trending spreadsheet finds", kind: "trending", limit: 6 },
        { title: "QC spreadsheet finds", kind: "qc", limit: 6 },
        { title: "Most saved", kind: "popular", limit: 6 },
        { title: "Under $50", kind: "budget", limit: 6 },
      ],
      schema: "collection",
    },

    "boonbuy-qc": {
      slug: "boonbuy-qc",
      path: "/boonbuy-qc",
      badge: "BoonBuy QC",
      breadcrumbLabel: "BoonBuy QC",
      title: `BoonBuy QC Photos ${SEO_YEAR} | Find QC Before You Buy`,
      metaDescription: `BoonBuy QC hub — ${stats.qcCountLabel} QC-linked finds (${stats.qcPercent}% coverage), brand QC coverage, newest QC finds, and how warehouse QC works before shipping.`,
      h1: `BoonBuy QC Photos ${SEO_YEAR}`,
      intro: `Find QC-linked BoonBuy products fast — ${stats.qcCountLabel} catalog listings with QC references (${stats.qcPercent}% of catalog listings), then still request warehouse QC on BoonBuy for your exact order.`,
      keywords: [
        "boonbuy qc",
        "boonbuy qc photos",
        "boonbuy quality check",
        "boonbuy warehouse qc",
        "how to check boonbuy qc",
      ],
      intentCluster: [
        "boonbuy qc",
        "boonbuy qc photos",
        "boonbuy quality check",
        "boonbuy qc finder",
        "boonbuy qc images",
        "boonbuy warehouse qc",
        "how to check boonbuy qc",
      ],
      directAnswer:
        "BoonBuy QC means checking warehouse photos of your exact item before international shipping. BoonBuy Finds also shows reference QC from other buyers so you can shortlist earlier — then still request warehouse QC on BoonBuy for your order.",
      keyFacts: [
        `${stats.qcCountLabel} catalog finds currently include QC reference links (${stats.qcPercent}% coverage)`,
        "Reference QC ≠ photos of your specific order",
        "Warehouse QC is requested after purchase in your BoonBuy account",
        "Approve or reject before the parcel leaves the warehouse",
      ],
      heroStatsKind: "qc",
      primaryCtas: [
        { href: "/boonbuy-qc", label: "Browse QC finds", primary: true },
        { href: "/browse?qc=1", label: "Search QC finds" },
        { href: "/boonbuy-warehouse", label: "Warehouse guide" },
        { href: "/boonbuy-spreadsheet", label: "Spreadsheet hub" },
      ],
      dataTables: [
        {
          title: "Top brands by QC",
          headers: ["Brand", "Products", "QC", "QC %", "Median", "Latest"],
          rows: stats.brandQcTableRows,
        },
        {
          title: "Top categories by QC",
          headers: ["Category", "Products", "QC", "QC %", "Median", "Latest"],
          rows: stats.categoryTableRows,
        },
      ],
      sections: [
        {
          id: "what-are-qc",
          title: "What are BoonBuy QC photos?",
          paragraphs: [
            "QC (quality control) photos are images used to judge whether a product looks acceptable before you commit to international freight. On agent platforms, the critical photos are taken at the warehouse for your exact item.",
          ],
        },
        {
          id: "how-qc-works",
          title: "How BoonBuy QC works",
          paragraphs: [
            "You order through BoonBuy → the seller ships to the warehouse → you request or receive QC photos → you approve, exchange, or return while goods are still domestic → then you build a parcel and ship.",
          ],
        },
        {
          id: "where-from",
          title: "Where QC photos come from",
          paragraphs: [
            "Reference QC on BoonBuy Finds may come from community albums or prior buyer threads linked on a find. Warehouse QC comes from BoonBuy staff photographing your purchased item. Do not confuse the two.",
          ],
        },
        {
          id: "find-on-site",
          title: "How to find QC photos on BoonBuy Finds",
          paragraphs: [
            "Use Top QC Finds, collections with QC photos linked, and product pages that show a QC link. Prefer QC-linked rows for sneakers, bags, and outerwear.",
          ],
          links: [
            { href: "/boonbuy-qc", label: "Top QC finds" },
          ],
        },
        {
          id: "inspect",
          title: "What to inspect in QC photos",
          paragraphs: [
            "Look for logo placement, stitching, color under normal lighting, shape/silhouette, and hardware. Compare to retail references when available. If unsure, do not approve.",
          ],
        },
        {
          id: "shoes-qc",
          title: "Shoes QC",
          paragraphs: [
            "Check toebox shape, heel tab, sole pattern, stitching neatness, and size tags. Ask for extra angles if the first album is incomplete.",
          ],
          links: [{ href: "/categories/shoes", label: "Shoe finds" }],
        },
        {
          id: "clothing-qc",
          title: "Clothing QC",
          paragraphs: [
            "Inspect print/embroidery alignment, zipper quality, cuff/hem stitching, and color. Measure against size charts in centimeters before approving.",
          ],
        },
        {
          id: "bags-qc",
          title: "Bags & accessories QC",
          paragraphs: [
            "Verify hardware engraving, lining, corners, strap stitching, and logo symmetry. Accessories are small but easy to reject early if details are wrong.",
          ],
          links: [{ href: "/categories/bags", label: "Bag finds" }],
        },
        {
          id: "warehouse-qc",
          title: "Warehouse QC",
          paragraphs: [
            "Warehouse QC is your main protection window. Once a parcel ships internationally, returns are rarely economical. See the warehouse hub for storage and parcel timing context.",
          ],
          links: [{ href: "/boonbuy-warehouse", label: "BoonBuy warehouse" }],
        },
        {
          id: "cannot-tell",
          title: "What QC photos cannot tell you",
          paragraphs: [
            "Photos cannot fully prove materials longevity, exact retail hand-feel, or future seller restock consistency. QC reduces risk; it does not eliminate it.",
          ],
        },
        {
          id: "when-to-reject",
          title: "When should I reject?",
          paragraphs: [
            "Reject when the photos show a wrong item, the wrong color, a different size, obvious damage, or a logo/shape that does not match the listing. Ask for a missing angle before you approve shoes, bags, or printed clothing.",
            "Do not reject only because a photo cannot prove how the fabric will feel. Reference QC on this site is not a photo of your parcel — warehouse QC on BoonBuy is the set that decides the order.",
          ],
        },
        {
          id: "mistakes",
          title: "QC mistakes to avoid",
          paragraphs: [
            "Approving too fast, ignoring size charts, relying only on reference QC, and waiting until after international shipping to complain.",
          ],
        },
      ],
      faqs: [
        {
          question: "Do I need a BoonBuy account for QC?",
          answer:
            "You can view reference QC on BoonBuy Finds without an account. Warehouse QC for your orders requires a BoonBuy account after purchase.",
        },
        {
          question: "Are QC photos guaranteed on every find?",
          answer:
            "No. Reference QC availability varies. Warehouse QC is requested per order after the item arrives at the warehouse.",
        },
        {
          question: "What is the difference between reference QC and warehouse QC?",
          answer:
            "Reference QC shows examples from other buyers or batches. Warehouse QC shows your exact purchased item before you ship.",
        },
      ],
      relatedResources: related(
        "/boonbuy-spreadsheet",
        "/boonbuy-warehouse",
        "/boonbuy-shipping",
        "/boonbuy-finds",
        "/boonbuy-coupons",
        "/boonbuy"
      ),
      productPreview: { title: "Newest QC finds", kind: "qc", limit: 6 },
      productPreviews: [
        { title: "Popular QC finds", kind: "popular", limit: 6 },
        { title: "Trending finds with QC context", kind: "trending", limit: 6 },
      ],
      schema: "collection",
    },

    "boonbuy-shipping": {
      slug: "boonbuy-shipping",
      path: "/boonbuy-shipping",
      badge: "BoonBuy shipping",
      breadcrumbLabel: "BoonBuy Shipping",
      title: `BoonBuy Shipping ${SEO_YEAR} | Cost, Weight Calculator & Lines`,
      metaDescription:
        "How BoonBuy shipping works: what sets the cost, a parcel weight calculator, shipping lines, haul tips and the new-user coupon. No invented prices.",
      h1: `BoonBuy Shipping Guide ${SEO_YEAR}`,
      intro:
        "BoonBuy shipping cost and lines explained — how freight works after warehouse QC, what changes the quote, and where the shipping coupon fits. No invented fees or delivery dates.",
      keywords: [
        "boonbuy shipping",
        "boonbuy shipping cost",
        "boonbuy shipping time",
        "boonbuy international shipping",
        "boonbuy shipping lines",
        "boonbuy shipping calculator",
        "boonbuy haul",
      ],
      intentCluster: [
        "boonbuy shipping",
        "boonbuy shipping cost",
        "boonbuy shipping time",
        "how boonbuy shipping works",
        "boonbuy international shipping",
        "boonbuy parcel shipping",
        "boonbuy shipping lines",
      ],
      directAnswer:
        "BoonBuy shipping is the international freight stage after warehouse QC: you build a parcel, choose a line, declare contents, and pay freight based on weight, volume, destination, and live quotes — not a single published global price.",
      keyFacts: [
        "Item prices on finds do not include international freight",
        "Quotes appear in your BoonBuy account when you submit a parcel",
        "Volumetric weight can make bulky jackets cost more than heavy shoes",
        `Shipping coupons (up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% for eligible new accounts via invite ${BOONBUY_INVITE_CODE}) can reduce freight when active`,
      ],
      heroStatsKind: "default",
      primaryCtas: [
        { href: "/boonbuy-coupons", label: "Shipping coupon", primary: true },
        { href: "/boonbuy-warehouse", label: "Warehouse process" },
      ],
      sections: [
        {
          id: "how-works",
          title: "How BoonBuy shipping works",
          paragraphs: [
            "After you approve QC, items stay in the warehouse until you create a parcel. You select a shipping line, declare contents/value, pay freight, then track outbound.",
          ],
        },
        {
          id: "process",
          title: "Warehouse → parcel → shipping",
          paragraphs: [
            "Seller → BoonBuy warehouse → QC → parcel build → line selection → payment → international transit → local delivery. Missing QC approval is the most common reason parcels stall.",
          ],
          links: [
            { href: "/boonbuy-warehouse", label: "Warehouse" },
            { href: "/boonbuy-qc", label: "QC" },
          ],
        },
        {
          id: "cost-factors",
          title: "What affects shipping cost",
          paragraphs: [
            "Actual weight, volumetric (dimensional) weight, shipping line, destination country, insurance/options, and any active coupon. There is no honest single “BoonBuy shipping cost” number that fits every haul.",
          ],
        },
        {
          id: "volumetric",
          title: "Weight vs volumetric weight",
          paragraphs: [
            "Carriers often bill the higher of actual vs volumetric weight. Puffer jackets and shoe boxes can price like multiple dense items. Ask for rehearsal/repack estimates in BoonBuy when available for large hauls.",
          ],
        },
        {
          id: "lines",
          title: "Shipping lines",
          paragraphs: [
            "Economy, express, and tax-inclusive style routes differ in speed, tracking, and price per kilo. Availability depends on destination and item type — confirm inside the live quote tool.",
          ],
        },
        {
          id: "times",
          title: "Estimated shipping times",
          paragraphs: [
            "BoonBuy Finds does not publish fixed global ETAs. Economy can take multiple weeks; express is usually faster and costlier. Use the estimate shown for your chosen line and country in BoonBuy.",
          ],
        },
        {
          id: "coupons",
          title: "Shipping coupons",
          paragraphs: [
            `New BoonBuy accounts get a shipping coupon pack at sign-up, including a ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping coupon. Signing up with the BoonBuy Finds invite (${BOONBUY_INVITE_CODE}) supports this site. Confirm live terms on BoonBuy before you rely on any percentage.`,
          ],
          links: [
            { href: "/boonbuy-coupons", label: "Shipping coupon page" },
          ],
        },
        {
          id: "reduce-cost",
          title: "How to reduce shipping cost",
          paragraphs: [
            "Consolidate items, remove excess packaging when safe, compare lines, claim a valid shipping coupon, and avoid shipping one item at a time.",
          ],
        },
        {
          id: "mistakes",
          title: "Common shipping mistakes",
          paragraphs: [
            "Ignoring volumetric weight, under-declaring high-risk goods, shipping before QC approval, and assuming blog “average prices” beat your live quote.",
          ],
        },
      ],
      faqs: [
        {
          question: "Is there a BoonBuy shipping calculator?",
          answer:
            "BoonBuy quotes freight live for each line when you submit a parcel. The weight calculator on this page shows what you will be charged for: the higher of real weight and volumetric weight (length × width × height ÷ 5000 or 6000). It does not show prices.",
        },
        {
          question: "How much does BoonBuy shipping cost?",
          answer:
            "It depends on weight, volume, line, destination, and coupons. Use the live parcel quote in your BoonBuy account — not a guessed blog number.",
        },
        {
          question: "How long does BoonBuy shipping take?",
          answer:
            "It varies by line and country. Check the estimate for your selected route in BoonBuy; we do not invent a single worldwide delivery time.",
        },
        {
          question: "Does BoonBuy ship internationally?",
          answer:
            "Yes — BoonBuy offers international lines to many countries, subject to line restrictions and item rules. Confirm support for your destination in the quote tool.",
        },
      ],
      relatedResources: related(
        "/boonbuy-coupons",
        "/boonbuy-warehouse",
        "/boonbuy-qc",
        "/boonbuy-spreadsheet",
        "/boonbuy-review",
        "/boonbuy"
      ),
      schema: "article",
    },

    "boonbuy-finds": {
      slug: "boonbuy-finds",
      path: "/boonbuy-finds",
      badge: "BoonBuy Finds",
      breadcrumbLabel: "BoonBuy Finds",
      title: `BoonBuy Finds ${SEO_YEAR} | ${stats.findCountLabel} Products by Brand & Category`,
      metaDescription: `Browse ${stats.findCountLabel} BoonBuy finds by brand and category, ${stats.qcCountLabel} with QC photos, plus trending and newest picks. Every product has a direct BoonBuy link.`,
      h1: `BoonBuy Finds ${SEO_YEAR}`,
      intro: `Live BoonBuy product discovery — ${stats.findCountLabel} catalog listings, ${stats.qcCountLabel} QC references, updated ${stats.lastUpdatedLabel}. Search first; the guide content is below.`,
      keywords: [
        "boonbuy finds",
        "best boonbuy finds",
        "boonbuy product finds",
        "boonbuy clothing finds",
        "boonbuy shoe finds",
        `boonbuy finds ${SEO_YEAR}`,
      ],
      intentCluster: [
        "boonbuy finds",
        "best boonbuy finds",
        "boonbuy product finds",
        "boonbuy clothing finds",
        "boonbuy shoe finds",
        "boonbuy reps",
        `boonbuy finds ${SEO_YEAR}`,
      ],
      directAnswer: `BoonBuy Finds is the searchable discovery catalog for BoonBuy shoppers — ${stats.findCountLabel} catalog listings, ${stats.qcCountLabel} QC-linked rows, brand/category directories, and direct checkout links. Updated ${stats.lastUpdatedLabel}.`,
      keyFacts: [
        `${stats.findCountLabel} active finds`,
        `${stats.brandCountLabel} indexable brands · ${stats.categoryCountLabel} categories`,
        "Trending + latest discovery rails",
        "Pairs with spreadsheet, QC, coupons, and Telegram hubs",
      ],
      heroStatsKind: "finds",
      catalogSearch: true,
      primaryCtas: [
        { href: "/browse", label: "Search finds", primary: true },
        { href: "/trending", label: "Trending" },
        { href: "/latest-finds", label: "New finds" },
        { href: "/brands", label: "Brands" },
        { href: "/categories", label: "Categories" },
        { href: "/boonbuy-qc", label: "QC finds" },
        { href: "/best-budget-finds", label: "Budget finds" },
      ],
      sections: [
        {
          id: "what-are-finds",
          title: "What are BoonBuy finds?",
          paragraphs: [
            "“Finds” are curated product listings from Weidian/Taobao-style sources presented with photos, context, and agent checkout links so you can research before you buy on BoonBuy.",
          ],
        },
        {
          id: "how-to-browse",
          title: "How to browse BoonBuy finds",
          paragraphs: [
            "Use search/browse for keywords, brand hubs for Nike/Jordan/Moncler-style lanes, category hubs for shoes/jackets/bags, and trending/latest for freshness.",
          ],
        },
        {
          id: "best-finds",
          title: "Best BoonBuy finds (without thin duplicate pages)",
          paragraphs: [
            "“Best” is contextual — start with trending, editor-style rails, QC-linked products, and brand hubs. This page owns best-finds intent; we do not keep a separate thin /best-boonbuy-finds doorway.",
          ],
          links: [
            { href: "/trending", label: "Trending" },
            { href: "/boonbuy-qc", label: "Top QC" },
          ],
        },
        {
          id: "clothing-shoes",
          title: "Clothing finds & shoe finds",
          paragraphs: [
            "Jump into category directories for apparel and footwear instead of keyword-only pages. Pair with QC guidance before shipping sneakers or outerwear.",
          ],
          links: [
            { href: "/categories/shoes", label: "Shoes" },
            { href: "/categories/hoodies-and-pants", label: "Hoodies" },
            { href: "/categories/coats-and-jackets", label: "Jackets" },
          ],
        },
        {
          id: "after-you-pick",
          title: "After you pick a find",
          paragraphs: [
            "Open the BoonBuy link, confirm live price/size, request warehouse QC, then ship with a coupon when eligible. Discovery here; fulfillment on BoonBuy.",
          ],
          links: [
            { href: "/boonbuy-qc", label: "QC" },
            { href: "/boonbuy-coupons", label: "Coupons" },
            { href: "/boonbuy-shipping", label: "Shipping" },
          ],
        },
      ],
      faqs: [
        {
          question: "What is BoonBuy Finds?",
          answer:
            "An independent searchable catalog for BoonBuy shoppers — products, QC references, spreadsheet-style discovery, coupons, and direct checkout links.",
        },
        {
          question: "Are BoonBuy finds the same as a spreadsheet?",
          answer:
            "They share the same product universe. This hub is discovery-first; /boonbuy-spreadsheet explains the spreadsheet framing in more depth.",
        },
        {
          question: "How many BoonBuy finds are there?",
          answer: `The live catalog currently indexes ${stats.findCountLabel} finds (updated ${stats.lastUpdatedLabel}).`,
        },
      ],
      relatedResources: related(
        "/boonbuy-spreadsheet",
        "/boonbuy-qc",
        "/boonbuy-coupons",
        "/boonbuy-invite-code",
        "/boonbuy-shipping",
        "/boonbuy"
      ),
      productPreview: { title: "Trending finds", kind: "trending", limit: 6 },
      productPreviews: [
        { title: "Latest finds", kind: "latest", limit: 6 },
        { title: "QC finds", kind: "qc", limit: 6 },
        { title: "Popular finds", kind: "popular", limit: 6 },
      ],
      dataTables: [
        {
          title: "Catalog by category",
          headers: ["Category", "Products", "QC", "QC %", "Median", "Latest"],
          rows: stats.categoryTableRows,
        },
      ],
      schema: "collection",
    },

    "boonbuy-review": {
      slug: "boonbuy-review",
      path: "/boonbuy-review",
      badge: "BoonBuy review",
      breadcrumbLabel: "BoonBuy Review",
      title: `BoonBuy Review ${SEO_YEAR} | Is BoonBuy Legit? QC, Shipping & Risks`,
      metaDescription:
        "Is BoonBuy legit, safe or a scam? An independent BoonBuy review: how the agent works, QC, shipping, payments, risks and fake-site warnings. No fake ratings.",
      h1: `BoonBuy Review ${SEO_YEAR}: Is BoonBuy Legit?`,
      intro:
        "A factual BoonBuy agent review for shoppers comparing features, QC, shipping, and risk — without fabricated testimonials or star ratings.",
      keywords: [
        "boonbuy review",
        "boonbuy reviews",
        "boonbuy agent review",
        "is boonbuy good",
        `boonbuy review ${SEO_YEAR}`,
        "is boonbuy legit",
        "is boonbuy safe",
        "is boonbuy scam",
        "boonbuy trustworthy",
        "is boonbuy betrouwbaar",
        "boonbuy fiable",
        "boonbuy erfahrungen",
      ],
      intentCluster: [
        "boonbuy review",
        "boonbuy reviews",
        "boonbuy agent review",
        "is boonbuy good",
        `boonbuy review ${SEO_YEAR}`,
        "is boonbuy legit",
        "is boonbuy safe",
        "is boonbuy scam",
        "boonbuy trustworthy",
      ],
      directAnswer:
        "BoonBuy is a China shopping agent: you order Weidian/Taobao-style links into a warehouse, review QC, then ship internationally. Whether it is “good” depends on fees, shipping to your country, and how carefully you QC — use live BoonBuy terms, not hype.",
      keyFacts: [
        "Agent model: buy → warehouse → QC → parcel → ship",
        "BoonBuy Finds is an independent discovery catalog, not the agent itself",
        "No invented star ratings or fake user testimonials on this page",
        "Impersonation sites and fake coupon pages exist — check URLs",
      ],
      primaryCtas: [
        { href: "/boonbuy", label: "What is BoonBuy", primary: true },
        { href: "/boonbuy-qc", label: "QC safety net" },
        { href: "/boonbuy-finds", label: "Browse finds" },
      ],
      sections: [
        {
          id: "direct",
          title: "Is BoonBuy legit?",
          paragraphs: [
            "“Legit” in this niche usually means: is this a functioning agent with real warehouses and payouts, or a pure scam site? BoonBuy presents as a standard shopping-agent service. You should still verify domains, read live terms, and use QC — legitimacy of the platform model is not a guarantee of every seller’s product.",
          ],
        },
        {
          id: "verify",
          title: "What users should verify",
          paragraphs: [
            "Official domain spelling, HTTPS, account emails, coupon URLs that match known hubs, and that support never asks for your password via Telegram DMs.",
          ],
        },
        {
          id: "risks",
          title: "Common risks when buying through agents",
          paragraphs: [
            "Bad batches, wrong sizes, restricted goods, customs, storage fees if you wait too long, and phishing clones of coupon pages.",
          ],
        },
        {
          id: "reduce-risk",
          title: "How to reduce risk",
          paragraphs: [
            "Research finds, use QC, consolidate carefully, declare honestly, start with smaller hauls, and bookmark official URLs.",
          ],
        },
        {
          id: "impersonation",
          title: "Official URLs / impersonation warning",
          paragraphs: [
            "Prefer boonbuy.com for the agent and boonbuyfinds.net for this catalog. Be wary of lookalike domains and unsolicited “coupon agents.”",
          ],
          links: [
            { href: "https://boonbuy.com", label: "Official BoonBuy", external: true },
            { href: "/boonbuy-coupons", label: "Our coupon hub" },
          ],
        },
        {
          id: "what-is",
          title: "What BoonBuy is",
          paragraphs: [
            "BoonBuy (boonbuy.com) is a shopping agent for China marketplaces. You do not need a local marketplace account for every seller — the agent purchases, stores, and ships for you.",
          ],
        },
        {
          id: "ordering",
          title: "How ordering works",
          paragraphs: [
            "Paste a product link or use a verified find link → pay item cost into warehouse → wait for arrival/QC → approve → consolidate → pay freight.",
          ],
        },
        {
          id: "features",
          title: "Main features",
          paragraphs: [
            "Warehouse storage, QC photos, parcel consolidation, international lines, and wallet/top-up style payments are the core loop. Exact menus change — confirm in your account UI.",
          ],
        },
        {
          id: "qc-warehouse-shipping",
          title: "QC, warehouse & shipping",
          paragraphs: [
            "QC and warehouse storage are why agents exist. Shipping is priced per parcel. See dedicated hubs for depth rather than repeating every fee table here.",
          ],
          links: [
            { href: "/boonbuy-qc", label: "QC" },
            { href: "/boonbuy-warehouse", label: "Warehouse" },
            { href: "/boonbuy-shipping", label: "Shipping" },
          ],
        },
        {
          id: "payments-coupons",
          title: "Payments & coupons",
          paragraphs: [
            `Payments are typically wallet top-ups plus separate freight payment. Coupons often target shipping for new users (invite ${BOONBUY_INVITE_CODE} via BoonBuy Finds when active).`,
          ],
          links: [
            { href: "/boonbuy-payment", label: "Payment guide" },
            { href: "/boonbuy-coupons", label: "Coupons" },
          ],
        },
        {
          id: "strengths",
          title: "What BoonBuy does well",
          paragraphs: [
            "Familiar agent workflow, QC before international shipping, and consolidation. Pairing with BoonBuy Finds helps research products before you spend.",
          ],
        },
        {
          id: "limits",
          title: "Limitations / things users should know",
          paragraphs: [
            "Freight can dominate haul cost. Spreadsheet prices lag. Restricted items and country rules apply. Customer support quality varies by ticket — document QC issues clearly.",
          ],
        },
        {
          id: "who-suits",
          title: "Who BoonBuy may suit",
          paragraphs: [
            "Buyers comfortable with agent workflows who want warehouse QC and international shipping. Less ideal if you need Amazon-like one-click retail with free returns.",
          ],
        },
        {
          id: "finds-fit",
          title: "How BoonBuy Finds fits in",
          paragraphs: [
            "BoonBuy Finds is independent discovery: catalog, coupons, guides, Telegram. Checkout and warehouse operations stay on BoonBuy.",
          ],
          links: [{ href: "/boonbuy-finds", label: "Finds hub" }],
        },
      ],
      table: {
        title: "Review snapshot",
        headers: ["Area", "Takeaway"],
        rows: [
          ["Discovery", "Stronger with BoonBuy Finds catalog"],
          ["QC", "Core advantage vs blind international retail"],
          ["Shipping", "Quote live; coupons may help new users"],
          ["Risk", "Agent + customs + seller variance still apply"],
        ],
      },
      faqs: [
        {
          question: "Is BoonBuy betrouwbaar?",
          answer:
            "BoonBuy is een echte inkoopagent: je bestelt via boonbuy.com, je artikelen komen in het magazijn van BoonBuy en je controleert ze (QC) voordat je de verzending betaalt. Zoals bij elke agent hangt het resultaat af van de verkoper, je QC-controle en de douane in je land. Gebruik alleen boonbuy.com en betaal nooit aan iemand die zich voordoet als support.",
        },
        {
          question: "BoonBuy est-il fiable ?",
          answer:
            "BoonBuy est un vrai agent d'achat : vous commandez sur boonbuy.com, vos articles arrivent à l'entrepôt de BoonBuy et vous les vérifiez (QC) avant de payer l'expédition. Comme avec tout agent, le résultat dépend du vendeur, de votre contrôle QC et de la douane de votre pays. Utilisez uniquement boonbuy.com et ne payez jamais une personne qui se présente comme le support.",
        },
        {
          question: "BoonBuy Erfahrungen: Ist BoonBuy seriös?",
          answer:
            "BoonBuy ist ein echter Einkaufsagent: Du bestellst über boonbuy.com, deine Artikel kommen ins Lager von BoonBuy und du prüfst sie (QC), bevor du den Versand bezahlst. Wie bei jedem Agenten hängt das Ergebnis vom Verkäufer, deiner QC-Prüfung und dem Zoll in deinem Land ab. Nutze nur boonbuy.com und zahle nie an Personen, die sich als Support ausgeben.",
        },
        {
          question: `Is BoonBuy good in ${SEO_YEAR}?`,
          answer:
            "It can be a solid agent if shipping to your country is reasonable and you QC carefully. Compare live fees and lines — do not rely on outdated screenshots.",
        },
        {
          question: "Does this review include star ratings?",
          answer:
            "No. We do not invent ratings or testimonials. We describe the workflow and link to deeper guides.",
        },
        {
          question: "Is BoonBuy a scam?",
          answer:
            "BoonBuy functions as a shopping agent with warehouse QC. Scam risk more often comes from phishing clones, bad sellers, or skipping QC — verify official domains and processes.",
        },
        {
          question: "Is BoonBuy safe?",
          answer:
            "Safer when you QC, use official payment flows, and understand customs/freight risk. No agent purchase is risk-free.",
        },
        {
          question: "Can I trust BoonBuy coupons from social media?",
          answer:
            "Only if they match verified hubs like /boonbuy-coupons. Random screenshots and DMs are frequently outdated or malicious.",
        },
      ],
      relatedResources: related(
        "/boonbuy",
        "/boonbuy-payment",
        "/boonbuy-shipping",
        "/boonbuy-qc",
        "/boonbuy-coupons",
        "/boonbuy-finds"
      ),
      schema: "article",
    },

    "is-boonbuy-legit": {
      slug: "is-boonbuy-legit",
      path: "/is-boonbuy-legit",
      badge: "Trust & safety",
      breadcrumbLabel: "Is BoonBuy Legit?",
      title: "Is BoonBuy Legit? Safe, Scam Risks & How to Verify | BoonBuy Finds",
      metaDescription:
        "Is BoonBuy legit or a scam? Direct answer on the agent model, payments, warehouse QC, shipping risks, impersonation warnings, and how to reduce risk — careful factual wording.",
      h1: "Is BoonBuy Legit?",
      intro:
        "Direct trust questions — is BoonBuy safe, scam, or trustworthy — deserve a careful answer, not a promo page.",
      keywords: [
        "is boonbuy legit",
        "is boonbuy safe",
        "is boonbuy scam",
        "can i trust boonbuy",
        "boonbuy trustworthy",
      ],
      intentCluster: [
        "is boonbuy legit",
        "is boonbuy safe",
        "is boonbuy scam",
        "can i trust boonbuy",
        "boonbuy trustworthy",
      ],
      directAnswer:
        "BoonBuy operates as a shopping agent with warehouse QC and international shipping — a real agent model used across the China-buying ecosystem. That does not mean zero risk: seller quality, customs, fees, and phishing clones still matter. Verify you are on official domains and QC before you ship.",
      keyFacts: [
        "Agent shopping always carries marketplace + freight + customs risk",
        "Warehouse QC is the main control before international shipping",
        "Impersonation sites and fake coupon pages exist — check URLs",
        "BoonBuy Finds is independent discovery (boonbuyfinds.net), not boonbuy.com",
      ],
      primaryCtas: [
        { href: "/boonbuy-review", label: "BoonBuy review", primary: true },
        { href: "/boonbuy-qc", label: "QC safety net" },
        { href: "/boonbuy", label: "What BoonBuy is" },
      ],
      sections: [
        {
          id: "direct",
          title: "Direct answer",
          paragraphs: [
            "“Legit” in this niche usually means: is this a functioning agent with real warehouses and payouts, or a pure scam site? BoonBuy presents as a standard shopping-agent service. You should still verify domains, read live terms, and use QC — legitimacy of the platform model is not a guarantee of every seller’s product.",
          ],
        },
        {
          id: "what-is",
          title: "What BoonBuy is",
          paragraphs: [
            "A middleman that buys from China marketplaces, stores goods, offers QC photos, and ships abroad. You pay the agent; the agent pays sellers.",
          ],
        },
        {
          id: "agent-model",
          title: "How the agent model works",
          paragraphs: [
            "Link → purchase → warehouse → QC → parcel → freight. Understanding this loop prevents scam-panic when waiting for warehouse photos.",
          ],
        },
        {
          id: "payments",
          title: "Payments",
          paragraphs: [
            "Use official BoonBuy payment flows only. Never send money to individuals claiming to be “BoonBuy support” on social apps.",
          ],
          links: [{ href: "/boonbuy-payment", label: "Payment guide" }],
        },
        {
          id: "warehouse-qc",
          title: "Warehouse / QC process",
          paragraphs: [
            "QC photos are your evidence window. Reject issues before international shipping whenever possible.",
          ],
          links: [
            { href: "/boonbuy-qc", label: "QC" },
            { href: "/boonbuy-warehouse", label: "Warehouse" },
          ],
        },
        {
          id: "shipping",
          title: "Shipping",
          paragraphs: [
            "Freight delays and customs seizures can happen with any agent. That is operational risk, not automatically “scam.”",
          ],
          links: [{ href: "/boonbuy-shipping", label: "Shipping" }],
        },
        {
          id: "verify",
          title: "What users should verify",
          paragraphs: [
            "Official domain spelling, HTTPS, account emails, coupon URLs that match known hubs, and that support never asks for your password via Telegram DMs.",
          ],
        },
        {
          id: "risks",
          title: "Common risks when buying through agents",
          paragraphs: [
            "Bad batches, wrong sizes, restricted goods, customs, storage fees if you wait too long, and phishing clones of coupon pages.",
          ],
        },
        {
          id: "reduce-risk",
          title: "How to reduce risk",
          paragraphs: [
            "Research finds, use QC, consolidate carefully, declare honestly, start with smaller hauls, and bookmark official URLs.",
          ],
        },
        {
          id: "impersonation",
          title: "Official URLs / impersonation warning",
          paragraphs: [
            "Prefer boonbuy.com for the agent and boonbuyfinds.net for this catalog. Be wary of lookalike domains and unsolicited “coupon agents.”",
          ],
          links: [
            { href: "https://boonbuy.com", label: "Official BoonBuy", external: true },
            { href: "/boonbuy-coupons", label: "Our coupon hub" },
          ],
        },
      ],
      faqs: [
        {
          question: "Is BoonBuy a scam?",
          answer:
            "BoonBuy functions as a shopping agent with warehouse QC. Scam risk more often comes from phishing clones, bad sellers, or skipping QC — verify official domains and processes.",
        },
        {
          question: "Is BoonBuy safe?",
          answer:
            "Safer when you QC, use official payment flows, and understand customs/freight risk. No agent purchase is risk-free.",
        },
        {
          question: "Can I trust BoonBuy coupons from social media?",
          answer:
            "Only if they match verified hubs like /boonbuy-coupons. Random screenshots and DMs are frequently outdated or malicious.",
        },
      ],
      relatedResources: related(
        "/boonbuy-review",
        "/boonbuy",
        "/boonbuy-qc",
        "/boonbuy-payment",
        "/boonbuy-coupons",
        "/boonbuy-shipping"
      ),
      schema: "article",
    },

    "boonbuy-telegram": {
      slug: "boonbuy-telegram",
      path: "/boonbuy-telegram",
      badge: "Telegram",
      breadcrumbLabel: "BoonBuy Telegram",
      title: `BoonBuy Telegram | Join BoonBuy Finds Channel ${SEO_YEAR}`,
      metaDescription:
        "Join BoonBuy Telegram (@RNFinds) for daily finds, QC photos, spreadsheet updates and price drops, then search every find with direct BoonBuy links.",
      h1: "BoonBuy Telegram",
      intro:
        "BoonBuy Telegram, BoonBuy Finds Telegram, and spreadsheet Telegram updates — join first, then read how the channel fits the catalog.",
      keywords: [
        "boonbuy telegram",
        "boonbuy telegram group",
        "boonbuy finds telegram",
        "boonbuy spreadsheet telegram",
      ],
      intentCluster: [
        "boonbuy telegram",
        "boonbuy telegram group",
        "boonbuy finds telegram",
        "boonbuy spreadsheet telegram",
      ],
      directAnswer:
        "Join the BoonBuy Finds Telegram (@RNFinds) for daily finds, QC alerts, spreadsheet-style updates, and price-drop discussion — then use this site to search and open direct checkout links.",
      keyFacts: [
        "Our handle: @RNFinds",
        "Use the Join Telegram button — avoid impersonators",
        "Telegram for speed · BoonBuy Finds for search",
        "Pinned messages often cover coupons and hubs",
      ],
      primaryCtas: [
        { href: SOCIAL_LINKS.telegram, label: "Join @RNFinds on Telegram", external: true, primary: true },
        { href: "/boonbuy-spreadsheet", label: "Spreadsheet hub" },
        { href: "/latest-finds", label: "Latest finds" },
      ],
      telegramCta: true,
      sections: [
        {
          id: "what-posted",
          title: "What gets posted",
          paragraphs: [
            "Daily finds, QC discussion, spreadsheet-style drops, coupon reminders when relevant, and links back to catalog pages.",
          ],
        },
        {
          id: "finds-qc-sheet",
          title: "Finds, QC updates & spreadsheet updates",
          paragraphs: [
            "Think of Telegram as the alert layer. When a post links a product, open it on BoonBuy Finds for photos, filters, and the direct buy button.",
          ],
          links: [
            { href: "/boonbuy-finds", label: "Finds" },
            { href: "/boonbuy-qc", label: "QC" },
            { href: "/boonbuy-spreadsheet", label: "Spreadsheet" },
          ],
        },
        {
          id: "price-drops",
          title: "Price drops",
          paragraphs: [
            "Community posts may flag price changes — always confirm the live BoonBuy price before paying. Screenshots go stale.",
          ],
        },
        {
          id: "related",
          title: "How Telegram relates to BoonBuy Finds",
          paragraphs: [
            "Three layers: Telegram alerts, website search/QC/coupons, BoonBuy checkout. Power users bounce between all three.",
          ],
        },
      ],
      faqs: [
        {
          question: "What is the BoonBuy Telegram handle?",
          answer:
            "The BoonBuy Finds channel is @RNFinds. Use the Join Telegram button on this page to avoid fakes.",
        },
        {
          question: "Is Telegram a replacement for the spreadsheet?",
          answer:
            "No. Telegram is for speed/alerts. /boonbuy-spreadsheet and /browse are for searchable catalog discovery.",
        },
      ],
      relatedResources: related(
        "/boonbuy-spreadsheet",
        "/boonbuy-finds",
        "/boonbuy-qc",
        "/boonbuy-coupons",
        "/latest-finds",
        "/boonbuy"
      ),
      schema: "webpage",
    },

    "boonbuy-warehouse": {
      slug: "boonbuy-warehouse",
      path: "/boonbuy-warehouse",
      badge: "BoonBuy warehouse",
      breadcrumbLabel: "BoonBuy Warehouse",
      title: `BoonBuy Warehouse ${SEO_YEAR} | Arrival, QC, Storage & Parcels`,
      metaDescription:
        "How the BoonBuy warehouse works — seller shipping in, arrival, QC inspection, storage, parcel creation, consolidation, and shipping out. No invented timeframes.",
      h1: "BoonBuy Warehouse – How It Works",
      intro:
        "BoonBuy warehouse questions (arrival, QC, storage, parcel timing) explained carefully — only processes we can describe without inventing SLAs.",
      keywords: [
        "boonbuy warehouse",
        "boonbuy warehouse time",
        "how boonbuy warehouse works",
        "boonbuy warehouse qc",
      ],
      intentCluster: [
        "boonbuy warehouse",
        "boonbuy warehouse time",
        "how boonbuy warehouse works",
        "boonbuy warehouse qc",
      ],
      directAnswer:
        "The BoonBuy warehouse receives seller shipments, enables QC photos, stores items, and prepares consolidated parcels for international shipping. Exact arrival/storage timeframes vary — check your order timeline in BoonBuy rather than blog guesses.",
      keyFacts: [
        "Warehouse is the hub between sellers and international freight",
        "QC happens here before you should ship",
        "Storage may incur fees if you wait too long — confirm live policy in-app",
        "Returns/exchanges are most practical before international shipping",
      ],
      primaryCtas: [
        { href: "/boonbuy-qc", label: "Warehouse QC guide", primary: true },
        { href: "/boonbuy-shipping", label: "Shipping next step" },
        { href: "/boonbuy-returns", label: "Returns timing" },
      ],
      sections: [
        {
          id: "what-is",
          title: "What is the BoonBuy warehouse?",
          paragraphs: [
            "A fulfillment hub in China where agent-purchased items arrive, get photographed, stored, and packed for overseas shipping.",
          ],
        },
        {
          id: "after-seller",
          title: "What happens after the seller ships",
          paragraphs: [
            "Domestic transit to the warehouse occurs first. Status updates appear in your BoonBuy order timeline when scanning events are available.",
          ],
        },
        {
          id: "arrival",
          title: "Warehouse arrival",
          paragraphs: [
            "Arrival means the warehouse has received the parcel from the seller. Only then can detailed QC albums be produced for your item.",
          ],
        },
        {
          id: "qc",
          title: "QC inspection",
          paragraphs: [
            "Request/review photos, then approve or open an exchange/return path while goods remain domestic.",
          ],
          links: [{ href: "/boonbuy-qc", label: "QC hub" }],
        },
        {
          id: "storage",
          title: "Storage",
          paragraphs: [
            "Items can wait while you build a haul. Storage rules and fees are account/policy-specific — read the live BoonBuy notices rather than assuming free unlimited storage.",
          ],
        },
        {
          id: "parcel",
          title: "Parcel creation & consolidation",
          paragraphs: [
            "Select stored items, choose packaging/options, and submit a parcel. Consolidation usually beats shipping single-item boxes internationally.",
          ],
        },
        {
          id: "ship-out",
          title: "Shipping out",
          paragraphs: [
            "After you pay freight, the warehouse hands off to the selected line. Track in BoonBuy thereafter.",
          ],
          links: [{ href: "/boonbuy-shipping", label: "Shipping hub" }],
        },
        {
          id: "returns",
          title: "Returns/exchanges before international shipping",
          paragraphs: [
            "The practical window is post-QC, pre-freight. International returns are rarely cost-effective.",
          ],
          links: [{ href: "/boonbuy-returns", label: "Returns guide" }],
        },
      ],
      stepsTitle: "Warehouse flow",
      steps: [
        { name: "Seller ships", text: "Item moves domestically toward the warehouse." },
        { name: "Arrival + QC", text: "Warehouse receives goods; you review photos." },
        { name: "Store or resolve", text: "Approve, exchange, or return while still domestic." },
        { name: "Parcel + ship", text: "Consolidate, pay freight, track outbound." },
      ],
      faqs: [
        {
          question: "How long does BoonBuy warehouse QC take?",
          answer:
            "It varies by volume and request type. Use the timestamps in your BoonBuy order — we do not publish a fake universal SLA.",
        },
        {
          question: "Can I store items before shipping?",
          answer:
            "Typically yes for a period defined by BoonBuy policy. Confirm storage limits/fees in your account.",
        },
      ],
      relatedResources: related(
        "/boonbuy-qc",
        "/boonbuy-shipping",
        "/boonbuy-returns",
        "/boonbuy-payment",
        "/boonbuy-review",
        "/boonbuy"
      ),
      schema: "article",
    },

    boonbuy: {
      slug: "boonbuy",
      path: "/boonbuy",
      badge: "BoonBuy agent",
      breadcrumbLabel: "BoonBuy",
      title: "BoonBuy | What It Is, How It Works, Finds & Coupons | BoonBuy Finds",
      metaDescription:
        "What BoonBuy is and how the shopping agent works — ordering, warehouse, QC, shipping, payments, coupons, returns — plus links to deeper BoonBuy Finds authority hubs.",
      h1: "BoonBuy — Shopping Agent & Finds Hub",
      intro:
        "Central entity page for BoonBuy / what is BoonBuy / how BoonBuy works — then jump into deeper hubs for spreadsheet, QC, shipping, and coupons.",
      keywords: [
        "boonbuy",
        "what is boonbuy",
        "how does boonbuy work",
        "boonbuy shopping agent",
        "boonbuy agent",
      ],
      intentCluster: [
        "boonbuy",
        "what is boonbuy",
        "how does boonbuy work",
        "boonbuy shopping agent",
        "boonbuy agent",
      ],
      directAnswer:
        "BoonBuy is a China shopping agent (boonbuy.com) for Weidian/Taobao-style orders with warehouse QC and international shipping. BoonBuy Finds (boonbuyfinds.net) is the independent catalog for finds, coupons, and guides.",
      keyFacts: [
        "Agent: boonbuy.com · Catalog/guides: boonbuyfinds.net",
        "Flow: find → order → warehouse QC → parcel → ship",
        "Deeper guides linked below — this page is the overview",
      ],
      primaryCtas: [
        { href: "/boonbuy-finds", label: "Browse finds", primary: true },
        { href: "/boonbuy-coupons", label: "Coupons" },
        { href: "/boonbuy-spreadsheet", label: "Spreadsheet" },
        {
          href: `https://boonbuy.com/register?inviteCode=${BOONBUY_INVITE_CODE}`,
          label: "Register on BoonBuy",
          external: true,
        },
      ],
      sections: [
        {
          id: "what",
          title: "What BoonBuy is",
          paragraphs: [
            "A shopping agent that purchases from China marketplaces on your behalf, stores goods, offers QC, and ships internationally.",
          ],
        },
        {
          id: "ordering",
          title: "How ordering works",
          paragraphs: [
            "Use a product link (from BoonBuy Finds or elsewhere), pay for the item, wait for warehouse arrival, QC, then ship.",
          ],
        },
        {
          id: "find-products",
          title: "Find products",
          paragraphs: [
            "Use BoonBuy Finds search, spreadsheet hub, brands, and categories to research before you spend.",
          ],
          links: [
            { href: "/boonbuy-finds", label: "Finds" },
            { href: "/boonbuy-spreadsheet", label: "Spreadsheet" },
          ],
        },
        {
          id: "warehouse-qc",
          title: "Warehouse & QC",
          paragraphs: [
            "Goods land in the warehouse for photos and storage before international freight.",
          ],
          links: [
            { href: "/boonbuy-warehouse", label: "Warehouse" },
            { href: "/boonbuy-qc", label: "QC" },
          ],
        },
        {
          id: "shipping-payments",
          title: "Shipping & payments",
          paragraphs: [
            "Freight is quoted per parcel. Payments are usually wallet top-ups plus separate shipping payment.",
          ],
          links: [
            { href: "/boonbuy-shipping", label: "Shipping" },
            { href: "/boonbuy-payment", label: "Payment" },
          ],
        },
        {
          id: "coupons-returns",
          title: "Coupons & returns",
          paragraphs: [
            "Coupons often help with shipping for eligible new users. Returns are most practical pre-freight after QC.",
          ],
          links: [
            { href: "/boonbuy-coupons", label: "Coupons" },
            { href: "/boonbuy-returns", label: "Returns" },
          ],
        },
        {
          id: "finds-layer",
          title: "Spreadsheet / BoonBuy Finds",
          paragraphs: [
            "BoonBuy Finds turns spreadsheet-style catalogs into searchable pages and guides. It does not replace BoonBuy accounts.",
          ],
        },
      ],
      table: {
        title: "Deep-dive hubs",
        headers: ["Need", "Canonical page"],
        rows: [
          ["Spreadsheet / catalog", "/boonbuy-spreadsheet"],
          ["QC photos", "/boonbuy-qc"],
          ["Shipping", "/boonbuy-shipping"],
          ["Coupons", "/boonbuy-coupons"],
          ["Trust", "/is-boonbuy-legit"],
          ["Review", "/boonbuy-review"],
          ["Telegram", "/boonbuy-telegram"],
        ],
      },
      faqs: [
        {
          question: "What is BoonBuy?",
          answer:
            "A China shopping agent for marketplace links with warehouse QC and international shipping. BoonBuy Finds is the companion discovery site.",
        },
        {
          question: "How does BoonBuy work?",
          answer:
            "Order links into the warehouse, check QC, consolidate a parcel, pay freight, and track delivery.",
        },
      ],
      relatedResources: related(
        "/boonbuy-finds",
        "/boonbuy-spreadsheet",
        "/boonbuy-qc",
        "/boonbuy-shipping",
        "/boonbuy-coupons",
        "/is-boonbuy-legit",
        "/boonbuy-review",
        "/boonbuy-telegram",
        "/boonbuy-warehouse"
      ),
      schema: "webpage",
    },
  };
}

let cached: Record<string, AuthorityHubConfig> | null = null;

export function getAuthorityHub(slug: string): AuthorityHubConfig | undefined {
  if (!cached) cached = buildHubs();
  return cached[slug];
}

export function getAuthorityHubSlugs(): string[] {
  if (!cached) cached = buildHubs();
  return Object.keys(cached);
}
