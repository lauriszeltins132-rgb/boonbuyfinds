import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getListingKey } from "../affiliate-source";
import { defaultFilters, filterProducts } from "../filters";
import { getAllProducts, getCanonicalProduct, getProductById } from "../products";
import { getAllProductSlugs, getProductBySlug, getProductSlug } from "../slugs";
import productRedirects from "../../data/product-redirects.json";

const all = getAllProducts();
const search = (q: string) => filterProducts(all, { ...defaultFilters, search: q });

describe("canonical product per listing", () => {
  it("every row of a listing resolves to one URL", () => {
    const urls = new Map<string, Set<string>>();
    for (const p of all) {
      const key = getListingKey(p);
      urls.set(key, (urls.get(key) ?? new Set()).add(getProductSlug(p)));
    }
    for (const set of urls.values()) assert.equal(set.size, 1);
  });

  it("sitemap slugs are unique and each one serves its own canonical row", () => {
    const slugs = getAllProductSlugs();
    assert.equal(new Set(slugs).size, slugs.length);
    for (const slug of slugs) {
      const product = getProductBySlug(slug);
      assert.ok(product, slug);
      assert.equal(getProductSlug(product), slug);
    }
  });

  it("middleware redirect map matches canonical slugs (regenerate if this fails)", () => {
    const map = productRedirects as Record<string, string>;
    for (const p of all) {
      const slug = getProductSlug(p);
      if (slug.endsWith(`-${p.id}`)) assert.equal(map[p.id], undefined, p.id);
      else assert.equal(map[p.id], slug, p.id);
    }
  });

  it("keeps URLs Google already ranks (balenciaga-runner-108, prada-down-jacket-190)", () => {
    for (const id of ["108", "190"]) {
      const p = getProductById(id)!;
      assert.equal(getCanonicalProduct(p).id, id);
    }
  });

  it("flags conflicting duplicate prices instead of picking one", () => {
    // Dior B30: rows 53 ($46.15) and 1055 ($49.23) share one Weidian listing.
    for (const id of ["53", "1055"]) {
      const p = getProductById(id)!;
      assert.equal(p.price, null);
      assert.equal(p.price_conflict, true);
    }
  });
});

describe("search relevance", () => {
  it("returns no duplicate listings", () => {
    const keys = search("nike").map(getListingKey);
    assert.equal(new Set(keys).size, keys.length);
  });

  it("ranks exact brand matches first", () => {
    for (const [q, brand] of [
      ["nike", /nike/i],
      ["moncler", /moncler/i],
      ["ralph lauren", /ralph lauren/i],
      ["asics", /asics/i],
      ["jordan", /jordan/i],
    ] as const) {
      const top = search(q).slice(0, 10);
      assert.ok(top.length > 0, q);
      for (const p of top) assert.match(p.product_name, brand, `${q}: ${p.product_name}`);
    }
  });

  it("aliases work", () => {
    assert.ok(search("sneakers").length > 100, "sneakers → shoes category");
    assert.ok(search("tnf").every((p) => /north face/i.test(p.product_name)));
    assert.ok(search("tnf").length > 0);
    assert.ok(search("rl").every((p) => /ralph lauren/i.test(p.product_name)));
  });

  it("category names no longer pollute word queries", () => {
    assert.ok(search("hoodie").every((p) => /hoodie/i.test(p.product_name)));
    assert.ok(search("bags").every((p) => /bag/i.test(p.product_name)));
  });
});

describe("spreadsheet CSV export", () => {
  it("has one row per listing and every BoonBuy link keeps JOINUP", async () => {
    const { GET } = await import("../../app/boonbuy-spreadsheet.csv/route");
    const lines = (await GET().text()).trim().split("\n").slice(1);
    assert.equal(lines.length, new Set(all.map(getListingKey)).size);
    assert.ok(lines.every((line) => line.includes("inviteCode=JOINUP")));
  });
});

