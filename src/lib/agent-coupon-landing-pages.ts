import {
  BOONBUY_COUPON_URL,
  BOONBUY_SHIPPING_COUPON_CTA,
  BOONBUY_SHIPPING_DISCOUNT_PERCENT,
} from "./boonbuy-affiliate";
import {
  SEO_AGENTS,
  type SeoAgentDefinition,
  buildCouponFooterLinks,
} from "./agent-seo-shared";
import {
  BOONBUY_OFFER_DESCRIPTION,
  BOONBUY_OFFER_HEADLINE,
} from "./constants";
import { SEO_YEAR } from "@/lib/seo-year";

export type AgentCouponLandingConfig = {
  slug: string;
  path: string;
  agent: SeoAgentDefinition;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  keywordLine: string;
  ctaLabel: string;
  couponUrl: string;
  offerHeadline: string;
  offerDescription: string;
  keywords: string[];
  footerLinks: { href: string; label: string }[];
  relatedDeals: { href: string; label: string }[];
  /** When set, variants consolidate link equity onto the primary hub. */
  canonicalPath?: string;
};

type CouponPageVariant = {
  slug: string;
  titleSuffix: string;
  metaDescription: string;
  intro: string;
  keywordLine: string;
};

const EXTRA_BOONBUY_VARIANTS: CouponPageVariant[] = [
  {
    slug: "boonbuy-coupon",
    titleSuffix: `BoonBuy Coupon ${SEO_YEAR} | ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% Off Shipping`,
    metaDescription: `Claim the BoonBuy coupon for up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping in ${SEO_YEAR}. Verified invite link, promo code savings, and haul discounts.`,
    intro: `Looking for a BoonBuy coupon? New BoonBuy accounts get a ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping coupon plus a shipping coupon pack at sign-up. Registering through our invite link supports BoonBuy Finds.`,
    keywordLine:
      "Searching for a BoonBuy coupon, BoonBuy coupon code, or BoonBuy shipping coupon? Claim the verified offer below.",
  },
  {
    slug: "best-boonbuy-coupon",
    titleSuffix: `Best BoonBuy Coupon ${SEO_YEAR} | ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% Shipping Off`,
    metaDescription: `Best BoonBuy coupon for ${SEO_YEAR} — up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping with a verified invite. Claim savings before your next haul.`,
    intro: `The best BoonBuy coupon right now is the new-user shipping discount: up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping when you register through our invite link.`,
    keywordLine:
      "Want the best BoonBuy coupon, best BoonBuy promo code, or best BoonBuy shipping deal? Start with the offer below.",
  },
  {
    slug: "boonbuy-shipping-coupon",
    titleSuffix: `BoonBuy Shipping Coupon | ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% Off Freight`,
    metaDescription: `BoonBuy shipping coupon for up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off international freight. Verified signup link for new BoonBuy accounts in ${SEO_YEAR}.`,
    intro: `BoonBuy shipping is often the biggest haul cost. Claim our BoonBuy shipping coupon for up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping on eligible new accounts.`,
    keywordLine:
      "Looking for a BoonBuy shipping coupon, BoonBuy freight discount, or BoonBuy shipping promo? Claim it below.",
  },
  {
    slug: "boonbuy-discount",
    titleSuffix: `BoonBuy Discount ${SEO_YEAR} | ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% Coupons & Savings`,
    metaDescription: `Claim a verified BoonBuy discount for up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping in ${SEO_YEAR}. Latest coupons, promo codes, and voucher deals.`,
    intro: `BoonBuy discount savings on curated finds, products with QC photos linked, and spreadsheet links — plus the new-user coupon of up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping.`,
    keywordLine:
      "Looking for a BoonBuy discount, BoonBuy savings, or BoonBuy voucher codes? Claim the verified offer below.",
  },
  {
    slug: "boonbuy-promo",
    titleSuffix: `BoonBuy Promo ${SEO_YEAR} | Coupon Codes & ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% Off Shipping`,
    metaDescription: `Get the latest BoonBuy promo codes and up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping for ${SEO_YEAR}. Click below to claim verified savings instantly.`,
    intro: `Redeem the latest BoonBuy promo on curated finds and spreadsheet products, including the ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% shipping coupon for new users.`,
    keywordLine:
      "Searching for a BoonBuy promo, BoonBuy promo code, or daily BoonBuy coupon? Claim the verified offer below.",
  },
  {
    slug: "boonbuy-promo-code",
    titleSuffix: `BoonBuy Promo Code ${SEO_YEAR} | ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% Off Shipping`,
    metaDescription: `Use a verified BoonBuy promo code path for up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping in ${SEO_YEAR}. Claim via invite signup on BoonBuy Finds.`,
    intro: `Need a BoonBuy promo code? New accounts get up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping with BoonBuy's new-user coupons — sign up through our invite to support the site, then shop QC finds on BoonBuy Finds.`,
    keywordLine:
      "Searching for a BoonBuy promo code, BoonBuy coupon code, or BoonBuy discount code? Claim the offer below.",
  },
  {
    slug: "boonbuy-coupon-code",
    titleSuffix: `BoonBuy Coupon Code ${SEO_YEAR} | Verified ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% Shipping Offer`,
    metaDescription: `BoonBuy coupon code alternative for ${SEO_YEAR} — claim up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping with a verified BoonBuy Finds invite link.`,
    intro: `Looking for a BoonBuy coupon code? New accounts get the current shipping coupon (up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off) automatically at sign-up — no need to hunt expired influencer codes.`,
    keywordLine:
      "Want a BoonBuy coupon code, BoonBuy voucher code, or working BoonBuy discount code? Start with the verified claim button.",
  },
  {
    slug: "boonbuy-invite",
    titleSuffix: `BoonBuy Invite ${SEO_YEAR} | ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% Shipping Coupon Link`,
    metaDescription: `The BoonBuy invite link from BoonBuy Finds. New BoonBuy accounts get up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping with the new-user coupon pack.`,
    intro: `This is the BoonBuy invite used across BoonBuy Finds. Register with it to claim up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping, then browse spreadsheet finds with QC references.`,
    keywordLine:
      "Looking for a BoonBuy invite, BoonBuy referral link, or BoonBuy invite coupon? Claim it below.",
  },
  {
    slug: "boonbuy-invite-code",
    titleSuffix: `BoonBuy Invite Code ${SEO_YEAR} | Claim ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% Off Shipping`,
    metaDescription: `BoonBuy invite code via BoonBuy Finds — new accounts get up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping, then shop Weidian & Taobao finds.`,
    intro: `Sign up on BoonBuy through our invite code link (it supports this site); new accounts get the shipping coupon (up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off) automatically. Then use BoonBuy Finds to pick products with QC photos linked.`,
    keywordLine:
      "Searching for a BoonBuy invite code, BoonBuy referral code, or BoonBuy signup code? Use the direct link below.",
  },
  {
    slug: "boonbuy-voucher",
    titleSuffix: `BoonBuy Voucher ${SEO_YEAR} | ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% Shipping Savings`,
    metaDescription: `Claim a BoonBuy voucher-style shipping discount — up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off freight for new accounts via BoonBuy Finds.`,
    intro: `BoonBuy vouchers usually mean shipping savings. BoonBuy currently gives new accounts up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping; registering with the BoonBuy Finds invite supports this site.`,
    keywordLine:
      "Looking for a BoonBuy voucher, BoonBuy shipping voucher, or BoonBuy coupon voucher? Claim the verified offer below.",
  },
  {
    slug: "boonbuy-deals",
    titleSuffix: `BoonBuy Deals ${SEO_YEAR} | Coupons, Finds & ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% Shipping Off`,
    metaDescription: `BoonBuy deals for ${SEO_YEAR} — claim up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping, then shop budget finds, QC picks, and spreadsheet deals on BoonBuy Finds.`,
    intro: `Stack BoonBuy deals the smart way: claim up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping first, then browse under-$30 finds and trending spreadsheet picks on BoonBuy Finds.`,
    keywordLine:
      "Searching for BoonBuy deals, BoonBuy coupons, or cheap BoonBuy finds? Claim shipping savings below, then open deals.",
  },
];

