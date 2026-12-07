import { getLiveSiteSignals } from "@/lib/site-signals";

export default function LiveSiteSignals() {
  const signals = getLiveSiteSignals();

  return (
    <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[11px] font-semibold sm:mt-5 sm:text-xs">
      <span className="rounded-full border border-accent/25 bg-accent/8 px-2.5 py-1 text-accent">
        Catalog synced {signals.lastSyncLabel}
      </span>
      <span className="text-muted">{signals.totalIndexedLabel} finds indexed</span>
    </div>
  );
}
