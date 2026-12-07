import { DEFAULT_AGENT_ID, buildAgentProductUrl } from "@/lib/agents";
import { getDatasetSyncedIso } from "@/lib/catalog-meta";
import { getProductSource } from "@/lib/affiliate-source";
import { getAllProducts, getCanonicalProduct } from "@/lib/products";
import { getDisplayBrand, getDisplayProductName } from "@/lib/product-validation";
import { getProductHref } from "@/lib/slugs";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const cell = (value: string | number | null | undefined) =>
  `"${String(value ?? "").replace(/"/g, '""')}"`;

/** The catalog as a real spreadsheet: one row per listing, BoonBuy links keep the JOINUP invite. */
export function GET() {
  const rows = getAllProducts().filter((product) => getCanonicalProduct(product).id === product.id);
  const header = ["name", "brand", "category", "price_usd", "source", "qc_link", "boonbuy_link", "page"];
  const lines = rows.map((product) =>
    [
      getDisplayProductName(product),
      getDisplayBrand(product),
      product.type_name ?? product.category,
      product.price_conflict ? "" : product.price,
      getProductSource(product.affiliate_link),
      product.qc_link,
      buildAgentProductUrl(product, DEFAULT_AGENT_ID),
      `${SITE_URL}${getProductHref(product)}`,
    ]
      .map(cell)
      .join(",")
  );

  return new Response([header.join(","), ...lines].join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="boonbuy-spreadsheet-${getDatasetSyncedIso().slice(0, 10)}.csv"`,
      "X-Robots-Tag": "noindex",
    },
  });
}