function buildVariants(agent: SeoAgentDefinition): CouponPageVariant[] {
  return [
    {
      slug: `${agent.slug}-coupons`,
      titleSuffix: `${agent.name} Coupons ${SEO_YEAR} | Best Promo & Discount Codes`,
      metaDescription: `Get the latest verified ${agent.name} coupons, promo codes, and discounts for ${SEO_YEAR}. Click below to claim your savings instantly.`,
      intro: `Save money on verified ${agent.name} finds and spreadsheet products using the latest ${agent.name} coupons. Click below to claim your discount.`,
      keywordLine: `Looking for ${agent.name} coupons, ${agent.name} coupon codes, or ${agent.name} savings? Start here.`,
    },
    {
      slug: `best-${agent.slug}-coupons`,
      titleSuffix: `Best ${agent.name} Coupons ${SEO_YEAR} | Verified Promo & Discount Codes`,
      metaDescription: `Find the best ${agent.name} coupons and verified promo codes for ${SEO_YEAR}. Claim discounts and savings on your next haul.`,
      intro: `Compare the best ${agent.name} coupons for curated finds, QC photos, and spreadsheet picks. Click below to claim the top ${agent.name} discount today.`,
      keywordLine: `Searching for best ${agent.name} coupons, best ${agent.name} promo codes, or the best ${agent.name} deals in ${SEO_YEAR}? This page has you covered.`,
    },
    {
      slug: `${agent.slug}-coupons-2026`,
      titleSuffix: `${agent.name} Coupons 2026 | Latest Promo Codes & Discounts`,
      metaDescription: `Get ${agent.name} coupons 2026 with verified promo codes, discounts, and voucher savings. Claim your offer in one click.`,
      intro: `Use the latest ${agent.name} coupons 2026 on curated finds and spreadsheet products. Click below to claim your 2026 ${agent.name} discount.`,
      keywordLine: `Need ${agent.name} coupons 2026, a current ${agent.name} voucher, or fresh ${agent.name} promo codes? Claim the latest offer below.`,
    },
    ...(agent.slug === "boonbuy" ? EXTRA_BOONBUY_VARIANTS : []),
  ];
}

