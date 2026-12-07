/**
 * Check the listed catalog against the outside world. Report only — never edits data, not part of the build.
 *
 *   npx tsx scripts/verify-catalog.mts [--only=images,qc,weidian] [--limit=200] [--out=report.json]
 *
 * What each check can and cannot prove (measured 2026-12):
 *   images  — HTTP status of the image URL. 404/410 = gone. Reliable.
 *   qc      — Telegram embed of the QC post: photos present = ok, "message error" = post deleted. Reliable.
 *   weidian — Weidian item API: code 0 = item live. Any other code is "unknown": the API answers
 *             missing items and rate limits with the same "busy" code, so it never proves an item is dead.
 *   BoonBuy product pages are a JS app that returns 200 for any id, so they are not checked.
 */
import fs from "fs";
import { getAllProducts, getCanonicalProduct } from "../src/lib/products.ts";
import { getProductSlug } from "../src/lib/slugs.ts";

const arg = (name: string) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=")[1];
const only = new Set((arg("only") ?? "images,qc,weidian").split(","));
const limit = Number(arg("limit") ?? Infinity);
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/124 Safari/537.36";

type Result = "ok" | "dead" | "unknown";
async function get(url: string): Promise<Response | null> {
  try {
    return await fetch(url, { headers: { "user-agent": UA }, signal: AbortSignal.timeout(15000) });
  } catch {
    return null;
  }
}

const checks: Record<string, (url: string) => Promise<Result>> = {
  async images(url) {
    const res = await get(url);
    await res?.body?.cancel();
    if (!res) return "unknown";
    return res.ok ? "ok" : res.status === 404 || res.status === 410 ? "dead" : "unknown";
  },
  async qc(url) {
    const embed = new URL(url);
    embed.searchParams.set("embed", "1");
    const res = await get(embed.toString());
    const html = res?.ok ? await res.text() : "";
    if (html.includes("tgme_widget_message_photo") || html.includes("tgme_widget_message_video")) return "ok";
    return html.includes("tgme_widget_message_error") ? "dead" : "unknown";
  },
  async weidian(url) {
    const id = url.match(/weidian\/(\d+)/)?.[1];
    if (!id) return "unknown";
    const param = encodeURIComponent(JSON.stringify({ itemId: id }));
    const res = await get(`https://thor.weidian.com/detail/getItemSkuInfo/1.0?param=${param}`);
    const json = res?.ok ? await res.json().catch(() => null) : null;
    return json?.status?.code === 0 ? "ok" : "unknown";
  },
};
const field = { images: "image", qc: "qc_link", weidian: "affiliate_link" } as const;

const listed = getAllProducts()
  .filter((p) => getCanonicalProduct(p).id === p.id)
  .slice(0, limit);
const report: Record<string, { counts: Record<Result, number>; dead: string[]; unknown: string[] }> = {};

for (const name of Object.keys(checks).filter((n) => only.has(n))) {
  const targets = listed.filter((p) => p[field[name as keyof typeof field]]);
  const out = (report[name] = { counts: { ok: 0, dead: 0, unknown: 0 }, dead: [] as string[], unknown: [] as string[] });
  let next = 0;
  // Small fixed concurrency keeps us polite to third-party hosts.
  await Promise.all(
    Array.from({ length: name === "weidian" ? 2 : 6 }, async () => {
      while (next < targets.length) {
        const p = targets[next++];
        const result = await checks[name](p[field[name as keyof typeof field]]);
        out.counts[result]++;
        if (result !== "ok") out[result].push(`/find/${getProductSlug(p)}`);
      }
    })
  );
  console.log(`${name}: ${targets.length} checked →`, out.counts);
}

const outPath = arg("out");
if (outPath) fs.writeFileSync(outPath, JSON.stringify(report, null, 2) + "\n");
