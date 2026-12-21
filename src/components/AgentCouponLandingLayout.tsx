import { isRetiredPath, uniqueLinks } from "@/lib/consolidated-links";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CopyInviteCodeButton from "@/components/CopyInviteCodeButton";
import RegisterLink from "@/components/RegisterLink";
import SchemaScript from "@/components/SchemaScript";
import {
  buildAgentCouponWebPageSchema,
  buildBreadcrumbSchema,
} from "@/lib/schema";
import type { AgentCouponLandingConfig } from "@/lib/agent-coupon-landing-pages";
import { BOONBUY_INVITE_CODE } from "@/lib/constants";

type AgentCouponLandingLayoutProps = {
  config: AgentCouponLandingConfig;
};

export default function AgentCouponLandingLayout({
  config,
}: AgentCouponLandingLayoutProps) {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: config.h1 },
  ];
  const showInviteBlock = config.agent.useRegisterLink;

  return (
    <>
      <SchemaScript
        data={buildAgentCouponWebPageSchema({
          name: config.h1,
          description: config.metaDescription,
          path: config.path,
          couponUrl: config.couponUrl,
          offerHeadline: config.offerHeadline,
          offerDescription: config.offerDescription,
        })}
      />
      <SchemaScript
        data={buildBreadcrumbSchema(breadcrumbItems, config.path)}
      />

      <Breadcrumbs items={breadcrumbItems} currentPath={config.path} />

      <article className="px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-2xl">
          <section className="overflow-hidden rounded-3xl border border-accent/20 bg-gradient-to-br from-accent/10 via-secondary-soft to-panel-hover p-6 text-center sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              {config.agent.name} · Coupons
            </p>
            <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              {config.h1}
            </h1>
            {showInviteBlock ? (
              <div className="mx-auto mt-5 max-w-md rounded-2xl border border-accent/30 bg-background/70 px-5 py-4 backdrop-blur-sm">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                  Invite code
                </p>
                <p className="mt-2 font-mono text-4xl font-black tracking-wide text-accent">
                  {BOONBUY_INVITE_CODE}
                </p>
                <p className="mt-2 text-sm font-black text-foreground">
                  {config.offerHeadline}
                </p>
                <p className="mt-1 text-xs text-muted">
                  Verified BoonBuy invite link · Confirm live terms on BoonBuy
                </p>
              </div>
            ) : null}
            <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-muted">
              {config.intro}
            </p>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted/80">
              {config.keywordLine}
            </p>
            {showInviteBlock ? null : (
              <>
                <p className="mx-auto mt-4 max-w-md text-sm font-bold text-accent">
                  {config.offerHeadline}
                </p>
                <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-muted">
                  {config.offerDescription}
                </p>
              </>
            )}
            <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              {showInviteBlock ? (
                <CopyInviteCodeButton
                  location={`agent_coupon_${config.slug}_copy`}
                />
              ) : null}
              {config.agent.useRegisterLink ? (
                <RegisterLink
                  location={`agent_coupon_${config.slug}`}
                  className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-3.5 text-sm font-black text-white transition-transform hover:scale-[1.02] hover:bg-accent-hover"
                >
                  {config.ctaLabel}
                </RegisterLink>
              ) : (
                <a
                  href={config.couponUrl}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-3.5 text-sm font-black text-white transition-transform hover:scale-[1.02] hover:bg-accent-hover"
                >
                  {config.ctaLabel}
                </a>
              )}
            </div>
          </section>

          <section className="mt-10 rounded-2xl border border-border bg-surface/20 p-5">
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-muted">
              Related deals
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {uniqueLinks(config.relatedDeals).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="rounded-full border border-border px-3 py-1.5 text-xs font-bold text-foreground/80 hover:border-accent/40 hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <footer className="mt-10 border-t border-border pt-8">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-muted">
              More coupon guides
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {uniqueLinks(config.footerLinks).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="rounded-full border border-border px-3 py-1.5 text-xs font-bold text-foreground/80 hover:border-accent/40 hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </footer>
        </div>
      </article>
    </>
  );
}
