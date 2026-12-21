"use client";

import { useState } from "react";

// Common dimensional-weight divisors used by international lines (cm³ per kg). The line on BoonBuy decides which applies.
const DIVISORS = [5000, 6000] as const;

function toNumber(value: string): number {
  const n = Number.parseFloat(value.replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/** Estimates chargeable weight only. It never shows a price: BoonBuy quotes freight live per line. */
export default function VolumetricWeightCalculator() {
  const [dims, setDims] = useState({ length: "40", width: "30", height: "20", weight: "2" });
  const [l, w, h, actual] = [dims.length, dims.width, dims.height, dims.weight].map(toNumber);
  const volume = l * w * h;

  const field = (key: keyof typeof dims, label: string, unit: string) => (
    <label className="flex flex-col gap-1 text-xs font-bold uppercase tracking-[0.12em] text-muted">
      {label} ({unit})
      <input
        inputMode="decimal"
        value={dims[key]}
        onChange={(e) => setDims({ ...dims, [key]: e.target.value })}
        className="rounded-xl border border-border bg-surface/40 px-3 py-2 text-base font-semibold normal-case tracking-normal text-foreground"
      />
    </label>
  );

  return (
    <section id="shipping-calculator" className="mt-10 scroll-mt-24">
      <h2 className="text-xl font-black tracking-tight sm:text-2xl">
        BoonBuy shipping weight calculator
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
        Freight is charged on whichever is higher: the parcel&apos;s real weight or its volumetric
        weight (length × width × height ÷ a divisor). Enter your parcel to see which one you will pay
        for. This estimates weight, not price: BoonBuy shows the live price for each shipping line
        when you submit the parcel.
      </p>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {field("length", "Length", "cm")}
        {field("width", "Width", "cm")}
        {field("height", "Height", "cm")}
        {field("weight", "Real weight", "kg")}
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2" aria-live="polite">
        {DIVISORS.map((divisor) => {
          const volumetric = volume / divisor;
          const chargeable = Math.max(actual, volumetric);
          const bulky = volumetric > actual;
          return (
            <div key={divisor} className="rounded-2xl border border-border bg-surface/30 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">
                Lines using ÷{divisor}
              </p>
              <p className="mt-2 text-2xl font-black text-foreground">
                {chargeable.toFixed(2)} kg charged
              </p>
              <p className="mt-1 text-sm text-muted">
                Volumetric {volumetric.toFixed(2)} kg vs real {actual.toFixed(2)} kg —{" "}
                {bulky
                  ? "you pay for size. A smaller box or removing shoe boxes lowers it."
                  : "you pay for real weight."}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