describe("public counts", () => {
  it("match the listed set used by sitemap and CSV", async () => {
    const counts = (await import("../../data/catalog-counts.json")).default;
    const listed = all.filter((p) => getCanonicalProduct(p).id === p.id);
    assert.equal(counts.listed, listed.length);
    assert.equal(counts.qc, listed.filter((p) => p.qc_link).length);
  });
});

describe("product type for feed rows", () => {
  it("infers garment and shoe types, garment nouns first", async () => {
    const { inferCategorySlug } = await import("../category-inference");
    assert.equal(inferCategorySlug("Nike Dunk Low"), "shoes");
    assert.equal(inferCategorySlug("Jordan T-Shirt"), "tshirts-and-shorts");
    assert.equal(inferCategorySlug("Moncler Puffer Jacket"), "coats-and-jackets");
    assert.equal(inferCategorySlug("Amiri Polo Shirt"), "tshirts-and-shorts");
    assert.equal(inferCategorySlug("Mystery Item"), null);
  });

  it("never overrides category rows and adds feed-only listings to category pages once", async () => {
    const { getProductsByCategorySlug } = await import("../products");
    for (const p of getAllProducts()) {
      if (p.group === "category") assert.equal(p.type_slug, p.category_slug);
    }
    const shoes = getProductsByCategorySlug("shoes");
    const keys = shoes.filter((p) => p.group === "featured").map(getListingKey);
    assert.equal(new Set(keys).size, keys.length);
    assert.ok(keys.length > 0);
  });
});

describe("product import", () => {
  it("dedupes against the catalog and within the file, keeps JOINUP, infers category", async () => {
    const { planImport, parseCsv } = await import("../catalog-import");
    const catalog = (await import("../../data/products.json")).default as Parameters<typeof planImport>[0];
    const existing = catalog.find((p) => /product\/weidian\/\d+/.test(p.affiliate_link))!;
    const itemId = existing.affiliate_link.match(/weidian\/(\d+)/)![1];
    const rows = parseCsv(
      [
        "name,link,price,qc_link,image,category",
        `Dup via raw link,https://weidian.com/item.html?itemID=${itemId},10,,,`,
        `"Nike Dunk Low, Panda",https://item.taobao.com/item.htm?id=999000111222,$45.5,,,`,
        `Same again,https://boonbuy.com/product/taobao/999000111222?inviteCode=OTHER,,,,shoes`,
        `No link,https://example.com/x,5,,,`,
        `Mystery,https://weidian.com/item.html?itemID=999000111333,5,,,`,
      ].join("\n")
    );
    const plan = planImport(catalog, rows);
    assert.equal(plan.added.length, 1);
    assert.equal(plan.added[0].product_name, "Nike Dunk Low, Panda");
    assert.equal(plan.added[0].category_slug, "shoes");
    assert.equal(plan.added[0].price, 45.5);
    assert.equal(plan.added[0].affiliate_link, "https://boonbuy.com/product/taobao/999000111222?inviteCode=JOINUP");
    assert.deepEqual(plan.duplicates.map((d) => d.line), [2, 4]);
    assert.equal(plan.duplicates[0].existingId, existing.id);
    assert.deepEqual(plan.errors.map((e) => e.line), [5, 6]);
  });

  it("opens a new category only when the row names it", async () => {
    const { planImport } = await import("../catalog-import");
    const link = "https://weidian.com/item.html?itemID=999000111444";
    const plan = planImport([], [
      { name: "Wrap Dress", link, category: "test-cat", category_name: "Test Cat", sheet: "Sheet" },
      { name: "Other", link: "https://weidian.com/item.html?itemID=999000111555", category: "test-cat" },
      { name: "Nope", link: "https://weidian.com/item.html?itemID=999000111666", category: "unknown-cat" },
    ]);
    assert.deepEqual(plan.added.map((p) => [p.category, p.category_slug, p.sheet, p.group]), [
      ["Test Cat", "test-cat", "Sheet", "category"],
      ["Test Cat", "test-cat", "Sheet", "category"],
    ]);
    assert.equal(plan.errors.length, 1);
  });
});

