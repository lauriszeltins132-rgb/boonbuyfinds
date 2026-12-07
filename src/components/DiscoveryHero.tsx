import Image from "next/image";
import Link from "next/link";
import HeroLandingCtas from "@/components/HeroLandingCtas";
import HeroSearch from "@/components/HeroSearch";
import LiveSiteSignals from "@/components/LiveSiteSignals";
import TrustStrip from "@/components/TrustStrip";
import {
  PUBLIC_CATALOG_COUNT,
  PUBLIC_QC_COUNT,
} from "@/lib/catalog-count-public";
import {
  HERO_LANDING_SUBTITLE,
  HERO_LANDING_TITLE,
} from "@/lib/boonbuy-seo-hub";
import { getDisplayBrand, getDisplayProductName } from "@/lib/product-validation";
import { getSearchIndex } from "@/lib/search-suggestions";
import { getProductHref } from "@/lib/slugs";
import type { Product } from "@/lib/types";

const TILT = ["-rotate-3", "rotate-2", "rotate-3", "-rotate-2"];

/** Desktop "showroom" tiles flanking the search — real catalog photos, untouched. */
function HeroTile({ product, index }: { product: Product; index: number }) {
  const name = getDisplayProductName(product);
  const brand = getDisplayBrand(product);
  return (
    <Link
      href={getProductHref(product)}
      className={`hero-tile group relative block w-full max-w-[220px] overflow-hidden rounded-2xl border border-border bg-panel shadow-[0_18px_40px_rgba(0,0,0,0.35)] transition duration-300 hover:rotate-0 hover:border-accent/50 ${TILT[index % TILT.length]}`}
      style={{ animationDelay: `${index * 0.6}s` }}
    >
      <div className="relative aspect-square bg-tile">
        <Image
          src={product.image}
          alt={brand ? `${brand} ${name}` : name}
          fill
          sizes="220px"
          className="object-contain p-[6%]"
        />
      </div>
      <div className="flex items-center justify-between gap-2 px-3 py-2">
        <p className="truncate text-xs font-bold">{name}</p>
        {product.qc_link ? (
          <span className="shrink-0 rounded-full bg-accent/15 px-1.5 py-0.5 text-[10px] font-black text-accent">
            QC
          </span>
        ) : null}
      </div>
    </Link>
  );
}

export default function DiscoveryHero({ products = [] }: { products?: Product[] }) {
  const searchIndex = getSearchIndex().map(
    ({ label, href, type, keywords, priority }) => ({
      label,
      href,
      type,
      keywords,
      priority,
    })
  );
  const tiles = products.filter((product) => product.image).slice(0, 4);

  return (
    <section className="hero-showroom relative overflow-hidden border-b border-border/50 px-4 pb-5 pt-6 sm:px-6 sm:pb-8 sm:pt-12">
      <div className="mx-auto grid max-w-7xl items-center gap-6 lg:grid-cols-[1fr_minmax(0,680px)_1fr]">
        <div className="hidden flex-col items-end gap-5 lg:flex">
          {tiles.slice(0, 2).map((product, index) => (
            <HeroTile key={product.id} product={product} index={index} />
          ))}
        </div>

        <div className="text-center">
          <p className="text-[11px] font-black uppercase tracking-[0.22em] text-accent">
            The independent BoonBuy product index
          </p>
          <h1 className="mt-3 text-[2.6rem] font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            {HERO_LANDING_TITLE.replace(/ Finds$/, "")}{" "}
            <span className="text-accent">Finds</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-[15px]">
            {HERO_LANDING_SUBTITLE}
          </p>

          <div className="mx-auto mt-5 max-w-[680px] sm:mt-6">
            <HeroSearch searchIndex={searchIndex} />
          </div>

          <p className="mx-auto mt-3 text-xs text-muted/80 sm:text-sm">
            {PUBLIC_CATALOG_COUNT} indexed finds · {PUBLIC_QC_COUNT} QC references
          </p>

          <HeroLandingCtas />

          <LiveSiteSignals />
        </div>

        <div className="hidden flex-col items-start gap-5 lg:flex">
          {tiles.slice(2, 4).map((product, index) => (
            <HeroTile key={product.id} product={product} index={index + 2} />
          ))}
        </div>
      </div>

      <div className="mx-auto mt-5 max-w-7xl sm:mt-7">
        <TrustStrip compact />
      </div>
    </section>
  );
}