function buildKeywords(agent: SeoAgentDefinition): string[] {
  const agentLower = agent.name.toLowerCase();

  return [
    `${agentLower} coupons`,
    `best ${agentLower} coupons`,
    `${agentLower} coupons 2026`,
    `${agentLower} discount`,
    `${agentLower} promo`,
    `${agentLower} voucher`,
    `${agentLower} coupon code`,
    `${agentLower} savings`,
    `${agentLower} deals`,
  ];
}

function buildPageConfig(
  agent: SeoAgentDefinition,
  variant: CouponPageVariant,
  siblingVariants: CouponPageVariant[]
): AgentCouponLandingConfig {
  const path = `/${variant.slug}`;

  return {
    slug: variant.slug,
    path,
    agent,
    title: variant.titleSuffix,
    metaDescription: variant.metaDescription,
    h1: `${agent.name} Coupons & Promo Codes`,
    intro: variant.intro,
    keywordLine: variant.keywordLine,
    ctaLabel: `Claim ${agent.name} Coupon`,
    couponUrl:
      agent.slug === "boonbuy" ? BOONBUY_COUPON_URL : agent.signupUrl,
    offerHeadline: agent.offerHeadline,
    offerDescription: agent.offerDescription,
    keywords: buildKeywords(agent),
    footerLinks: buildCouponFooterLinks(
      agent,
      path,
      siblingVariants.map((entry) => ({
        href: `/${entry.slug}`,
        label: entry.titleSuffix.split(" | ")[0],
      }))
    ),
    relatedDeals: [
      { href: "/latest-finds", label: "Deals under $30" },
      { href: "/boonbuy-coupons", label: "BoonBuy coupons" },
      { href: "/boonbuy-questions", label: "BoonBuy questions" },
      { href: "/boonbuy-spreadsheet", label: "Best BoonBuy spreadsheet" },
      { href: agent.findsPath, label: `${agent.name} finds catalog` },
      { href: `/telegram-${agent.slug}`, label: `${agent.name} Telegram` },
    ],
  };
}

