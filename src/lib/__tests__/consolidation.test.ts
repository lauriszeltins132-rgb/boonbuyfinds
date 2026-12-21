import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import nextConfig from "../../../next.config";
import consolidated from "../../data/consolidated-page-redirects.json";
import { finalHref, uniqueLinks } from "../consolidated-links";
import { getAllProducts, isNoindexListing } from "../products";

const map = consolidated as Record<string, string>;
const FROZEN = ["/", "/boonbuy-coupons", "/boonbuy-invite-code", "/boonbuy-telegram", "/boonbuy-stats"];

test("map: no target is itself retired, frozen pages never redirect", () => {
  for (const [source, target] of Object.entries(map)) {
    assert.equal(map[target], undefined, `${source} → ${target} chains`);
    assert.notEqual(source, target);
  }
  for (const path of FROZEN) assert.equal(map[path], undefined, `${path} must not redirect`);
});

test("redirects: every rule is one hop and every retired page redirects", async () => {
  const config = ((nextConfig as { default?: typeof nextConfig }).default ?? nextConfig);
  const rules = await config.redirects!();
  const primary = new Map(rules.filter((r) => !r.has).map((r) => [r.source, r.destination]));
  for (const rule of rules) {
    const path = rule.destination.replace("https://boonbuyfinds.net", "");
    assert.ok(!primary.has(path) || path.includes(":"), `${rule.source} → ${path} chains to ${primary.get(path)}`);
  }
  for (const [source, target] of Object.entries(map)) assert.equal(primary.get(source), target);
});

test("no href literal in src points at a retired page", () => {
  const hits: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (name === "__tests__") continue;
      if (statSync(path).isDirectory()) walk(path);
      else if (/\.tsx?$/.test(name))
        for (const m of readFileSync(path, "utf8").matchAll(/href\s*[:=]\s*\{?\s*["'`](\/[a-z0-9/-]+)["'`]/g))
          if (map[m[1]]) hits.push(`${path}: ${m[1]}`);
    }
  };
  walk(join(__dirname, "..", ".."));
  assert.deepEqual(hits, []);
});

test("link helpers resolve, dedupe and drop self-links", () => {
  assert.equal(finalHref("/top-nike-finds"), "/brands/nike");
  assert.equal(finalHref("/boonbuy-coupons#faq"), "/boonbuy-coupons#faq");
  const links = uniqueLinks(
    [{ href: "/best-nike-finds" }, { href: "/brands/nike" }, { href: "/boonbuy-qc" }],
    "/boonbuy-qc"
  );
  assert.deepEqual(links.map((l) => l.href), ["/brands/nike"]);
});

test("noindex: only listings with no QC link and no impressions", () => {
  const products = getAllProducts();
  const thin = products.filter(isNoindexListing);
  assert.ok(thin.length > 0 && thin.length < products.length);
  assert.ok(thin.every((p) => !p.qc_link?.trim()));
  assert.ok(products.filter((p) => p.qc_link?.trim()).every((p) => !isNoindexListing(p)));
});
