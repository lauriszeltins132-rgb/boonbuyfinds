"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { toBoonBuyLink } from "@/lib/catalog-import";
import { trackConversion } from "@/lib/analytics-events";

type Listing = { href: string; name: string; hasQc: boolean };

/** Paste a Weidian / Taobao / Tmall / 1688 / BoonBuy link → the same item on BoonBuy. */
export default function LinkConverter() {
  const [input, setInput] = useState("");
  const [listing, setListing] = useState<Listing | null | undefined>(undefined);
  const [copied, setCopied] = useState(false);
  const boonbuyUrl = toBoonBuyLink(input.trim());

  useEffect(() => {
    setListing(undefined);
    if (!boonbuyUrl) return;
    trackConversion("search_used", { location: "link_converter" });
    const controller = new AbortController();
    fetch(`/api/products/by-link?url=${encodeURIComponent(input.trim())}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setListing(data?.listing ?? null))
      .catch(() => {});
    return () => controller.abort();
    // Re-check only when the converted link changes, not on every keystroke.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [boonbuyUrl]);

  async function copy() {
    if (!boonbuyUrl) return;
    try {
      await navigator.clipboard.writeText(boonbuyUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked: the link stays visible to select manually.
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-panel p-4 sm:p-6">
      <label htmlFor="link-converter-input" className="text-sm font-bold text-foreground">
        Product link
      </label>
      <input
        id="link-converter-input"
        type="url"
        inputMode="url"
        autoComplete="off"
        placeholder="https://weidian.com/item.html?itemID=…"
        value={input}
        onChange={(event) => setInput(event.target.value)}
        className="mt-2 w-full rounded-xl border border-border-strong bg-background px-4 py-3 text-base text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
      />

      {input.trim() && !boonbuyUrl ? (
        <p className="mt-3 text-sm text-muted" role="status">
          That isn&apos;t a Weidian, Taobao, Tmall, 1688 or BoonBuy product link. Paste the full item URL.
        </p>
      ) : null}

      {boonbuyUrl ? (
        <div className="mt-4 space-y-3" role="status">
          <p className="break-all rounded-xl bg-surface px-4 py-3 font-mono text-xs text-foreground sm:text-sm">
            {boonbuyUrl}
          </p>
          <div className="flex flex-wrap gap-2">
            <a
              href={boonbuyUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              onClick={() => trackConversion("buy_click", { location: "link_converter", cta_location: "link_converter" })}
              className="inline-flex rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-white hover:bg-accent-hover"
            >
              Open on BoonBuy
            </a>
            <button
              type="button"
              onClick={copy}
              aria-live="polite"
              className="inline-flex rounded-full border border-border-strong px-5 py-2.5 text-sm font-bold text-foreground hover:border-accent/50 hover:text-accent"
            >
              {copied ? "Copied ✓" : "Copy link"}
            </button>
          </div>
          {listing ? (
            <Link href={listing.href} className="block text-sm font-bold text-foreground hover:text-accent">
              In our catalog: {listing.name}
              {listing.hasQc ? " · QC photos" : ""} →
            </Link>
          ) : (
            <p className="text-sm text-muted">
              {listing === null ? "Not in our catalog yet." : "Checking our catalog…"}
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}
