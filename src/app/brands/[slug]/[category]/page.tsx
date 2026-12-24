import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SchemaScript from "@/components/SchemaScript";
import SheetRowsTable from "@/components/SheetRowsTable";
import {
  getBrandCategoryPage,
  getBrandCategoryPages,
  getBrandCategoryPagesForBrand,
  getBrandCategoryPath,
} from "@/lib/brand-category-pages";
import { getDatasetSyncedIso } from "@/lib/catalog-meta";
import { formatContentDate } from "@/lib/content-dates";
import { hasExactPrice } from "@/lib/pricing";
import { buildBreadcrumbSchema, buildItemListSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import { SEO_YEAR } from "@/lib/seo-year";
import { SITE_URL } from "@/lib/site";
import { getProductHref } from "@/lib/slugs";
import type { Product } from "@/lib/types";

type Props = { params: Promise<{ slug: string; category: string }> };

const MAX_ROWS = 100;

// Only combos with enough real listings get a page; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getBrandCategoryPages().map((page) => ({ slug: page.brandSlug, category: page.tabSlug }));
}

function summarize(products: Product[]) {
  const qcCount = products.filter((product) => product.qc_link?.trim()).length;
  const prices = products
    .filter((product) => hasExactPrice(product.price) && !product.price_conflict)
    .map((product) => product.price as number)
    .sort((a, b) => a - b);
  return {
    qcCount,
    min: prices[0],
    max: prices[prices.length - 1],
    median: prices.length ? prices[Math.floor(prices.length / 2)] : undefined,
  };
}

function copyFor(brandName: string, tabLabel: string, products: Product[]) {
  const { qcCount, min, max } = summarize(products);
  const count = products.length.toLocaleString("en-US");
  const name = `${brandName} ${tabLabel}`;
  const title = qcCount
    ? `BoonBuy ${name} ${SEO_YEAR} | ${count} Finds, ${qcCount} With QC Photos`
    : `BoonBuy ${name} ${SEO_YEAR} | ${count} Finds With Prices`;
  const priceText = min != null && max != null ? `, $${Math.round(min)}–$${Math.round(max)}` : "";
  const description = `${count} ${name} finds on BoonBuy${priceText}${
    qcCount ? `, ${qcCount} with QC photos linked` : ""
  }. A spreadsheet of every listing with price, QC status and a direct BoonBuy link.`;
  return { title, description };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, category } = await params;
  const page = getBrandCategoryPage(slug, category);
  if (!page) return {};
  const { title, description } = copyFor(page.brandName, page.tabLabel, page.products);
  return {
    ...buildPageMetadata({ title, description, path: getBrandCategoryPath(page) }),
    robots: { index: true, follow: true },
  };
}

export default async function BrandCategoryPage({ params }: Props) {
  const { slug, category } = await params;
  const page = getBrandCategoryPage(slug, category);
  if (!page) notFound();

  const { brandName, tabLabel, products } = page;
  const path = getBrandCategoryPath(page);
  const { description } = copyFor(brandName, tabLabel, products);
  const { qcCount, min, max, median } = summarize(products);
  // QC-linked rows first, then rows with a known price.
  const rank = (p: Product) => (p.qc_link?.trim() ? 0 : 2) + (hasExactPrice(p.price) && !p.price_conflict ? 0 : 1);
  const rows = [...products].sort((a, b) => rank(a) - rank(b)).slice(0, MAX_ROWS);
  const siblings = getBrandCategoryPagesForBrand(page.brandSlug).filter((other) => other.tabSlug !== page.tabSlug);
  const sameCategory = getBrandCategoryPages()
    .filter((other) => other.tabSlug === page.tabSlug && other.brandSlug !== page.brandSlug)
    .slice(0, 12);
  const label = tabLabel.toLowerCase();

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Brands", href: "/brands" },
    { label: brandName, href: `/brands/${page.brandSlug}` },
    { label: tabLabel },
  ];

  return (
    <>
      <SchemaScript data={buildBreadcrumbSchema(breadcrumbs, path)} />
      <SchemaScript
        data={buildItemListSchema({
          name: `${brandName} ${tabLabel} on BoonBuy`,
          description,
          path,
          items: rows.slice(0, 24).map((product, index) => ({
            name: product.product_name,
            url: `${SITE_URL}${getProductHref(product)}`,
            position: index + 1,
          })),
        })}
      />
      <Breadcrumbs items={breadcrumbs} currentPath={path} />

      <section className="px-4 pb-10 pt-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Brand spreadsheet</p>
          <h1 className="mt-3 text-3xl font-black sm:text-4xl">
            BoonBuy {brandName} {tabLabel}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
            {products.length.toLocaleString("en-US")} {brandName} {label} finds
            {qcCount ? `, ${qcCount} with QC photos linked` : ""}
            {min != null && max != null ? `. Prices run $${Math.round(min)}–$${Math.round(max)}` : ""}
            {median != null ? `, median about $${Math.round(median)}` : ""}. Updated{" "}
            {formatContentDate(getDatasetSyncedIso())}. Prices are listing prices at the last sync; confirm the
            live price and size on BoonBuy before you pay.
          </p>
          <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm font-bold">
            <Link href={`/brands/${page.brandSlug}`} className="text-accent hover:underline">
              All {brandName} finds
            </Link>
            <Link href={`/categories/${page.tabSlug}`} className="text-accent hover:underline">
              All {label}
            </Link>
            <Link href="/boonbuy-spreadsheet" className="text-accent hover:underline">
              Full spreadsheet
            </Link>
            <Link href="/boonbuy-coupons" className="text-accent hover:underline">
              Coupons
            </Link>
          </p>

          <h2 className="mt-8 text-xl font-black">
            {brandName} {tabLabel} spreadsheet
          </h2>
          {products.length > MAX_ROWS ? (
            <p className="mt-1 text-sm text-muted">
              Showing the top {MAX_ROWS}, QC photos linked first. See every one on the{" "}
              <Link href={`/brands/${page.brandSlug}`} className="font-bold text-accent hover:underline">
                {brandName} page
              </Link>
              .
            </p>
          ) : null}
          <SheetRowsTable rows={rows} location="brand_category_table" />

          {siblings.length ? (
            <nav aria-label={`More ${brandName}`} className="mt-10">
              <h2 className="text-lg font-black">More {brandName} on BoonBuy</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {siblings.map((other) => (
                  <Link
                    key={other.tabSlug}
                    href={getBrandCategoryPath(other)}
                    className="rounded-full border border-border px-3 py-1.5 text-sm font-semibold hover:border-accent hover:text-accent"
                  >
                    {brandName} {other.tabLabel} ({other.products.length})
                  </Link>
                ))}
              </div>
            </nav>
          ) : null}

          {sameCategory.length ? (
            <nav aria-label={`More ${label}`} className="mt-8">
              <h2 className="text-lg font-black">More {label} by brand</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {sameCategory.map((other) => (
                  <Link
                    key={other.brandSlug}
                    href={getBrandCategoryPath(other)}
                    className="rounded-full border border-border px-3 py-1.5 text-sm font-semibold hover:border-accent hover:text-accent"
                  >
                    {other.brandName} {other.tabLabel}
                  </Link>
                ))}
              </div>
            </nav>
          ) : null}
        </div>
      </section>
    </>
  );
}
