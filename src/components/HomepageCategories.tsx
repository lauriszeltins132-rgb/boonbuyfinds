import { finalHref, isRetiredPath, uniqueLinks } from "@/lib/consolidated-links";
import Image from "next/image";
import Link from "next/link";
import { hasExactPrice } from "@/lib/pricing";
import { getProductsByCategorySlug } from "@/lib/products";
import { getAllProductSlugs, getProductBySlug } from "@/lib/slugs";
import type { CategoryInfo } from "@/lib/types";

type HomepageCategoriesProps = {
  categories: CategoryInfo[];
};

/** Label overrides for clearer tile names on the homepage. */
const PRIORITY: { slug: string; label: string }[] = [
  { slug: "shoes", label: "Sneakers" },
  { slug: "hoodies-and-pants", label: "Hoodies & pants" },
  { slug: "coats-and-jackets", label: "Jackets" },
  { slug: "women", label: "Women" },
  { slug: "tshirts-and-shorts", label: "Tees & shorts" },
  { slug: "accessories", label: "Accessories" },
  { slug: "bags", label: "Bags" },
  { slug: "electronics", label: "Tech" },
];

const BUDGETS = [20, 30, 50, 100];

export default function HomepageCategories({
  categories,
}: HomepageCategoriesProps) {
  const bySlug = new Map(
    categories
      .filter((category) => category.group === "category")
      .map((category) => [category.slug, category])
  );

  const tiles = PRIORITY.flatMap(({ slug, label }) => {
    const category = bySlug.get(slug);
    const cover = category ? getProductsByCategorySlug(slug).find((p) => p.image) : null;
    return category && cover ? [{ ...category, label, cover }] : [];
  }).slice(0, 6);

  // One row per listing: the raw catalog repeats listings across feeds, which inflated these counts past the catalog size.
  const priced = getAllProductSlugs()
    .map((slug) => getProductBySlug(slug))
    .filter((product) => product && hasExactPrice(product.price)) as { price: number }[];
  const budgets = BUDGETS.map((max) => ({
    max,
    count: priced.filter((product) => product.price <= max).length,
  }));

  return (
    <section className="px-4 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between gap-3">
          <h2 className="text-xl font-black sm:text-2xl">Shop by category</h2>
          <Link href="/categories" className="text-sm font-bold text-accent hover:underline">
            All categories →
          </Link>
        </div>

        <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
          {tiles.map((tile) => (
            <li key={tile.slug}>
              <Link
                href={tile.href}
                className="category-tile group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-panel transition hover:-translate-y-0.5 hover:border-accent/50"
              >
                <span className="relative block aspect-square bg-tile">
                  <Image
                    src={tile.cover.image}
                    alt=""
                    fill
                    sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 16vw"
                    className="object-contain p-[10%] transition duration-500 group-hover:scale-[1.06]"
                  />
                </span>
                <span className="flex items-baseline justify-between gap-2 px-3 py-2.5">
                  <span className="text-sm font-black leading-tight sm:text-base">{tile.label}</span>
                  <span className="shrink-0 text-[11px] font-semibold text-muted">
                    {tile.count.toLocaleString()}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <h2 className="mr-1 text-sm font-black sm:text-base">Shop by budget</h2>
          {budgets.map(({ max, count }) => (
            <Link
              key={max}
              href={finalHref(`/best-under-${max}`)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface px-4 text-sm font-black hover:border-accent/50 hover:text-accent"
            >
              Under ${max}
              <span className="text-xs font-semibold text-muted">{count}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
