import productsData from "@/data/products.json";
import { getListingKey } from "./affiliate-source";

type CatalogRow = {
  id: string;
  affiliate_link: string;
  qc_link?: string | null;
};

const catalog = productsData as CatalogRow[];
const hasQc = (row: CatalogRow) => typeof row.qc_link === "string" && row.qc_link.length > 0;

/** Unique marketplace listings in products.json — duplicate rows of one listing count once. */
export const ACTUAL_CATALOG_COUNT = new Set(catalog.map(getListingKey)).size;

/** Unique listings with at least one QC reference. */
export const ACTUAL_QC_COUNT = new Set(catalog.filter(hasQc).map(getListingKey)).size;

export function formatCountLabel(n: number): string {
  return n.toLocaleString("en-US");
}

/**
 * Public-facing catalog size — always matches products.json.
 * Do not hardcode "10,000+" or other marketing figures here.
 */
export const PUBLIC_CATALOG_COUNT = formatCountLabel(ACTUAL_CATALOG_COUNT);

/** Public-facing QC reference count — matches products with qc_link. */
export const PUBLIC_QC_COUNT = formatCountLabel(ACTUAL_QC_COUNT);
