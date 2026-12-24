import { test } from "node:test";
import assert from "node:assert/strict";
import { productMatchesBrand } from "../brands";
import {
  getBrandCategoryPages,
  getBrandCategoryPath,
  MIN_BRAND_CATEGORY_LISTINGS,
} from "../brand-category-pages";

test("brand + category pages only exist for real, non-thin combos", () => {
  const pages = getBrandCategoryPages();
  assert.ok(pages.length > 0);
  const paths = new Set<string>();
  for (const page of pages) {
    assert.ok(page.products.length >= MIN_BRAND_CATEGORY_LISTINGS, getBrandCategoryPath(page));
    assert.equal(new Set(page.products.map((p) => p.id)).size, page.products.length, "no duplicate listings");
    for (const product of page.products) {
      assert.equal(product.type_slug, page.tabSlug);
      assert.ok(productMatchesBrand(product, page.brandSlug));
    }
    const path = getBrandCategoryPath(page);
    assert.match(path, /^\/brands\/[a-z0-9-]+\/[a-z0-9-]+$/);
    assert.ok(!paths.has(path), `duplicate ${path}`);
    paths.add(path);
  }
});
