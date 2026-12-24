import type { ComponentProps } from "react";
import Link from "next/link";
import BuyWithAgentButton from "@/components/agents/BuyWithAgentButton";
import { formatProductPrice } from "@/lib/pricing";
import { getProductHref } from "@/lib/slugs";
import type { Product } from "@/lib/types";

/** Spreadsheet-style rows: item, price, QC status, BoonBuy button. */
export default function SheetRowsTable({ rows, location }: {
  rows: Product[];
  location: ComponentProps<typeof BuyWithAgentButton>["location"];
}) {
  return (
    <div className="mt-3 -mx-1 overflow-x-auto sm:mx-0">
      <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border bg-surface/40">
            {["Item", "Price", "QC", "Buy"].map((h) => (
              <th
                key={h}
                scope="col"
                className="px-3 py-3 text-xs font-bold uppercase tracking-[0.12em] text-muted"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((product) => (
            <tr key={product.id} className="border-b border-border/60">
              <td className="px-3 py-2.5">
                <Link
                  href={getProductHref(product)}
                  className="font-semibold text-foreground hover:text-accent"
                >
                  {product.product_name}
                </Link>
              </td>
              <td className="whitespace-nowrap px-3 py-2.5 text-muted">
                {formatProductPrice(product.price, "USD", product.price_conflict)}
              </td>
              <td className="whitespace-nowrap px-3 py-2.5 text-muted">
                {product.qc_link?.trim() ? "QC photos linked" : "No QC photos linked yet"}
              </td>
              <td className="px-3 py-2.5">
                <BuyWithAgentButton product={product} location={location} compact />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
