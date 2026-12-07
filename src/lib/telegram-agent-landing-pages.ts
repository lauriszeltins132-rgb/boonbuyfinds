import { buildTelegramFooterLinks } from "./agent-seo-shared";
import { SOCIAL_LINKS } from "./constants";
import { SEO_YEAR } from "@/lib/seo-year";

export type TelegramAgentLandingConfig = {
  slug: string;
  path: string;
  agentName: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  ctaLabel: string;
  telegramUrl: string;
  keywords: string[];
  footerLinks: { href: string; label: string }[];
};

const AGENTS = [
  { slug: "telegram-boonbuy", agentName: "BoonBuy" },
  { slug: "telegram-mulebuy", agentName: "MuleBuy" },
  { slug: "telegram-hipobuy", agentName: "HipoBuy" },
  { slug: "telegram-oopbuy", agentName: "OopBuy" },
  { slug: "telegram-kakobuy", agentName: "Kakobuy" },
] as const;

function buildAgentConfig(
  slug: string,
  agentName: string
): TelegramAgentLandingConfig {
  const agentLower = agentName.toLowerCase();
  const agentSlug = slug.replace("telegram-", "");

  return {
    slug,
    path: `/${slug}`,
    agentName,
    title: `${agentName} Telegram Finds | BoonBuy Finds Channel`,
    metaDescription: `Looking for ${agentName} Telegram finds? This is not the official ${agentName} channel — join the independent BoonBuy Finds Telegram for finds, QC photos and spreadsheet updates.`,
    h1: `${agentName} Telegram Finds`,
    intro: `This page is not run by ${agentName}. For finds, QC photos and spreadsheet links, join the independent BoonBuy Finds Telegram below.`,
    ctaLabel: "Join BoonBuy Finds Telegram",
    telegramUrl: SOCIAL_LINKS.telegram,
    keywords: [
      `telegram ${agentLower}`,
      `${agentLower} telegram`,
      `${agentLower} finds telegram`,
    ],
    footerLinks: buildTelegramFooterLinks(agentSlug),
  };
}

export const TELEGRAM_AGENT_LANDING_PAGES: Record<
  string,
  TelegramAgentLandingConfig
> = Object.fromEntries(
  AGENTS.map((agent) => [
    agent.slug,
    buildAgentConfig(agent.slug, agent.agentName),
  ])
);

export const TELEGRAM_AGENT_LANDING_SLUGS = AGENTS.map((agent) => agent.slug);

export function getTelegramAgentLandingPage(
  slug: string
): TelegramAgentLandingConfig | undefined {
  return TELEGRAM_AGENT_LANDING_PAGES[slug];
}


/** BoonBuy primary Telegram SEO landing — keyword-optimized override */
TELEGRAM_AGENT_LANDING_PAGES["telegram-boonbuy"] = {
  ...TELEGRAM_AGENT_LANDING_PAGES["telegram-boonbuy"],
  title: `BoonBuy Telegram | Join BoonBuy Finds Channel ${SEO_YEAR}`,
  metaDescription:
    `Join BoonBuy Telegram for daily BoonBuy finds, QC photos, spreadsheet updates, and direct links. Official BoonBuy Finds community channel for ${SEO_YEAR}.`,
  h1: "BoonBuy Telegram",
  intro:
    "Looking for BoonBuy Telegram? Join the BoonBuy Finds community channel for daily curated finds, QC photo drops, coupon alerts, and spreadsheet-style product links. This page is the official gateway from BoonBuy Finds — tap the button below to open Telegram.",
  ctaLabel: "Join BoonBuy Telegram",
  keywords: [
    "boonbuy telegram",
    "telegram boonbuy",
    "boonbuy finds telegram",
    `boonbuy telegram ${SEO_YEAR}`,
    "boonbuy qc telegram",
  ],
};
