import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildProductMetaTitleDetailed,
  joinBrandAndProductName,
} from "../metadata-copy";

describe("joinBrandAndProductName", () => {
  it("does not double-prefix brand when name already includes it", () => {
    assert.equal(joinBrandAndProductName("Nike Slippers", "Nike"), "Nike Slippers");
    assert.equal(joinBrandAndProductName("nike dunk", "Nike"), "nike dunk");
  });

  it("prefixes brand when missing from the name", () => {
    assert.equal(joinBrandAndProductName("Slippers", "Nike"), "Nike Slippers");
  });
});

describe("buildProductMetaTitleDetailed", () => {
  it("avoids Nike Nike titles", () => {
    const title = buildProductMetaTitleDetailed({
      name: "Nike Slippers",
      brand: "Nike",
      category: "Shoes",
    });
    assert.equal(title.includes("Nike Nike"), false);
    assert.match(title, /^Nike Slippers/);
  });

  it("omits homepage feed names like Trending Now", () => {
    const title = buildProductMetaTitleDetailed({
      name: "Nike Slippers",
      brand: "Nike",
      category: "Trending Now",
    });
    assert.equal(title, "Nike Slippers Find — QC Photos & BoonBuy Link");
  });
});

describe("SEO year", () => {
  it("year-in-URL pages keep their year; yearless pages use SEO_YEAR", async () => {
    const { SEO_LANDING_PAGES } = await import("../seo-landing-pages");
    const { BRAND_ARCHITECTURE_PAGES } = await import("../seo-architecture/content/brand-pages");
    const { SEO_YEAR } = await import("../seo-year");
    const pages = [...Object.entries(SEO_LANDING_PAGES), ...Object.entries(BRAND_ARCHITECTURE_PAGES)];
    for (const [slug, page] of pages) {
      const year = slug.match(/-(20\d\d)$/)?.[1];
      if (year) assert.ok(page.title.includes(year), slug);
    }
    assert.ok(SEO_LANDING_PAGES["boonbuy-spreadsheet"]?.title.includes(String(SEO_YEAR)));
  });
});
