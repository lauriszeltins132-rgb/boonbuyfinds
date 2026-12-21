import type { SeoArchitecturePage } from "@/lib/seo-architecture/types";

type HubBlock = {
  title: string;
  links: { href: string; label: string }[];
};

const CORE_HUB: HubBlock[] = [
  {
    title: "Home & catalog",
    links: [
      { href: "/", label: "Homepage" },
      { href: "/boonbuy-finds", label: "Browse finds" },
      { href: "/ai", label: "BoonBuy AI" },
      { href: "/boonbuy-spreadsheet", label: "BoonBuy spreadsheet" },
      { href: "/boonbuy-qc", label: "BoonBuy QC" },
      { href: "/trending", label: "Trending finds" },
      { href: "/latest-finds", label: "Latest finds" },
    ],
  },
  {
    title: "Community",
    links: [
      { href: "/boonbuy-telegram", label: "BoonBuy Telegram" },
    ],
  },
  {
    title: "Coupons & shipping",
    links: [
      { href: "/boonbuy-coupons", label: "BoonBuy coupons" },
      { href: "/boonbuy-shipping", label: "BoonBuy shipping" },
    ],
  },
  {
    title: "Guides & reviews",
    links: [
      { href: "/guides", label: "All guides" },
      { href: "/boonbuy", label: "BoonBuy hub" },
      { href: "/boonbuy-finds", label: "BoonBuy Finds" },
      { href: "/latest-finds", label: "Latest finds" },
      { href: "/categories/shoes", label: "Sneaker finds" },
      { href: "/boonbuy-questions", label: "BoonBuy questions" },
      { href: "/how-to-use-boonbuy", label: "How to use BoonBuy" },
      { href: "/boonbuy-warehouse", label: "Warehouse guide" },
      { href: "/boonbuy-returns", label: "Returns guide" },
      { href: "/boonbuy-payment", label: "Payment guide" },
      { href: "/best-shopping-agent", label: "Best shopping agent" },
      { href: "/editorial-policy", label: "Editorial policy" },
    ],
  },
];

const COMPARISON_HUB: HubBlock = {
  title: "Agent comparisons",
  links: [
    { href: "/boonbuy-vs-litbuy", label: "BoonBuy vs LitBuy" },
    { href: "/boonbuy-finds", label: "LitBuy finds" },
    { href: "/boonbuy-vs-other-agents", label: "BoonBuy vs Kakobuy" },
    { href: "/boonbuy-vs-oopbuy", label: "BoonBuy vs OopBuy" },
  ],
};

const SPREADSHEET_HUB: HubBlock = {
  title: "Spreadsheet hubs",
  links: [
    { href: "/boonbuy-spreadsheet", label: "Spreadsheet hub" },
    { href: "/boonbuy-spreadsheet", label: "Best spreadsheet" },
    { href: "/categories/shoes", label: "Shoe spreadsheet" },
  ],
};

const CATEGORY_HUB: HubBlock = {
  title: "Category picks",
  links: [
    { href: "/categories/shoes", label: "Best shoes" },
    { href: "/categories/hoodies-and-pants", label: "Best hoodies" },
    { href: "/categories/coats-and-jackets", label: "Best jackets" },
    { href: "/categories/tshirts-and-shorts", label: "Best jerseys" },
    { href: "/categories/electronics", label: "Best tech" },
    { href: "/categories/accessories", label: "Best watches" },
    { href: "/best-budget-finds", label: "Best budget finds" },
    { href: "/trending", label: "Trending finds" },
  ],
};

export function getSeoArchitectureInternalLinks(page: SeoArchitecturePage): HubBlock[] {
  const hubs = [...CORE_HUB];

  if (page.category === "comparison") {
    hubs.push(COMPARISON_HUB);
  } else if (page.category === "spreadsheet") {
    hubs.push(SPREADSHEET_HUB);
  } else if (page.category === "category") {
    hubs.push(CATEGORY_HUB);
  } else if (page.category === "guide") {
    hubs.push({
      title: "Buying guides",
      links: [
        { href: "/how-to-buy-from-taobao", label: "Buy from Taobao" },
        { href: "/how-to-buy-from-weidian", label: "Buy from Weidian" },
        { href: "/boonbuy-shipping", label: "How shipping works" },
        { href: "/boonbuy-warehouse", label: "Warehouse" },
        { href: "/boonbuy-returns", label: "Returns" },
        { href: "/boonbuy-payment", label: "Payment" },
        { href: "/how-to-use-boonbuy", label: "Find best reps" },
        { href: "/boonbuy-qc", label: "QC guide" },
      ],
    });
    hubs.push(CATEGORY_HUB);
  } else if (page.category === "review") {
    hubs.push({
      title: "Agent reviews",
      links: [
        { href: "/best-shopping-agent", label: "Best shopping agent" },
      ],
    });
  } else {
    hubs.push(COMPARISON_HUB, SPREADSHEET_HUB);
  }

  return hubs;
}
