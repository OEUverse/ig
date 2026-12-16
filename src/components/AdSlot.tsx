import { useEffect, useRef } from "react";
import { SITE } from "../config";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * Responsive AdSense slot.
 *  • Set SITE.adsenseClient in src/config.ts and pass your ad-unit id as `slot`.
 *  • Until configured, a clearly labelled placeholder keeps the layout stable.
 */
export default function AdSlot({ slot, className = "", minHeight = 100 }: { slot?: string; className?: string; minHeight?: number }) {
  const pushed = useRef(false);
  const configured = Boolean(SITE.adsenseClient && slot);

  useEffect(() => {
    if (!configured || pushed.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      /* ignore */
    }
  }, [configured]);

  return (
    <aside className={`mx-auto w-full max-w-5xl px-4 ${className}`} aria-label="Advertisement">
      <p className="mb-1 text-center text-[10px] font-medium uppercase tracking-widest text-slate-400">Advertisement</p>
      {configured ? (
        <ins
          className="adsbygoogle block"
          style={{ display: "block", minHeight }}
          data-ad-client={SITE.adsenseClient}
          data-ad-slot={slot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      ) : (
        <div
          className="flex items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-xs text-slate-400"
          style={{ minHeight }}
        >
          Ad space (AdSense 300×250 / responsive)
        </div>
      )}
    </aside>
  );
}
