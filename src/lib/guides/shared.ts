export const CORE_LINKS = [
  { href: "/guides", label: "All guides" },
  { href: "/boonbuy-questions", label: "BoonBuy questions" },
  { href: "/about", label: "About BoonBuy Finds" },
  { href: "/contact", label: "Contact" },
  { href: "/trending", label: "Trending finds" },
  { href: "/latest-finds", label: "Recently added" },
  { href: "/categories", label: "Browse categories" },
  { href: "/brands", label: "Browse brands" },
] as const;

export function guidePath(slug: string) {
  return `/guides/${slug}`;
}
