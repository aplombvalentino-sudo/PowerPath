"use client";

import { useMemo, useState, type KeyboardEvent } from "react";
import { mapNodes, mapLinks } from "@/config/mockData";
import type { MapNode } from "@/config/mockData";
import { Meter } from "@/components/ui/Meter";
import { Chip } from "@/components/ui/Chip";
import { useReducedMotion } from "@/lib/hooks";
import { lerp } from "@/lib/utils";

/** Interpolate a transmission line color from cyan (light load) to magenta (heavy). */
function loadColor(load: number): string {
  // cyan rgb(31,214,255) -> magenta rgb(192,73,127)
  const r = Math.round(lerp(31, 192, load));
  const g = Math.round(lerp(214, 73, load));
  const b = Math.round(lerp(255, 127, load));
  return `rgb(${r}, ${g}, ${b})`;
}

function readinessTone(readiness: number): "cyan" | "amber" | "magenta" {
  if (readiness >= 65) return "cyan";
  if (readiness >= 50) return "amber";
  return "magenta";
}

export function ConstraintsMap() {
  const reduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>("site-1");

  const nodeById = useMemo(() => {
    const map = new Map<string, MapNode>();
    mapNodes.forEach((n) => map.set(n.id, n));
    return map;
  }, []);

  const selected = nodeById.get(selectedId) ?? mapNodes[0];

  const onKey = (e: KeyboardEvent<SVGGElement>, id: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSelectedId(id);
    }
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
      {/* Map */}
      <div className="relative overflow-hidden rounded-xl border border-line bg-bg-deep/40">
        <div aria-hidden className="pp-gridlines absolute inset-0 opacity-30" />
        <svg
          viewBox="0 0 100 90"
          role="group"
          aria-label="Abstract transmission network: substations and candidate sites connected by lines colored by loading."
          className="relative w-full"
        >
          {/* Links */}
          {mapLinks.map((link) => {
            const a = nodeById.get(link.from);
            const b = nodeById.get(link.to);
            if (!a || !b) return null;
            const color = loadColor(link.load);
            const touchesSelected =
              link.from === selectedId || link.to === selectedId;
            return (
              <g key={`${link.from}-${link.to}`}>
                <line
                  x1={a.x}
                  y1={a.y * 0.9}
                  x2={b.x}
                  y2={b.y * 0.9}
                  stroke={color}
                  strokeWidth={touchesSelected ? 0.9 : 0.55}
                  strokeOpacity={touchesSelected ? 0.95 : 0.55}
                />
                {!reduced && (
                  <line
                    x1={a.x}
                    y1={a.y * 0.9}
                    x2={b.x}
                    y2={b.y * 0.9}
                    stroke={color}
                    strokeWidth={0.7}
                    strokeOpacity={0.9}
                    strokeDasharray="1.4 5"
                    className="animate-flow-dash"
                  />
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {mapNodes.map((n) => {
            const cx = n.x;
            const cy = n.y * 0.9;
            const isSelected = n.id === selectedId;
            const tone = readinessTone(n.readiness);
            const stroke =
              tone === "cyan"
                ? "var(--pp-cyan)"
                : tone === "amber"
                  ? "var(--pp-amber)"
                  : "var(--pp-magenta)";
            return (
              <g
                key={n.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-label={`${n.name}, ${n.kind}, readiness ${n.readiness} of 100`}
                onClick={() => setSelectedId(n.id)}
                onKeyDown={(e) => onKey(e, n.id)}
                style={{ cursor: "pointer", outline: "none" }}
              >
                {/* Selection ring */}
                {isSelected && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={4.2}
                    fill="none"
                    stroke={stroke}
                    strokeWidth={0.4}
                    strokeOpacity={0.7}
                    className={reduced ? undefined : "animate-pulse-node"}
                  />
                )}
                {n.kind === "substation" ? (
                  <rect
                    x={cx - 2}
                    y={cy - 2}
                    width={4}
                    height={4}
                    rx={0.6}
                    transform={`rotate(45 ${cx} ${cy})`}
                    fill="var(--pp-bg-2)"
                    stroke={stroke}
                    strokeWidth={isSelected ? 0.7 : 0.45}
                  />
                ) : (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={2.1}
                    fill="var(--pp-bg-2)"
                    stroke={stroke}
                    strokeWidth={isSelected ? 0.7 : 0.45}
                  />
                )}
                <circle cx={cx} cy={cy} r={0.7} fill={stroke} />
                <text
                  x={cx}
                  y={cy - 3.4}
                  textAnchor="middle"
                  className="font-mono"
                  style={{
                    fontSize: "2.3px",
                    fill: isSelected ? "var(--pp-text)" : "var(--pp-text-faint)",
                  }}
                >
                  {n.name}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Load scale legend */}
        <div className="flex items-center gap-2 border-t border-line px-3 py-2 font-mono text-2xs uppercase tracking-wider text-ink-faint">
          <span>Line load</span>
          <span
            aria-hidden
            className="h-1.5 flex-1 rounded-full"
            style={{
              background:
                "linear-gradient(90deg, rgb(31,214,255), rgb(192,73,127))",
            }}
          />
          <span>low</span>
          <span className="text-magenta">high</span>
        </div>
      </div>

      {/* Detail panel */}
      <div
        className="flex flex-col gap-4 rounded-xl border border-line-strong bg-white/[0.015] p-4"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col">
            <span className="font-mono text-2xs uppercase tracking-eyebrow text-cyan">
              {selected.kind === "substation" ? "Substation" : "Candidate site"}
            </span>
            <h4 className="text-lg font-semibold tracking-tight text-ink">
              {selected.name}
            </h4>
          </div>
          {selected.kind === "substation" && (
            <Chip tone="cyan" className="tnum">
              {selected.kv} kV
            </Chip>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-ink-dim">Power readiness</span>
            <span className="font-mono text-xs tabular-nums text-ink">
              {selected.readiness} / 100
            </span>
          </div>
          <Meter value={selected.readiness} tone={readinessTone(selected.readiness)} />
        </div>

        <p className="text-[13px] leading-relaxed text-ink-dim">{selected.note}</p>

        <p className="mt-auto border-t border-line pt-3 font-mono text-2xs uppercase tracking-wider text-ink-faint">
          Select any node on the map to inspect it.
        </p>
      </div>
    </div>
  );
}
