/** One marketplace listing → one key; rows without a listing id stand alone. */
export function getListingKey(product: { id: string; affiliate_link: string }): string {
  const match = product.affiliate_link.match(/product\/(\w+)\/(\d+)/);
  return match ? `${match[1]}:${match[2]}` : `row:${product.id}`;
}

export function getProductSource(affiliateLink: string): string {
  if (affiliateLink.includes("/weidian/")) return "weidian";
  if (affiliateLink.includes("/taobao/")) return "taobao";
  if (affiliateLink.includes("/1688/")) return "1688";
  return "boonbuy";
}