describe("wishlist haul", () => {
  it("sums exact prices once per listing and keeps JOINUP links", async () => {
    const { summarizeHaul } = await import("../haul");
    const priced = getAllProducts().filter((p) => typeof p.price === "number" && !p.price_conflict).slice(0, 3);
    const dupRow = { ...priced[0], id: "dup" };
    const unpriced = { ...priced[1], id: "x", price: null, affiliate_link: "https://boonbuy.com/product/weidian/1?inviteCode=JOINUP" };
    const haul = summarizeHaul([...priced, dupRow, unpriced]);
    const expected = Math.round(priced.reduce((s, p) => s + (p.price as number), 0) * 100) / 100;
    assert.equal(haul.items.length, 4);
    assert.equal(haul.subtotal, expected);
    assert.equal(haul.unpriced, 1);
    assert.equal(haul.text.match(/inviteCode=JOINUP/g)?.length, 4);
  });
});

describe("homepage hero pool", () => {
  it("every pick is a listed catalog row with an image, in its slot's category", async () => {
    const { HERO_POOL, getHeroPicks } = await import("../hero-picks");
    const slotType = { sneakers: "shoes", hoodie: "hoodies-and-pants", puffer: "coats-and-jackets", bag: "accessories" };
    const ids = Object.values(HERO_POOL).flat();
    assert.ok(ids.length >= 15 && ids.length <= 25);
    for (const [slot, list] of Object.entries(HERO_POOL)) {
      for (const id of list) {
        const p = getProductById(id);
        assert.ok(p?.image && getCanonicalProduct(p).id === id, `hero ${id} not listed`);
        assert.equal(p.type_slug, slotType[slot as keyof typeof slotType], `hero ${id}`);
      }
    }
    const day = new Date("2027-01-01T12:00:00Z");
    assert.equal(getHeroPicks(day).length, 4);
    assert.notDeepEqual(getHeroPicks(day).map((p) => p.id), getHeroPicks(new Date("2027-01-02T12:00:00Z")).map((p) => p.id));
  });
});

describe("pasted product link lookup", () => {
  it("finds the catalog listing from a raw Weidian URL and returns a JOINUP BoonBuy link", async () => {
    const { GET } = await import("../../app/api/products/by-link/route");
    const p = getProductById("1053")!;
    const itemId = p.affiliate_link.match(/weidian\/(\d+)/)![1];
    const res = await GET(new Request(`https://x/api?url=${encodeURIComponent(`https://weidian.com/item.html?itemID=${itemId}&spider=1`)}`));
    const body = await res.json();
    assert.equal(body.boonbuyUrl, `https://boonbuy.com/product/weidian/${itemId}?inviteCode=JOINUP`);
    assert.equal(body.listing.href, `/find/${getProductSlug(getCanonicalProduct(p))}`);
    const bad = await GET(new Request("https://x/api?url=https%3A%2F%2Fexample.com"));
    assert.equal(bad.status, 400);
  });
});

describe("link converter formats", () => {
  it("converts every format the converter page lists", async () => {
    const { toBoonBuyLink } = await import("../catalog-import");
    const cases: [string, string][] = [
      ["https://weidian.com/item.html?itemID=1234567890", "weidian/1234567890"],
      ["https://item.taobao.com/item.htm?id=1234567890", "taobao/1234567890"],
      ["https://detail.tmall.com/item.htm?id=1234567890", "taobao/1234567890"],
      ["https://detail.1688.com/offer/1234567890.html", "1688/1234567890"],
      ["https://boonbuy.com/product/weidian/1234567890", "weidian/1234567890"],
      ["https://litbuy.com/product/weidian/1234567890?inviteCode=SMKS", "weidian/1234567890"],
    ];
    for (const [input, path] of cases) {
      assert.equal(toBoonBuyLink(input), `https://boonbuy.com/product/${path}?inviteCode=JOINUP`, input);
    }
    assert.equal(toBoonBuyLink("https://m.tb.cn/h.abc"), null);
  });
});
