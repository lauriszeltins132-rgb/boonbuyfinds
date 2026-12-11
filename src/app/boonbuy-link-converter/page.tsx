import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import LinkConverter from "@/components/LinkConverter";
import SchemaScript from "@/components/SchemaScript";
import { BOONBUY_INVITE_CODE } from "@/lib/boonbuy-affiliate";
import { buildBreadcrumbSchema, buildFaqSchema, buildWebPageSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

const PATH = "/boonbuy-link-converter";
const TITLE = "BoonBuy Link Converter | Weidian, Taobao & 1688 to BoonBuy";
const DESCRIPTION =
  "Free BoonBuy link converter: paste a Weidian, Taobao, Tmall or 1688 product link and open the same item on BoonBuy. Also shows QC photos if the item is in our catalog.";

const FAQS = [
  {
    question: "Which links does the BoonBuy link converter accept?",
    answer:
      "Weidian item links (itemID=…), Taobao and Tmall item links (id=…), 1688 offer links (1688.com/offer/…) and existing BoonBuy product links. Shortened share links (for example m.tb.cn) must be opened first so you can copy the full item URL.",
  },
  {
    question: "Does converting a link change the price?",
    answer:
      "No. The converter only builds the BoonBuy page for the same marketplace listing. The price, stock and seller are whatever BoonBuy and the seller show at checkout.",
  },
  {
    question: "Why does the converted link include an invite code?",
    answer: `BoonBuy links from BoonBuy Finds carry our invite code ${BOONBUY_INVITE_CODE}. It does not change the item, and it may earn us a referral reward from BoonBuy.`,
  },
  {
    question: "Where do I find QC photos for a converted item?",
    answer:
      "If the listing is already in the BoonBuy Finds catalog, the converter links to its product page, which shows QC references when we have them. Otherwise check BoonBuy's warehouse QC photos after your order arrives.",
  },
];

export const metadata: Metadata = buildPageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

export default function BoonBuyLinkConverterPage() {
  const breadcrumbs = [{ label: "Home", href: "/" }, { label: "BoonBuy Link Converter" }];

  return (
    <>
      <SchemaScript data={buildWebPageSchema({ name: "BoonBuy Link Converter", description: DESCRIPTION, path: PATH })} />
      <SchemaScript data={buildBreadcrumbSchema(breadcrumbs, PATH)} />
      <SchemaScript data={buildFaqSchema(FAQS)} />
      <Breadcrumbs items={breadcrumbs} currentPath={PATH} />

      <article className="px-4 pb-12 pt-4 sm:px-6 sm:pb-16">
        <div className="mx-auto max-w-3xl space-y-8">
          <header>
            <h1 className="text-3xl font-black text-foreground sm:text-4xl">BoonBuy Link Converter</h1>
            <p className="mt-3 text-muted">
              Paste a Weidian, Taobao, Tmall or 1688 product link to open the same item on BoonBuy. If we already
              list it, you also get our product page with QC references.
            </p>
          </header>

          <LinkConverter />

          <section>
            <h2 className="text-xl font-black text-foreground">How it works</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted">
              <li>Copy the full product URL from Weidian, Taobao, Tmall or 1688.</li>
              <li>Paste it above. The BoonBuy link appears instantly.</li>
              <li>
                Open it on BoonBuy to add the item to your cart, or{" "}
                <Link href="/boonbuy-finds" className="font-bold text-accent hover:underline">
                  browse BoonBuy finds
                </Link>{" "}
                with QC photos first.
              </li>
            </ol>
          </section>

          <section>
            <h2 className="text-xl font-black text-foreground">Supported link formats</h2>
            <ul className="mt-3 space-y-1 font-mono text-xs text-muted sm:text-sm">
              <li>weidian.com/item.html?itemID=1234567890</li>
              <li>item.taobao.com/item.htm?id=1234567890</li>
              <li>detail.tmall.com/item.htm?id=1234567890</li>
              <li>detail.1688.com/offer/1234567890.html</li>
              <li>boonbuy.com/product/weidian/1234567890</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-black text-foreground">FAQ</h2>
            <div className="mt-3 space-y-4">
              {FAQS.map((faq) => (
                <div key={faq.question}>
                  <h3 className="font-bold text-foreground">{faq.question}</h3>
                  <p className="mt-1 text-muted">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <p className="text-sm text-muted">
            New to BoonBuy? See the{" "}
            <Link href="/boonbuy-invite-code" className="font-bold text-accent hover:underline">
              BoonBuy invite code
            </Link>{" "}
            and{" "}
            <Link href="/boonbuy-coupons" className="font-bold text-accent hover:underline">
              current coupons
            </Link>
            .
          </p>
        </div>
      </article>
    </>
  );
}
