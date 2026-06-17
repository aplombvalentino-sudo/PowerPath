"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { congestion, type CongestionDatum } from "@/config/mockData";
import { useReducedMotion } from "@/lib/hooks";
import { inViewOnce, easePrecise } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Panel } from "@/components/ui/Panel";
import { Chip } from "@/components/ui/Chip";

/**
 * Active interconnection queue by market. Bar length encodes active queue
 * capacity (GW); a marker on each bar carries the median historical wait, and
 * a faint secondary track behind the bar encodes the historical withdrawal
 * rate. Hovering or focusing a row surfaces a precise readout. Bars grow in on
 * view and collapse to a static frame under reduced motion.
 */

// Sorted descending so the most congested markets read first.
const rows: CongestionDatum[] = [...congestion].sort((a, b) => b.queueGw - a.queueGw);
const maxGw = Math.max(...rows.map((r) => r.queueGw));
const maxWait = Math.max(...rows.map((r) => r.medianWaitYears));

function fmtPct(rate: number): string {
  return `${Math.round(rate * 100)}%`;
}

export function CongestionChart() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState<CongestionDatum["region"] | null>(null);

  const current = active ? rows.find((r) => r.region === active) ?? null : null;

  return (
    <Panel ticks className="p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-semibold tracking-tight text-ink">
            Active interconnection queue by market{" "}
            <span className="font-mono text-2xs text-ink-faint">(GW)</span>
          </h3>
          <p className="text-xs text-ink-dim">
            Bar length = active queue capacity. Marker = median historical wait to energization.
          </p>
        </div>
        <Chip tone="muted">Illustrative</Chip>
      </div>

      <div className="mt-6 flex flex-col gap-2.5">
        {rows.map((r, i) => {
          const widthPct = (r.queueGw / maxGw) * 100;
          const waitPct = (r.medianWaitYears / maxWait) * 100;
          const isActive = active === r.region;
          return (
            <button
              key={r.region}
              type="button"
              onMouseEnter={() => setActive(r.region)}
              onMouseLeave={() => setActive((prev) => (prev === r.region ? null : prev))}
              onFocus={() => setActive(r.region)}
              onBlur={() => setActive((prev) => (prev === r.region ? null : prev))}
              aria-pressed={isActive}
              aria-label={`${r.region}: ${r.queueGw} gigawatts in queue, median wait ${r.medianWaitYears} years, withdrawal rate ${fmtPct(r.withdrawalRate)}`}
              className={cn(
                "group grid w-full grid-cols-[3.5rem_1fr_3rem] items-center gap-3 rounded-lg px-2 py-1.5 text-left transition-colors duration-200 ease-precise sm:grid-cols-[4.5rem_1fr_3.5rem]",
                isActive ? "bg-white/[0.04]" : "hover:bg-white/[0.025]",
              )}
            >
              <span
                className={cn(
                  "font-mono text-xs tracking-wide transition-colors",
                  isActive ? "text-cyan" : "text-ink-dim",
                )}
              >
                {r.region}
              </span>

              <span className="relative block h-6">
                {/* Faint secondary indicator: withdrawal-rate track behind the bar */}
                <span
                  aria-hidden
                  className="absolute inset-y-0 left-0 rounded-sm bg-magenta/10"
                  style={{ width: `${r.withdrawalRate * 100}%` }}
                />
                {/* Primary bar: queue GW */}
                <span className="absolute inset-y-0 left-0 right-0 overflow-hidden rounded-sm">
                  <motion.span
                    className={cn(
                      "absolute inset-y-1 left-0 rounded-sm",
                      isActive ? "bg-cyan/40" : "bg-cyan/22",
                    )}
                    style={{
                      boxShadow: isActive
                        ? "0 0 18px -6px rgba(31,214,255,0.7), inset 0 0 0 1px rgba(31,214,255,0.45)"
                        : "inset 0 0 0 1px rgba(31,214,255,0.22)",
                    }}
                    initial={reduced ? false : { width: 0 }}
                    whileInView={{ width: `${widthPct}%` }}
                    viewport={inViewOnce}
                    transition={{ duration: 0.9, delay: reduced ? 0 : i * 0.05, ease: easePrecise }}
                  />
                </span>
                {/* Median-wait marker, positioned by wait relative to the slowest market */}
                <motion.span
                  aria-hidden
                  className="absolute top-1/2 z-10 h-5 w-[2px] -translate-y-1/2 rounded-full bg-amber"
                  style={{ left: `${waitPct}%`, boxShadow: "0 0 10px -1px rgba(244,176,78,0.8)" }}
                  initial={reduced ? false : { opacity: 0, left: "0%" }}
                  whileInView={{ opacity: 1, left: `${waitPct}%` }}
                  viewport={inViewOnce}
                  transition={{ duration: 0.6, delay: reduced ? 0 : 0.4 + i * 0.05, ease: easePrecise }}
                />
              </span>

              <span className="text-right font-mono text-xs tabular-nums text-ink">
                {r.queueGw}
              </span>
            </button>
          );
        })}
      </div>

      {/* Live readout — updates on hover/focus, with a calm default state */}
      <div
        aria-live="polite"
        className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-4 text-xs"
      >
        {current ? (
          <>
            <span className="font-mono uppercase tracking-eyebrow text-cyan">{current.region}</span>
            <span className="text-ink-dim">
              Queue <span className="font-mono tabular-nums text-ink">{current.queueGw} GW</span>
            </span>
            <span className="text-ink-dim">
              Median wait{" "}
              <span className="font-mono tabular-nums text-amber">
                {current.medianWaitYears.toFixed(1)} yr
              </span>
            </span>
            <span className="text-ink-dim">
              Withdrawal{" "}
              <span className="font-mono tabular-nums text-magenta">
                {fmtPct(current.withdrawalRate)}
              </span>
            </span>
          </>
        ) : (
          <span className="text-ink-faint">
            Hover or focus a market to read its queue depth, median wait and historical withdrawal rate.
          </span>
        )}
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-2xs text-ink-faint">
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden className="h-2 w-3 rounded-sm bg-cyan/40" /> Queue capacity (GW)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden className="h-3 w-[2px] rounded-full bg-amber" /> Median wait (yr)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden className="h-2 w-3 rounded-sm bg-magenta/20" /> Withdrawal rate
        </span>
      </div>
    </Panel>
  );
}