const ALL_VARIANTS = SEO_AGENTS.flatMap((agent) => {
  const variants = buildVariants(agent);
  return variants.map((variant) =>
    buildPageConfig(agent, variant, variants)
  );
});

export const AGENT_COUPON_LANDING_PAGES: Record<string, AgentCouponLandingConfig> =
  Object.fromEntries(ALL_VARIANTS.map((page) => [page.slug, page]));

export const AGENT_COUPON_LANDING_SLUGS = ALL_VARIANTS.map((page) => page.slug);

export function getAgentCouponLandingPage(
  slug: string
): AgentCouponLandingConfig | undefined {
  return AGENT_COUPON_LANDING_PAGES[slug];
}

const BOONBUY_COUPON_SEO_OVERRIDES: Record<
  string,
  Partial<AgentCouponLandingConfig>
> = {
  "boonbuy-coupons": {
    title: `Best BoonBuy Coupons & Shipping Discounts ${SEO_YEAR} | BoonBuy Finds`,
    metaDescription: `Claim verified BoonBuy coupons and up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping with invite signup. Current offer, how to claim, FAQ, and shipping discount guidance on BoonBuy Finds.`,
    h1: "Best BoonBuy Coupons & Shipping Discounts",
    intro: `Get BoonBuy coupons that matter — up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping when you register with our invite. Then browse spreadsheet finds, QC photos, and direct checkout links on BoonBuy Finds.`,
    ctaLabel: BOONBUY_SHIPPING_COUPON_CTA,
    offerHeadline: BOONBUY_OFFER_HEADLINE,
    offerDescription: BOONBUY_OFFER_DESCRIPTION,
    keywords: [
      "boonbuy coupons",
      "boonbuy coupon",
      "boonbuy coupon code",
      "boonbuy shipping coupon",
      "boonbuy promo code",
      "boonbuy referral code",
      "best boonbuy coupon",
      `boonbuy coupons ${SEO_YEAR}`,
    ],
  },
  "best-boonbuy-coupons": {
    title: `Best BoonBuy Coupons | ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% Shipping Discount Codes`,
    metaDescription: `Best BoonBuy coupons for ${SEO_YEAR} — up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping with a verified invite. Claim before your next haul.`,
    h1: "Best BoonBuy Coupons",
    intro: `The best BoonBuy coupons focus on shipping. New accounts get up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping with BoonBuy's new-user coupons — then use BoonBuy Finds to shop spreadsheet finds with QC photos linked.`,
    ctaLabel: BOONBUY_SHIPPING_COUPON_CTA,
    offerHeadline: BOONBUY_OFFER_HEADLINE,
    offerDescription: BOONBUY_OFFER_DESCRIPTION,
  },
  "boonbuy-coupons-2026": {
    title: `BoonBuy Coupons 2026 | Claim ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% Shipping Discount`,
    metaDescription: `BoonBuy coupons 2026 with up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping. Official BoonBuy Finds coupon pages and verified signup links.`,
    h1: "BoonBuy Coupons 2026",
    intro: `Updated for 2026: claim BoonBuy coupons including up to ${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping, then shop direct Weidian and Taobao finds on BoonBuy Finds.`,
    ctaLabel: BOONBUY_SHIPPING_COUPON_CTA,
    offerHeadline: BOONBUY_OFFER_HEADLINE,
    offerDescription: BOONBUY_OFFER_DESCRIPTION,
  },
  "boonbuy-coupon": {
    h1: "BoonBuy Coupon",
    ctaLabel: BOONBUY_SHIPPING_COUPON_CTA,
    offerHeadline: BOONBUY_OFFER_HEADLINE,
    offerDescription: BOONBUY_OFFER_DESCRIPTION,
  },
  "best-boonbuy-coupon": {
    h1: "Best BoonBuy Coupon",
    ctaLabel: BOONBUY_SHIPPING_COUPON_CTA,
    offerHeadline: BOONBUY_OFFER_HEADLINE,
    offerDescription: BOONBUY_OFFER_DESCRIPTION,
  },
  "boonbuy-shipping-coupon": {
    h1: "BoonBuy Shipping Coupon",
    ctaLabel: BOONBUY_SHIPPING_COUPON_CTA,
    offerHeadline: BOONBUY_OFFER_HEADLINE,
    offerDescription: BOONBUY_OFFER_DESCRIPTION,
  },
  "boonbuy-promo-code": {
    h1: "BoonBuy Promo Code",
    ctaLabel: BOONBUY_SHIPPING_COUPON_CTA,
    offerHeadline: BOONBUY_OFFER_HEADLINE,
    offerDescription: BOONBUY_OFFER_DESCRIPTION,
    keywords: [
      "boonbuy promo code",
      "boonbuy coupon code",
      "boonbuy discount code",
      "boonbuy coupons",
      `${BOONBUY_SHIPPING_DISCOUNT_PERCENT}% off shipping boonbuy`,
    ],
  },
  "boonbuy-coupon-code": {
    h1: "BoonBuy Coupon Code",
    ctaLabel: BOONBUY_SHIPPING_COUPON_CTA,
    offerHeadline: BOONBUY_OFFER_HEADLINE,
    offerDescription: BOONBUY_OFFER_DESCRIPTION,
    keywords: [
      "boonbuy coupon code",
      "boonbuy coupon",
      "boonbuy coupons",
      "boonbuy promo code",
      "best boonbuy coupons",
    ],
  },
  "boonbuy-invite": {
    h1: "BoonBuy Invite",
    ctaLabel: BOONBUY_SHIPPING_COUPON_CTA,
    offerHeadline: BOONBUY_OFFER_HEADLINE,
    offerDescription: BOONBUY_OFFER_DESCRIPTION,
    keywords: [
      "boonbuy invite",
      "boonbuy invite code",
      "boonbuy referral",
      "boonbuy coupons",
      "boonbuy shipping coupon",
    ],
  },
  "boonbuy-invite-code": {
    h1: "BoonBuy Invite Code",
    ctaLabel: BOONBUY_SHIPPING_COUPON_CTA,
    offerHeadline: BOONBUY_OFFER_HEADLINE,
    offerDescription: BOONBUY_OFFER_DESCRIPTION,
    keywords: [
      "boonbuy invite code",
      "boonbuy invite",
      "boonbuy discount code",
      "boonbuy coupon",
      "boonbuy referral code",
    ],
  },
  "boonbuy-voucher": {
    h1: "BoonBuy Voucher",
    ctaLabel: BOONBUY_SHIPPING_COUPON_CTA,
    offerHeadline: BOONBUY_OFFER_HEADLINE,
    offerDescription: BOONBUY_OFFER_DESCRIPTION,
    keywords: [
      "boonbuy voucher",
      "boonbuy coupon",
      "boonbuy shipping voucher",
      "boonbuy discount",
      "boonbuy coupons",
    ],
  },
  "boonbuy-deals": {
    h1: "BoonBuy Deals",
    ctaLabel: BOONBUY_SHIPPING_COUPON_CTA,
    offerHeadline: BOONBUY_OFFER_HEADLINE,
    offerDescription: BOONBUY_OFFER_DESCRIPTION,
    keywords: [
      "boonbuy deals",
      "boonbuy coupons",
      "cheap boonbuy finds",
      "boonbuy discount",
      "best boonbuy coupons",
    ],
  },
};

for (const [slug, override] of Object.entries(BOONBUY_COUPON_SEO_OVERRIDES)) {
  if (!AGENT_COUPON_LANDING_PAGES[slug]) continue;
  AGENT_COUPON_LANDING_PAGES[slug] = {
    ...AGENT_COUPON_LANDING_PAGES[slug],
    ...override,
  };
}

/** Primary coupon hubs keep self-canonicals; extras consolidate to the agent hub. */
const PRIMARY_COUPON_SLUGS = new Set([
  ...SEO_AGENTS.map((agent) => `${agent.slug}-coupons`),
  "boonbuy-shipping-coupon",
]);

for (const page of Object.values(AGENT_COUPON_LANDING_PAGES)) {
  if (PRIMARY_COUPON_SLUGS.has(page.slug)) {
    page.canonicalPath = page.path;
    continue;
  }
  page.canonicalPath = `/${page.agent.slug}-coupons`;
}

export function isPrimaryCouponLandingSlug(slug: string): boolean {
  return PRIMARY_COUPON_SLUGS.has(slug);
}
