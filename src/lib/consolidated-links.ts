import consolidatedRedirects from "@/data/consolidated-page-redirects.json";

const consolidated = consolidatedRedirects as Record<string, string>;

/** Final URL for an internal href: retired hub pages (docs/CONSOLIDATION-MAP.md) map to the page that replaced them. */
export function finalHref(href: string): string {
  const [path, rest = ""] = href.split(/(?=[?#])/);
  const target = consolidated[path];
  return target ? target : path + rest;
}

/** Resolve every href to its final URL, then drop duplicates and links back to the current page. */
export function uniqueLinks<T extends { href: string }>(links: readonly T[], currentPath?: string): T[] {
  const seen = new Set<string>(currentPath ? [currentPath] : []);
  return links
    .map((link) => ({ ...link, href: finalHref(link.href) }))
    .filter((link) => {
      if (seen.has(link.href)) return false;
      seen.add(link.href);
      return true;
    });
}

/** True when the path is a retired hub page that now redirects. */
export function isRetiredPath(path: string): boolean {
  return Boolean(consolidated[path]);
}
