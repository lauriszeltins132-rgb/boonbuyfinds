import Link from "next/link";
import BuyWithAgentButton from "@/components/agents/BuyWithAgentButton";
import { formatProductPrice } from "@/lib/pricing";
import { ACTUAL_CATALOG_COUNT } from "@/lib/catalog-count-public";
import { getAllProductSlugs, getProductBySlug, getProductHref } from "@/lib/slugs";
import type { Product } from "@/lib/types";

const ROWS = 100;

/** The spreadsheet itself: rows with QC photos linked, in the format "boonbuy spreadsheet" searchers expect. */
export default function SpreadsheetTable() {
  // One row per listing: the same deduplicated set as the sitemap and the site's public counts.
  const all = getAllProductSlugs()
    .map((slug) => getProductBySlug(slug))
    .filter((product): product is Product => Boolean(product));
  // Round-robin across product types so the first rows are not all one category.
  const byType = new Map<string, typeof all>();
  for (const product of all) {
    if (!product.qc_link?.trim() || !product.type_name) continue;
    byType.set(product.type_name, [...(byType.get(product.type_name) ?? []), product]);
  }
  // Rows with a known price first; conflicting or missing prices still show "Check latest price".
  const priced = (p: Product) => (p.price != null && !p.price_conflict ? 0 : 1);
  const queues = [...byType.values()].map((q) => [...q].sort((a, b) => priced(a) - priced(b)));
  const rows: typeof all = [];
  for (let i = 0; rows.length < ROWS && queues.some((q) => i < q.length); i++) {
    for (const queue of queues) if (i < queue.length && rows.length < ROWS) rows.push(queue[i]);
  }
  if (rows.length === 0) return null;

  return (
    <section id="spreadsheet" className="mt-10 scroll-mt-24">
      <h2 className="text-xl font-black tracking-tight sm:text-2xl">
        BoonBuy spreadsheet: {rows.length} finds with QC photos
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
        Every row has QC photos linked and a BoonBuy link. Prices are listing prices at the last
        catalog sync; confirm the live price and size on BoonBuy before you pay. The full catalog has{" "}
        {ACTUAL_CATALOG_COUNT.toLocaleString("en-US")} finds:{" "}
        <Link href="/browse" className="font-bold text-accent hover:underline">
          search all of them
        </Link>
        .
      </p>
      <div className="mt-5 -mx-1 overflow-x-auto sm:mx-0">
        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-surface/40">
              {["Item", "Category", "Price", "QC", "Buy"].map((h) => (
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
            {rows.map((product) => (
              <tr key={product.id} className="border-b border-border/60">
                <td className="px-3 py-2.5">
                  <Link
                    href={getProductHref(product)}
                    className="font-semibold text-foreground hover:text-accent"
                  >
                    {product.product_name}
                  </Link>
                </td>
                <td className="px-3 py-2.5 text-muted">{product.type_name ?? "—"}</td>
                <td className="whitespace-nowrap px-3 py-2.5 text-muted">
                  {formatProductPrice(product.price, "USD", product.price_conflict)}
                </td>
                <td className="whitespace-nowrap px-3 py-2.5 text-muted">QC photos linked</td>
                <td className="px-3 py-2.5">
                  <BuyWithAgentButton product={product} location="spreadsheet_table" compact />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
