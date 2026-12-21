import Link from "next/link";
import BuyWithAgentButton from "@/components/agents/BuyWithAgentButton";
import SchemaScript from "@/components/SchemaScript";
import { formatProductPrice } from "@/lib/pricing";
import { ACTUAL_CATALOG_COUNT } from "@/lib/catalog-count-public";
import { getDatasetSyncedIso } from "@/lib/catalog-meta";
import { formatContentDate } from "@/lib/content-dates";
import { SITE_NAME } from "@/lib/constants";
import { SITE_URL } from "@/lib/site";
import { getAllProductSlugs, getProductBySlug, getProductHref } from "@/lib/slugs";
import type { Product } from "@/lib/types";

const ROWS_PER_TAB = 25;
// Tab order follows the source spreadsheet's tabs.
const TABS: { slug: string; label: string }[] = [
  { slug: "shoes", label: "Shoes" },
  { slug: "hoodies-and-pants", label: "Hoodies & Pants" },
  { slug: "coats-and-jackets", label: "Jackets" },
  { slug: "tshirts-and-shorts", label: "Tees & Shorts" },
  { slug: "accessories", label: "Accessories" },
  { slug: "women", label: "Women" },
  { slug: "electronics", label: "Tech" },
];
const CSV_PATH = "/boonbuy-spreadsheet.csv";

/** The spreadsheet itself, in tabs like the Google Sheets "boonbuy spreadsheet" searchers expect. */
export default function SpreadsheetTable() {
  // One row per listing: the same deduplicated set as the sitemap, the CSV and the public counts.
  const all = getAllProductSlugs()
    .map((slug) => getProductBySlug(slug))
    .filter((product): product is Product => Boolean(product));
  // QC-linked rows first, then rows with a known price.
  const rank = (p: Product) => (p.qc_link?.trim() ? 0 : 2) + (p.price != null && !p.price_conflict ? 0 : 1);
  const tabs = TABS.map((tab) => {
    const rows = all.filter((p) => p.type_slug === tab.slug);
    return { ...tab, total: rows.length, rows: [...rows].sort((a, b) => rank(a) - rank(b)).slice(0, ROWS_PER_TAB) };
  }).filter((tab) => tab.rows.length > 0);
  if (tabs.length === 0) return null;

  const syncedIso = getDatasetSyncedIso();
  const updated = formatContentDate(syncedIso);
  const csvUrl = `${SITE_URL}${CSV_PATH}`;

  return (
    <section id="spreadsheet" className="mt-10 scroll-mt-24">
      <SchemaScript
        data={{
          "@context": "https://schema.org",
          "@type": "Dataset",
          name: "BoonBuy Spreadsheet",
          description: `${ACTUAL_CATALOG_COUNT} BoonBuy finds with name, brand, category, USD price, source marketplace, QC photo link and BoonBuy link.`,
          url: `${SITE_URL}/boonbuy-spreadsheet`,
          dateModified: syncedIso,
          creator: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          isAccessibleForFree: true,
          distribution: [{ "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: csvUrl }],
        }}
      />
      <h2 className="text-xl font-black tracking-tight sm:text-2xl">The BoonBuy spreadsheet</h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
        Updated {updated}. {ACTUAL_CATALOG_COUNT.toLocaleString("en-US")} finds with a BoonBuy link each,
        sorted into tabs like the Google Sheets you know. Each tab shows its top {ROWS_PER_TAB} rows, QC photos
        linked first. Prices are listing prices at the last sync; confirm the live price and size on BoonBuy
        before you pay.
      </p>

      <div className="mt-5 rounded-2xl border border-border bg-surface/40 p-4 sm:p-5">
        <p className="text-sm font-bold">Get the whole spreadsheet</p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <a
            href={CSV_PATH}
            download
            className="rounded-full bg-accent px-4 py-2 text-sm font-bold text-white hover:opacity-90"
          >
            Download CSV ({ACTUAL_CATALOG_COUNT.toLocaleString("en-US")} rows)
          </a>
          <Link href="/browse" className="text-sm font-bold text-accent hover:underline">
            Search all finds →
          </Link>
        </div>
        <p className="mt-3 text-sm text-muted">
          Want it as a live Google Sheet? Paste this into cell A1 of a new sheet. It refreshes when the catalog
          does:
        </p>
        <code className="mt-2 block overflow-x-auto rounded-lg bg-background px-3 py-2 text-xs">
          =IMPORTDATA(&quot;{csvUrl}&quot;)
        </code>
      </div>

      <nav aria-label="Spreadsheet tabs" className="mt-6 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <a
            key={tab.slug}
            href={`#sheet-${tab.slug}`}
            className="rounded-full border border-border px-3 py-1.5 text-sm font-semibold hover:border-accent hover:text-accent"
          >
            {tab.label}
          </a>
        ))}
      </nav>

      {tabs.map((tab) => (
        <div key={tab.slug} id={`sheet-${tab.slug}`} className="mt-8 scroll-mt-24">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-black">BoonBuy {tab.label} spreadsheet</h3>
            <Link href={`/categories/${tab.slug}`} className="text-sm font-bold text-accent hover:underline">
              All {tab.total.toLocaleString("en-US")} {tab.label.toLowerCase()} →
            </Link>
          </div>
          <div className="mt-3 -mx-1 overflow-x-auto sm:mx-0">
            <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-surface/40">
                  {["Item", "Price", "QC", "Buy"].map((h) => (
                    <th
                      key={h}
                      scope="col"
                      className="px-3 py-3 text-xs font-bold uppercase tracking-[0.12em] text-muted"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tab.rows.map((product) => (
                  <tr key={product.id} className="border-b border-border/60">
                    <td className="px-3 py-2.5">
                      <Link
                        href={getProductHref(product)}
                        className="font-semibold text-foreground hover:text-accent"
                      >
                        {product.product_name}
                      </Link>
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 text-muted">
                      {formatProductPrice(product.price, "USD", product.price_conflict)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 text-muted">
                      {product.qc_link?.trim() ? "QC photos linked" : "No QC photos linked yet"}
                    </td>
                    <td className="px-3 py-2.5">
                      <BuyWithAgentButton product={product} location="spreadsheet_table" compact />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </section>
  );
}
