/**
 * Add products from a CSV or JSON file, skipping listings already in the catalog.
 *
 *   npx tsx scripts/import-products.mts new.csv            # dry run: report only
 *   npx tsx scripts/import-products.mts new.csv --write    # append new listings
 *   npx tsx scripts/import-products.mts new.csv --write --update   # also refresh price/QC/image of existing listings
 *
 * Columns / keys: name, link (BoonBuy, Weidian, Taobao/Tmall or 1688 URL), price (USD, optional),
 * qc_link, image, category (slug, optional: inferred from the name when blank).
 * A listing (platform + item id) is a duplicate whether it comes in as a BoonBuy or a raw marketplace URL.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { parseCsv, planImport, type ImportRow } from "../src/lib/catalog-import.ts";
import type { Product } from "../src/lib/types.ts";
import { loadHistory, record, saveHistory } from "./catalog-history.mts";

const productsPath = path.join(path.dirname(fileURLToPath(import.meta.url)), "../src/data/products.json");

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const file = process.argv.slice(2).find((a) => !a.startsWith("--"));
  if (!file) throw new Error("usage: import-products.mts <file.csv|file.json> [--write] [--update]");
  const text = fs.readFileSync(file, "utf8");
  const rows: ImportRow[] = file.endsWith(".json") ? JSON.parse(text) : parseCsv(text);
  const existing: Product[] = JSON.parse(fs.readFileSync(productsPath, "utf8"));
  const plan = planImport(existing, rows, process.argv.includes("--update"));

  for (const e of plan.errors) console.log(`✗ line ${e.line}: ${e.error}`);
  for (const d of plan.duplicates) console.log(`= line ${d.line}: "${d.name}" already listed (id ${d.existingId})`);
  for (const p of plan.added) console.log(`+ ${p.id} ${p.product_name} → ${p.category_slug}${p.price === null ? "" : ` $${p.price}`}`);
  console.log(`\n${plan.added.length} new, ${plan.updated.length} rows updated, ${plan.duplicates.length} duplicates, ${plan.errors.length} errors`);

  if (!process.argv.includes("--write")) console.log("Dry run — add --write to apply.");
  else if (plan.added.length || plan.updated.length) {
    const updates = new Map(plan.updated.map((p) => [p.id, p]));
    const next = [...existing.map((p) => updates.get(p.id) ?? p), ...plan.added];
    fs.writeFileSync(productsPath, JSON.stringify(next, null, 2) + "\n");
    const history = loadHistory();
    record(history, next, new Date().toISOString().slice(0, 10));
    saveHistory(history);
    console.log("Wrote src/data/products.json and catalog history. Run `npm run build` to regenerate pages.");
  }
}
