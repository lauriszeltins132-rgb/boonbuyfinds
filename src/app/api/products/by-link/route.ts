import { NextResponse } from "next/server";
import { getListingKey } from "@/lib/affiliate-source";
import { toBoonBuyLink } from "@/lib/catalog-import";
import { getAllProducts, getCanonicalProduct } from "@/lib/products";
import { getDisplayProductName } from "@/lib/product-validation";
import { getProductHref } from "@/lib/slugs";

export const runtime = "nodejs";

/** Pasted marketplace link → the BoonBuy link (site invite) and our catalog listing, if we have it. */
export async function GET(request: Request) {
  const url = new URL(request.url).searchParams.get("url")?.slice(0, 2000) ?? "";
  const boonbuyUrl = toBoonBuyLink(url);
  if (!boonbuyUrl) return NextResponse.json({ error: "Not a BoonBuy, Weidian, Taobao or 1688 product link" }, { status: 400 });

  const key = getListingKey({ id: "", affiliate_link: boonbuyUrl });
  const row = getAllProducts().find((p) => getListingKey(p) === key);
  const listing = row ? getCanonicalProduct(row) : null;
  return NextResponse.json({
    boonbuyUrl,
    listing: listing
      ? { href: getProductHref(listing), name: getDisplayProductName(listing), hasQc: Boolean(listing.qc_link) }
      : null,
  });
}
