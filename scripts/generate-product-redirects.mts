/**
 * Duplicate catalog rows → their listing's canonical /find/ slug.
 * Writes src/data/product-redirects.json for the middleware (real HTTP 308;
 * a redirect inside the streamed ISR page is served as a 200).
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { getAllProducts, getCanonicalProduct } from "../src/lib/products.ts";
import { getProductSlug } from "../src/lib/slugs.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.join(__dirname, "../src/data/product-redirects.json");

const redirects: Record<string, string> = {};
for (const product of getAllProducts()) {
  const slug = getProductSlug(product);
  if (!slug.endsWith(`-${product.id}`)) redirects[product.id] = slug;
}

fs.writeFileSync(outPath, JSON.stringify(redirects) + "\n");

// Public counts = the listings actually shown (sitemap/CSV set). Precomputed because
// importing products.ts from the count module creates an import cycle via constants.ts.
const listed = getAllProducts().filter((product) => getCanonicalProduct(product).id === product.id);
const counts = { listed: listed.length, qc: listed.filter((product) => product.qc_link).length };
fs.writeFileSync(
  path.join(__dirname, "../src/data/catalog-counts.json"),
  JSON.stringify(counts) + "\n"
);
console.log(`Catalog counts → ${counts.listed} listed, ${counts.qc} with QC`);
console.log(`Product redirects → ${Object.keys(redirects).length} duplicate rows`);
