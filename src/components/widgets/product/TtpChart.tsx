"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { projects, yearToQuarter } from "@/config/mockData";
import type { Project } from "@/config/mockData";
import { useReducedMotion } from "@/lib/hooks";
import { mapRange } from "@/lib/utils";
import { inViewOnce, easePrecise } from "@/lib/motion";

/** Six illustrative projects spanning near-term to long-dated windows. */
const SELECTED_IDS = [
  "ISO-NE-0412",
  "ERCOT-2290",
  "MISO-7714",
  "PJM-4821",
  "WECC-6601",
  "NYISO-1044",
] as const;

const lanes: Project[] = SELECTED_IDS.map(
  (id) => projects.find((p) => p.id === id) as Project,
);

const YEAR_MIN = 2025;
const YEAR_MAX = 2034;
const YEARS = Array.from(
  { length: YEAR_MAX - YEAR_MIN + 1 },
  (_, i) => YEAR_MIN + i,
);

// SVG geometry (0–100 viewBox on a fixed pixel canvas via viewBox units).
const VB_W = 100;
const PLOT_LEFT = 26;
const PLOT_RIGHT = 98;
const ROW_H = 11;
const ROW_TOP = 9;
const AXIS_BOTTOM_PAD = 8;

const xFor = (year: number) =>
  mapRange(year, YEAR_MIN, YEAR_MAX, PLOT_LEFT, PLOT_RIGHT);

export function TtpChart() {
  const reduced = useReducedMotion();
  const [hover, setHover] = useState<string | null>(null);

  const plotH = lanes.length * ROW_H;
  const vbH = ROW_TOP + plotH + AXIS_BOTTOM_PAD;
  const axisY = ROW_TOP + plotH;

  return (
    <div className="flex flex-col gap-4">
      <div className="relative">
        <svg
          viewBox={`0 0 ${VB_W} ${vbH}`}
          role="img"
          aria-label="Nominal commercial-operation dates compared with probabilistic P50–P90 energization windows for six representative projects."
          className="w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Vertical year gridlines */}
          {YEARS.map((y) => {
            const x = xFor(y);
            return (
              <g key={y}>
                <line
                  x1={x}
                  x2={x}
                  y1={ROW_TOP - 2}
                  y2={axisY}
                  stroke="var(--pp-line)"
                  strokeWidth={0.15}
                />
                <text
                  x={x}
                  y={axisY + 5}
                  textAnchor="middle"
                  className="fill-ink-faint font-mono"
                  style={{ fontSize: "2.6px", letterSpacing: "0.04em" }}
                >
                  {`'${String(y).slice(2)}`}
                </text>
              </g>
            );
          })}

          {/* Lanes */}
          {lanes.map((p, i) => {
            const y = ROW_TOP + i * ROW_H + ROW_H / 2;
            const x50 = xFor(p.windowP50);
            const x70 = xFor(p.windowP70);
            const x90 = xFor(p.windowP90);
            const xNom = xFor(p.nominalCod);
            const bandW = Math.max(0.6, x90 - x50);
            const isHover = hover === p.id;

            return (
              <g
                key={p.id}
                tabIndex={0}
                role="group"
                aria-label={`${p.name}: nominal ${p.nominalCod}, P50 ${yearToQuarter(
                  p.windowP50,
                )}, P70 ${yearToQuarter(p.windowP70)}, P90 ${yearToQuarter(
                  p.windowP90,
                )}`}
                onMouseEnter={() => setHover(p.id)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(p.id)}
                onBlur={() => setHover(null)}
                style={{ outline: "none", cursor: "default" }}
              >
                {/* Lane hit/hover background */}
                <rect
                  x={0}
                  y={y - ROW_H / 2}
                  width={VB_W}
                  height={ROW_H}
                  fill={isHover ? "rgba(255,255,255,0.03)" : "transparent"}
                />

                {/* Lane label */}
                <text
                  x={0}
                  y={y + 0.9}
                  className="fill-ink-dim font-mono"
                  style={{ fontSize: "2.5px" }}
                >
                  {p.region}
                </text>
                <text
                  x={0}
                  y={y - 2.4}
                  className="fill-ink font-mono"
                  style={{ fontSize: "2.4px" }}
                >
                  {p.id}
                </text>

                {/* P50–P90 probabilistic band */}
                <motion.rect
                  x={x50}
                  y={y - 1.4}
                  height={2.8}
                  rx={1.4}
                  fill={isHover ? "rgba(31,214,255,0.26)" : "rgba(31,214,255,0.16)"}
                  stroke="rgba(31,214,255,0.4)"
                  strokeWidth={0.15}
                  initial={reduced ? false : { width: 0 }}
                  whileInView={{ width: bandW }}
                  viewport={inViewOnce}
                  transition={{
                    duration: reduced ? 0 : 0.8,
                    ease: easePrecise,
                    delay: reduced ? 0 : 0.05 * i,
                  }}
                />

                {/* P70 marker */}
                <line
                  x1={x70}
                  x2={x70}
                  y1={y - 2.1}
                  y2={y + 2.1}
                  stroke="var(--pp-cyan)"
                  strokeWidth={0.5}
                />
                <circle cx={x70} cy={y} r={0.9} fill="var(--pp-cyan)" />

                {/* Nominal COD tick (filed date) */}
                <g>
                  <line
                    x1={xNom}
                    x2={xNom}
                    y1={y - 2.6}
                    y2={y + 2.6}
                    stroke="var(--pp-amber)"
                    strokeWidth={0.4}
                    strokeDasharray="0.9 0.7"
                  />
                </g>
              </g>
            );
          })}
        </svg>

        {/* Tooltip */}
        {hover &&
          (() => {
            const p = lanes.find((l) => l.id === hover);
            if (!p) return null;
            const idx = lanes.findIndex((l) => l.id === hover);
            const topPct = ((ROW_TOP + idx * ROW_H) / vbH) * 100;
            return (
              <div
                role="status"
                className="pointer-events-none absolute left-1/2 z-20 w-[15rem] -translate-x-1/2 rounded-lg border border-line-strong bg-bg-raised/95 p-3 shadow-panel-lift backdrop-blur"
                style={{ top: `calc(${topPct}% - 4.5rem)` }}
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-[13px] font-medium text-ink">{p.name}</span>
                  <span className="font-mono text-2xs text-ink-faint">{p.id}</span>
                </div>
                <dl className="grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-2xs">
                  <dt className="text-amber">Nominal COD</dt>
                  <dd className="text-right text-ink tnum">{p.nominalCod}</dd>
                  <dt className="text-ink-dim">P50</dt>
                  <dd className="text-right text-ink tnum">{yearToQuarter(p.windowP50)}</dd>
                  <dt className="text-cyan">P70 (plan)</dt>
                  <dd className="text-right text-ink tnum">{yearToQuarter(p.windowP70)}</dd>
                  <dt className="text-ink-dim">P90</dt>
                  <dd className="text-right text-ink tnum">{yearToQuarter(p.windowP90)}</dd>
                </dl>
              </div>
            );
          })()}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-3 font-mono text-2xs uppercase tracking-wider text-ink-dim">
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden
            className="h-0 w-4 border-t border-dashed border-amber"
          />
          Nominal COD (as filed)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden
            className="h-2 w-4 rounded-sm border border-cyan/40 bg-cyan-soft"
          />
          P50–P90 window
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden className="h-2.5 w-0.5 rounded bg-cyan" />
          P70 (underwriting date)
        </span>
      </div>
    </div>
  );
}
