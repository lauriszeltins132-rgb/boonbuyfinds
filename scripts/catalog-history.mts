/**
 * Persistent catalog history: first-seen date and price changes per listing.
 *
 *   npx tsx scripts/catalog-history.mts --backfill   # rebuild from git history of products.json
 *   npx tsx scripts/catalog-history.mts --record     # fold the current products.json in as of today (run by convert-data)
 *   (record() is also used by scripts/import-products.mts)
 *
 * Dates are when a listing first appeared in *this* catalog, never a guessed release date.
 */
import { execFileSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { getListingKey } from "../src/lib/affiliate-source.ts";

type Row = { id: string; affiliate_link: string; price: number | null };
export type History = Record<string, { firstSeen: string; prices: [string, number][] }>;

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
export const historyPath = path.join(root, "src/data/catalog-history.json");

/** Fold one catalog snapshot into history. Conflicting duplicate prices are not recorded. */
export function record(history: History, rows: Row[], date: string): void {
  const prices = new Map<string, Set<number>>();
  for (const row of rows) {
    const key = getListingKey(row);
    if (key.startsWith("row:")) continue;
    if (!prices.has(key)) prices.set(key, new Set());
    if (typeof row.price === "number") prices.get(key)!.add(row.price);
  }
  for (const [key, set] of prices) {
    const entry = (history[key] ??= { firstSeen: date, prices: [] });
    if (set.size !== 1) continue;
    const [price] = set;
    const last = entry.prices.at(-1);
    if (!last || last[1] !== price) entry.prices.push([date, price]);
  }
}

export function loadHistory(): History {
  return fs.existsSync(historyPath) ? JSON.parse(fs.readFileSync(historyPath, "utf8")) : {};
}

export function saveHistory(history: History): void {
  const sorted = Object.fromEntries(Object.entries(history).sort(([a], [b]) => a.localeCompare(b)));
  fs.writeFileSync(historyPath, JSON.stringify(sorted) + "\n");
}

if (process.argv.includes("--backfill")) {
  const git = (...args: string[]) => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 });
  const commits = git("log", "--reverse", "--format=%H %cI", "--", "src/data/products.json").trim().split("\n");
  const history: History = {};
  for (const line of commits) {
    const [sha, iso] = line.split(" ");
    record(history, JSON.parse(git("show", `${sha}:src/data/products.json`)), iso.slice(0, 10));
  }
  saveHistory(history);
  const changed = Object.values(history).filter((h) => h.prices.length > 1).length;
  console.log(`History → ${Object.keys(history).length} listings from ${commits.length} snapshots, ${changed} with price changes`);
}

if (process.argv.includes("--record")) {
  const history = loadHistory();
  const before = Object.keys(history).length;
  record(history, JSON.parse(fs.readFileSync(path.join(root, "src/data/products.json"), "utf8")), new Date().toISOString().slice(0, 10));
  saveHistory(history);
  console.log(`History → ${Object.keys(history).length - before} new listings recorded`);
}
