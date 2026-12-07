"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/lib/types";
import BuyWithAgentButton from "./agents/BuyWithAgentButton";

/** Mobile-only buy bar that appears once the main CTA scrolls out of view. */
export default function ProductStickyBuyBar({
  product,
  name,
  price,
  targetId,
}: {
  product: Product;
  name: string;
  price: string;
  targetId: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target) return;
    // Scroll check, not IntersectionObserver: jumps past the CTA (restored scroll, anchors) must count too.
    const update = () => setVisible(target.getBoundingClientRect().bottom < 0);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [targetId]);

  useEffect(() => {
    document.documentElement.classList.toggle("has-mobile-sticky-offer", visible);
    return () => document.documentElement.classList.remove("has-mobile-sticky-offer");
  }, [visible]);

  if (!product.affiliate_link) return null;

  return (
    <div
      className={`pdp-sticky-bar fixed inset-x-0 z-[75] border-t border-border bg-panel/95 px-3 py-2 backdrop-blur-md transition-transform duration-300 sm:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-[calc(100%+5rem)]"
      }`}
      style={{ bottom: "calc(2.65rem + env(safe-area-inset-bottom, 0px))" }}
      inert={!visible}
    >
      <div className="mx-auto flex max-w-lg items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-bold">{name}</p>
          <p className="text-sm font-black text-accent">{price}</p>
        </div>
        <BuyWithAgentButton
          product={product}
          location="product_page_sticky"
          className="min-h-11 shrink-0 !px-5"
        />
      </div>
    </div>
  );
}
