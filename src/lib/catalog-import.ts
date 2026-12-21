/** Import planning for scripts/import-products.mts: link normalization, validation, duplicate detection. */
import { getListingKey } from "./affiliate-source";
import { BOONBUY_INVITE_CODE } from "./boonbuy-affiliate";
import { inferCategorySlug } from "./category-inference";
import type { Product } from "./types";

export type ImportRow = Record<string, string | number | null | undefined>;
export type ImportPlan = {
  added: Product[];
  updated: Product[];
  duplicates: { line: number; name: string; existingId: string }[];
  errors: { line: number; error: string }[];
};

/** Any supported product URL → the BoonBuy product link with the site's invite code. */
export function toBoonBuyLink(url: string): string | null {
  const patterns: [string, RegExp][] = [
    ["", /(?:boonbuy|litbuy)\.com\/product\/(weidian|taobao|1688)\/(\d+)/i],
    ["weidian", /weidian\.com\/.*[?&]item[iI][dD]=(\d+)/],
    ["taobao", /(?:taobao|tmall)\.com\/.*[?&]id=(\d+)/],
    ["1688", /1688\.com\/offer\/(\d+)/],
  ];
  for (const [platform, re] of patterns) {
    const m = url.match(re);
    if (!m) continue;
    const [p, id] = platform ? [platform, m[1]] : [m[1].toLowerCase(), m[2]];
    return `https://boonbuy.com/product/${p}/${id}?inviteCode=${BOONBUY_INVITE_CODE}`;
  }
  return null;
}

const httpOrEmpty = (v: string) => v === "" || /^https?:\/\/\S+$/.test(v);

export function planImport(existing: Product[], rows: ImportRow[], update = false): ImportPlan {
  const plan: ImportPlan = { added: [], updated: [], duplicates: [], errors: [] };
  const categories = new Map<string, Product>();
  const byKey = new Map<string, Product[]>();
  for (const p of existing) {
    if (p.group === "category" && !categories.has(p.category_slug)) categories.set(p.category_slug, p);
    byKey.set(getListingKey(p), [...(byKey.get(getListingKey(p)) ?? []), p]);
  }
  let nextId = Math.max(0, ...existing.map((p) => Number(p.id) || 0)) + 1;

  rows.forEach((row, i) => {
    const line = i + 2; // header is line 1
    const str = (k: string) => String(row[k] ?? "").trim();
    const name = str("name") || str("product_name");
    const link = toBoonBuyLink(str("link") || str("affiliate_link"));
    const priceText = str("price").replace(/^\$/, "");
    const price = priceText === "" ? null : Number(priceText);
    const qc = str("qc_link");
    const image = str("image");
    const slug = str("category") || inferCategorySlug(name);
    // A row may open a new category: category + category_name (+ sheet).
    if (slug && !categories.has(slug) && str("category_name")) {
      categories.set(slug, { category: str("category_name"), category_slug: slug, sheet: str("sheet") || str("category_name") } as Product);
    }
    const template = slug ? categories.get(slug) : undefined;

    const error = !name
      ? "missing name"
      : !link
        ? "link is not a BoonBuy/Weidian/Taobao/1688 product URL"
        : price !== null && !(price > 0 && price < 10000)
          ? `bad price "${priceText}"`
          : !httpOrEmpty(qc) || !httpOrEmpty(image)
            ? "qc_link/image must be http(s) URLs"
            : null;
    if (error) return void plan.errors.push({ line, error });

    const key = getListingKey({ id: "", affiliate_link: link! });
    const matches = byKey.get(key);
    if (matches) {
      plan.duplicates.push({ line, name, existingId: matches[0].id });
      if (!update) return;
      for (const p of matches) {
        const next = { ...p, ...(price !== null && { price }), ...(qc && { qc_link: qc }), ...(image && { image }) };
        if (JSON.stringify(next) !== JSON.stringify(p)) plan.updated.push(next);
      }
      return;
    }
    if (!template) return void plan.errors.push({ line, error: `unknown category "${slug ?? ""}" (set the category column)` });

    const product: Product = {
      id: String(nextId++),
      product_name: name,
      category: template!.category,
      category_slug: template!.category_slug,
      sheet: template!.sheet,
      group: "category",
      price,
      affiliate_link: link!,
      qc_link: qc,
      image,
    };
    plan.added.push(product);
    byKey.set(key, [product]); // later rows of the same file are duplicates too
  });
  return plan;
}

/** Minimal CSV: quoted fields with "" escapes, comma separated, first line is the header. */
export function parseCsv(text: string): ImportRow[] {
  const records: string[][] = [];
  let field = "", rec: string[] = [], quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      rec.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      rec.push(field);
      records.push(rec);
      rec = [];
      field = "";
    } else field += c;
  }
  if (field || rec.length) records.push([...rec, field]);
  const [header, ...body] = records.filter((r) => r.some((v) => v.trim()));
  const keys = (header ?? []).map((h) => h.trim().toLowerCase());
  return body.map((r) => Object.fromEntries(keys.map((k, j) => [k, r[j] ?? ""])));
}
