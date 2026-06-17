"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { strategies } from "@/config/mockData";
import type { Strategy } from "@/config/mockData";
import { Meter } from "@/components/ui/Meter";
import { Icon } from "@/components/ui/Icon";
import { ChipToggle } from "@/components/ui/Field";
import { useReducedMotion } from "@/lib/hooks";
import { easePrecise } from "@/lib/motion";

export function ScenarioEngine() {
  const reduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(strategies[0].id);

  const active: Strategy =
    strategies.find((s) => s.id === activeId) ?? strategies[0];

  return (
    <div className="flex flex-col gap-5">
      {/* Strategy selector */}
      <div
        role="group"
        aria-label="Procurement strategy"
        className="flex flex-wrap gap-1.5"
      >
        {strategies.map((s) => (
          <ChipToggle
            key={s.id}
            active={s.id === activeId}
            onClick={() => setActiveId(s.id)}
          >
            <span className="text-[13px]">{s.name}</span>
          </ChipToggle>
        ))}
      </div>

      {/* Meters — these animate on value change */}
      <div className="grid gap-4 rounded-xl border border-line-strong bg-white/[0.015] p-4 sm:grid-cols-3">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-ink-dim">Speed to first MW</span>
            <span className="font-mono text-xs tabular-nums text-ink">{active.time}</span>
          </div>
          <Meter value={active.time} tone="cyan" />
          <span className="font-mono text-2xs text-ink-faint">higher = faster</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-ink-dim">Relative cost</span>
            <span className="font-mono text-xs tabular-nums text-ink">{active.cost}</span>
          </div>
          <Meter value={active.cost} tone="amber" />
          <span className="font-mono text-2xs text-ink-faint">higher = costlier</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-ink-dim">Execution risk</span>
            <span className="font-mono text-xs tabular-nums text-ink">{active.risk}</span>
          </div>
          <Meter value={active.risk} tone="magenta" />
          <span className="font-mono text-2xs text-ink-faint">higher = riskier</span>
        </div>
      </div>

      {/* Detail swap */}
      <div className="relative min-h-[9rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: easePrecise }}
            className="flex flex-col gap-3"
          >
            <p className="text-[15px] leading-relaxed text-ink">{active.summary}</p>

            <div className="flex items-center gap-2 rounded-lg border border-cyan/30 bg-cyan-soft px-3 py-2">
              <Icon name="clock" size={15} className="shrink-0 text-cyan" />
              <span className="text-xs text-ink-dim">First MW</span>
              <span className="ml-auto text-[13px] font-medium text-ink">
                {active.firstMw}
              </span>
            </div>

            <ul className="flex flex-col gap-2">
              {active.notes.map((note) => (
                <li key={note} className="flex items-start gap-2 text-[13px] text-ink-dim">
                  <Icon
                    name="check"
                    size={15}
                    className="mt-0.5 shrink-0 text-cyan"
                  />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
