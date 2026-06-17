"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { congestion, type CongestionDatum } from "@/config/mockData";
import { useReducedMotion } from "@/lib/hooks";
import { inViewOnce, easePrecise } from "@/lib/motion";
import { mapRange, clamp, cn } from "@/lib/utils";
import { Panel } from "@/components/ui/Panel";
import { Chip } from "@/components/ui/Chip";

/**
 * Stylized interconnection risk map. One labeled point per market:
 *   x = median historical wait (years)        — further right is slower
 *   y = historical withdrawal rate (%)         — higher is more attrition
 *   size = active queue capacity (GW)          — bigger queue, bigger dot
 *   color = derived composite risk             — worse = magenta, better = cyan
 * Hovering or focusing a point highlights it with a readout. The plot reduces
 * to a static frame under reduced motion.
 */

// SVG coordinate system (a viewBox the chart scales into).
const VB_W = 560;
const VB_H = 400;
const PAD = { top: 28, right: 28, bottom: 52, left: 56 };
const plotW = VB_W - PAD.left - PAD.right;
const plotH = VB_H - PAD.top - PAD.bottom;

// Domains, padded slightly beyond the data so points never sit on an axis.
const X_MIN = 2.0;
const X_MAX = 4.6;
const Y_MIN = 0.5;
const Y_MAX = 0.78;

const maxGw = Math.max(...congestion.map((c) => c.queueGw));

/** Composite risk 0–1: slower waits and higher withdrawals are worse. */
function riskOf(d: CongestionDatum): number {
  const waitN = clamp(mapRange(d.medianWaitYears, X_MIN, X_MAX, 0, 1), 0, 1);
  const withN = clamp(mapRange(d.withdrawalRate, Y_MIN, Y_MAX, 0, 1), 0, 1);
  return clamp(0.55 * waitN + 0.45 * withN, 0, 1);
}

/** Blend cyan -> amber -> magenta across the risk range for the dot fill. */
function riskColor(risk: number): string {
  if (risk < 0.5) return "var(--pp-cyan)";
  if (risk < 0.72) return "var(--pp-amber)";
  return "var(--pp-magenta)";
}

function xPos(years: number): number {
  return PAD.left + clamp(mapRange(years, X_MIN, X_MAX, 0, 1), 0, 1) * plotW;
}
function yPos(rate: number): number {
  // Invert so higher withdrawal sits toward the top.
  return PAD.top + (1 - clamp(mapRange(rate, Y_MIN, Y_MAX, 0, 1), 0, 1)) * plotH;
}
function rPos(gw: number): number {
  return 7 + (gw / maxGw) * 18;
}

const xTicks = [2.4, 3.0, 3.6, 4.2];
const yTicks = [0.55, 0.62, 0.69, 0.76];

const points = congestion.map((d) => ({
  ...d,
  risk: riskOf(d),
  cx: xPos(d.medianWaitYears),
  cy: yPos(d.withdrawalRate),
  r: rPos(d.queueGw),
}));

