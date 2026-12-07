/**
 * Duplicate catalog rows → their listing's canonical /find/ slug.
 * Writes src/data/product-redirects.json for the middleware (real HTTP 308;
 * a redirect inside the streamed ISR page is served as a 200).
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { getAllProducts } from "../src/lib/products.ts";
import { getProductSlug } from "../src/lib/slugs.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.join(__dirname, "../src/data/product-redirects.json");

const redirects: Record<string, string> = {};
for (const product of getAllProducts()) {
  const slug = getProductSlug(product);
  if (!slug.endsWith(`-${product.id}`)) redirects[product.id] = slug;
}

fs.writeFileSync(outPath, JSON.stringify(redirects) + "\n");
console.log(`Product redirects → ${Object.keys(redirects).length} duplicate rows`);
