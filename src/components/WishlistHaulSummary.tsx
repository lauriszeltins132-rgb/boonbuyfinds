"use client";

import { useState } from "react";
import { usePreferences } from "@/context/PreferencesContext";
import { trackConversion } from "@/lib/analytics-events";
import { formatPrice } from "@/lib/currency";
import { summarizeHaul } from "@/lib/haul";
import type { Product } from "@/lib/types";

export default function WishlistHaulSummary({ products }: { products: Product[] }) {
  const { currency } = usePreferences();
  const [copied, setCopied] = useState(false);
  const haul = summarizeHaul(products);

  async function copy() {
    try {
      await navigator.clipboard.writeText(haul.text);
      setCopied(true);
      trackConversion("haul_copy", { location: "wishlist", cta_location: "wishlist" });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-strong bg-background/60 p-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-muted">Haul estimate</p>
        <p className="mt-1 text-2xl font-black text-foreground">{formatPrice(haul.subtotal, currency)}</p>
        <p className="mt-1 text-xs text-muted">
          {haul.items.length} item{haul.items.length === 1 ? "" : "s"}
          {haul.unpriced ? ` · ${haul.unpriced} priced at checkout` : ""} · shipping not included
        </p>
      </div>
      <button
        type="button"
        onClick={copy}
        className="rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-white hover:bg-accent-hover"
      >
        {copied ? "Copied ✓" : "Copy haul list"}
      </button>
    </div>
  );
}