export function RiskMap() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState<CongestionDatum["region"] | null>(null);
  const current = active ? points.find((p) => p.region === active) ?? null : null;

  return (
    <Panel ticks className="p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-semibold tracking-tight text-ink">Market risk map</h3>
          <p className="text-xs text-ink-dim">
            Median wait vs. withdrawal rate. Point size = queue depth; color = composite risk.
          </p>
        </div>
        <Chip tone="muted">Illustrative</Chip>
      </div>

      <div className="mt-5">
        <svg
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          className="h-auto w-full"
          role="group"
          aria-label="Scatter plot of interconnection markets by median wait and withdrawal rate"
        >
          {/* Plot frame + gridlines */}
          <rect
            x={PAD.left}
            y={PAD.top}
            width={plotW}
            height={plotH}
            fill="none"
            stroke="var(--pp-line-strong)"
          />
          {xTicks.map((t) => (
            <g key={`x-${t}`}>
              <line
                x1={xPos(t)}
                y1={PAD.top}
                x2={xPos(t)}
                y2={PAD.top + plotH}
                stroke="var(--pp-line)"
              />
              <text
                x={xPos(t)}
                y={PAD.top + plotH + 18}
                textAnchor="middle"
                className="fill-ink-faint font-mono"
                style={{ fontSize: 11 }}
              >
                {t.toFixed(1)}
              </text>
            </g>
          ))}
          {yTicks.map((t) => (
            <g key={`y-${t}`}>
              <line
                x1={PAD.left}
                y1={yPos(t)}
                x2={PAD.left + plotW}
                y2={yPos(t)}
                stroke="var(--pp-line)"
              />
              <text
                x={PAD.left - 10}
                y={yPos(t) + 3.5}
                textAnchor="end"
                className="fill-ink-faint font-mono"
                style={{ fontSize: 11 }}
              >
                {Math.round(t * 100)}%
              </text>
            </g>
          ))}

          {/* Axis labels */}
          <text
            x={PAD.left + plotW / 2}
            y={VB_H - 8}
            textAnchor="middle"
            className="fill-ink-dim font-mono"
            style={{ fontSize: 11 }}
          >
            Median wait to energization (years)
          </text>
          <text
            x={16}
            y={PAD.top + plotH / 2}
            textAnchor="middle"
            transform={`rotate(-90 16 ${PAD.top + plotH / 2})`}
            className="fill-ink-dim font-mono"
            style={{ fontSize: 11 }}
          >
            Historical withdrawal rate
          </text>

          {/* Directional cue toward the high-risk corner */}
          <text
            x={PAD.left + plotW - 6}
            y={PAD.top + 16}
            textAnchor="end"
            className="fill-magenta/70 font-mono uppercase"
            style={{ fontSize: 9, letterSpacing: "0.18em" }}
          >
            Higher risk
          </text>

          {/* Data points */}
          {points.map((p, i) => {
            const isActive = active === p.region;
            const color = riskColor(p.risk);
            return (
              <motion.g
                key={p.region}
                initial={reduced ? false : { opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={inViewOnce}
                transition={{
                  duration: 0.5,
                  delay: reduced ? 0 : 0.1 + i * 0.06,
                  ease: easePrecise,
                }}
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
                tabIndex={0}
                role="button"
                aria-label={`${p.region}: median wait ${p.medianWaitYears} years, withdrawal rate ${Math.round(
                  p.withdrawalRate * 100,
                )} percent, ${p.queueGw} gigawatts in queue`}
                onMouseEnter={() => setActive(p.region)}
                onMouseLeave={() => setActive((prev) => (prev === p.region ? null : prev))}
                onFocus={() => setActive(p.region)}
                onBlur={() => setActive((prev) => (prev === p.region ? null : prev))}
                className="cursor-pointer outline-none"
              >
                {isActive && (
                  <circle cx={p.cx} cy={p.cy} r={p.r + 6} fill="none" stroke={color} strokeOpacity={0.5} />
                )}
                <circle
                  cx={p.cx}
                  cy={p.cy}
                  r={p.r}
                  fill={color}
                  fillOpacity={isActive ? 0.32 : 0.16}
                  stroke={color}
                  strokeWidth={isActive ? 2 : 1.4}
                  style={isActive ? { filter: "drop-shadow(0 0 8px rgba(31,214,255,0.35))" } : undefined}
                />
                <circle cx={p.cx} cy={p.cy} r={2} fill={color} />
                <text
                  x={p.cx}
                  y={p.cy - p.r - 6}
                  textAnchor="middle"
                  className={cn("font-mono", isActive ? "fill-ink" : "fill-ink-dim")}
                  style={{ fontSize: 10.5 }}
                >
                  {p.region}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </div>

      {/* Live readout */}
      <div
        aria-live="polite"
        className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-4 text-xs"
      >
        {current ? (
          <>
            <span className="font-mono uppercase tracking-eyebrow text-cyan">{current.region}</span>
            <span className="text-ink-dim">
              Wait{" "}
              <span className="font-mono tabular-nums text-ink">
                {current.medianWaitYears.toFixed(1)} yr
              </span>
            </span>
            <span className="text-ink-dim">
              Withdrawal{" "}
              <span className="font-mono tabular-nums text-ink">
                {Math.round(current.withdrawalRate * 100)}%
              </span>
            </span>
            <span className="text-ink-dim">
              Queue <span className="font-mono tabular-nums text-ink">{current.queueGw} GW</span>
            </span>
            <span className="text-ink-dim">
              Risk{" "}
              <span
                className="font-mono tabular-nums"
                style={{ color: riskColor(current.risk) }}
              >
                {Math.round(current.risk * 100)}
              </span>
            </span>
          </>
        ) : (
          <span className="text-ink-faint">
            Hover or focus a market to inspect its wait, attrition, queue depth and composite risk.
          </span>
        )}
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-2xs text-ink-faint">
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden className="h-2.5 w-2.5 rounded-full border border-cyan bg-cyan/20" /> Lower risk
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden className="h-2.5 w-2.5 rounded-full border border-amber bg-amber/20" /> Elevated
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden className="h-2.5 w-2.5 rounded-full border border-magenta bg-magenta/20" /> Higher risk
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden className="h-3.5 w-3.5 rounded-full border border-line-strong" /> Marker size = queue GW
        </span>
      </div>
    </Panel>
  );
}
