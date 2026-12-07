"use client";

import Link from "next/link";
import { useMemo } from "react";
import type { Product } from "@/lib/types";
import { getDisplayProductName, getDisplayBrand } from "@/lib/product-validation";
import { formatProductPrice, getPriceStatus } from "@/lib/pricing";
import type { CardDisplayProps } from "@/lib/card-display";
import { getProductSource } from "@/lib/affiliate-source";
import { getProductHref } from "@/lib/slugs";
import BrandMark from "./BrandMark";
import { usePreferences } from "@/context/PreferencesContext";
import { useWishlist } from "@/context/WishlistContext";
import { trackProductContext, trackSaveClick } from "@/lib/analytics-events";
import ProductBadges from "./ProductBadges";
import ProductCardImage from "./ProductCardImage";
import BuyWithAgentButton from "./agents/BuyWithAgentButton";

type ProductCardProps = {
  product: Product;
  onOpen?: (product: Product) => void;
  compact?: boolean;
  showTrendingScore?: boolean;
  priority?: boolean;
  /** Pre-resolved on the server — keeps card-props.json out of the client bundle. */
  display?: CardDisplayProps | null;
};

function getCardImageAlt(product: Product): string {
  const brand = getDisplayBrand(product);
  const name = getDisplayProductName(product);
  if (brand) {
    return `${brand} ${name} — ${product.category} find on BoonBuy Finds`;
  }
  return `${name} — BoonBuy Finds`;
}

async function shareProduct(product: Product, title: string) {
  const url = `${window.location.origin}${getProductHref(product)}`;
  if (navigator.share) {
    await navigator.share({
      title,
      text: `Check out this find on BoonBuy Finds`,
      url,
    });
    return;
  }
  await navigator.clipboard.writeText(url);
}

export default function ProductCard({
  product,
  onOpen,
  compact = false,
  showTrendingScore = false,
  priority = false,
  display = null,
}: ProductCardProps) {
  const { currency } = usePreferences();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const saved = isInWishlist(product.id);
  const displayName = getDisplayProductName(product);
  const brand = getDisplayBrand(product);
  const source = getProductSource(product.affiliate_link);
  const productHref = getProductHref(product);
  const imageAlt = getCardImageAlt(product);
  const badges = useMemo(
    () =>
      showTrendingScore
        ? (display?.badgesTrending ?? [])
        : (display?.badges ?? []),
    [display, showTrendingScore]
  );
  const freshness = display?.freshness ?? null;

  function openProduct() {
    if (onOpen) onOpen(product);
  }

  const priceExact = getPriceStatus(product.price) === "exact";

  return (
    <article
      className={`product-card group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-panel transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/40 active:scale-[0.99] sm:rounded-2xl ${
        compact ? "text-[12px] sm:text-[13px]" : ""
      }`}
    >
      <div className="product-card-media relative">
        <Link
          href={productHref}
          className="product-image-shell product-image-shell--card product-image-hover relative block aspect-square overflow-hidden"
        >
          <ProductCardImage
            src={product.image}
            preferredSrc={display?.displaySrc}
            fallbacks={display?.fallbacks}
            fillClass={display?.fillClass}
            alt={imageAlt}
            title={imageAlt}
            productHref={productHref}
            priority={priority}
          />
        </Link>
        <ProductBadges badges={badges} />
        <button
          type="button"
          onClick={() => {
            if (!saved) trackSaveClick(product.id, "product_card");
            toggleWishlist(product.id);
          }}
          aria-label={saved ? "Remove from saved" : "Save item"}
          aria-pressed={saved}
          className={`absolute right-2 top-2 z-20 flex h-9 w-9 items-center justify-center rounded-full border text-sm backdrop-blur-md transition ${
            saved
              ? "border-accent bg-accent text-white"
              : "border-black/10 bg-background/70 text-foreground hover:text-accent"
          }`}
        >
          ♥
        </button>
        <span
          className={`pointer-events-none absolute bottom-2 left-2 z-20 rounded-full bg-background/85 px-2.5 py-1 font-black backdrop-blur-md ${
            priceExact ? "text-accent" : "text-muted"
          } ${compact ? "text-xs" : "text-sm sm:text-base"}`}
        >
          {formatProductPrice(product.price, currency, product.price_conflict)}
        </span>
      </div>

      <div
        className={`flex flex-1 flex-col ${
          compact ? "gap-1 p-2.5 sm:gap-1.5 sm:p-3" : "gap-1.5 p-3 sm:p-3.5"
        }`}
      >
        <div className="flex min-w-0 items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted">
          {brand ? <BrandMark name={brand} size="sm" /> : null}
          <span className="truncate">{source}</span>
          {freshness ? (
            <span className="ml-auto shrink-0 normal-case tracking-normal text-accent/80">
              {freshness}
            </span>
          ) : null}
        </div>

        <Link href={productHref} className="text-left">
          <h3
            className={`line-clamp-2 font-bold leading-snug text-foreground ${
              compact ? "text-xs sm:text-[13px]" : "text-sm sm:text-[15px]"
            }`}
          >
            {displayName}
          </h3>
        </Link>

        <div className="mt-auto flex items-center gap-1.5 pt-2">
          {product.affiliate_link ? (
            <BuyWithAgentButton
              product={product}
              location="product_card"
              compact
              className="flex-1 whitespace-nowrap"
            />
          ) : (
            <button
              type="button"
              onClick={openProduct}
              className="flex-1 rounded-full border border-border px-3 py-2 text-[11px] font-semibold text-muted"
            >
              View
            </button>
          )}

          {product.qc_link ? (
            <a
              href={product.qc_link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackProductContext("qc_click", product, "product_card")}
              className="rounded-full border border-accent/40 px-2.5 py-2 text-[11px] font-black text-accent hover:bg-accent/10"
            >
              QC
            </a>
          ) : null}

          <button
            type="button"
            onClick={() => shareProduct(product, displayName).catch(() => {})}
            aria-label="Share product"
            className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted sm:flex transition-colors hover:border-accent/40 hover:text-accent"
          >
            ↗
          </button>
        </div>
      </div>
    </article>
  );
}
