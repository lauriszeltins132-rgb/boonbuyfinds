#!/usr/bin/env node
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const datasetPath = path.join(root, "src/data/products.json");
const outDir = path.join(root, "src/generated");
const outFile = path.join(outDir, "dataset-meta.ts");

// mtime is the checkout time on Vercel, so every deploy looked "just synced".
// Keep the committed timestamp until the catalog content actually changes.
const hash = crypto.createHash("sha1").update(fs.readFileSync(datasetPath)).digest("hex");
const previous = fs.existsSync(outFile) ? fs.readFileSync(outFile, "utf8") : "";
const kept = previous.includes(`"${hash}"`)
  ? previous.match(/DATASET_SYNCED_ISO = "([^"]+)"/)?.[1]
  : null;
const iso = kept ?? new Date().toISOString();
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  outFile,
  `// Auto-generated — do not edit manually\nexport const DATASET_SYNCED_ISO = "${iso}";\nexport const DATASET_HASH = "${hash}";\n`
);
console.log("Dataset meta:", iso);
