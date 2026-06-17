"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { personas, type Persona } from "@/config/siteConfig";
import { Panel } from "@/components/ui/Panel";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Meter } from "@/components/ui/Meter";
import { useReducedMotion } from "@/lib/hooks";
import { easePrecise } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Glyph + accent tone per persona — keeps the tab bar legible at a glance. */
const personaMeta: Record<
  string,
  { icon: IconName; tone: "cyan" | "magenta" | "amber"; readiness: number }
> = {
  "data-centers": { icon: "bolt", tone: "cyan", readiness: 88 },
  renewables: { icon: "layers", tone: "amber", readiness: 76 },
  investors: { icon: "shield", tone: "cyan", readiness: 82 },
  industrial: { icon: "site", tone: "magenta", readiness: 71 },
};

export function PersonaTabs() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const current: Persona = personas[active];
  const meta = personaMeta[current.id] ?? {
    icon: "site" as IconName,
    tone: "cyan" as const,
    readiness: 80,
  };

  const focusTab = (index: number) => {
    const next = (index + personas.length) % personas.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (e.key) {
      case "ArrowRight":
      case "ArrowDown":
        e.preventDefault();
        focusTab(index + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        e.preventDefault();
        focusTab(index - 1);
        break;
      case "Home":
        e.preventDefault();
        focusTab(0);
        break;
      case "End":
        e.preventDefault();
        focusTab(personas.length - 1);
        break;
      default:
        break;
    }
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Segmented tab bar */}
      <div
        role="tablist"
        aria-label="Powerpath solutions by team"
        aria-orientation="horizontal"
        className="grid grid-cols-2 gap-1.5 rounded-2xl border border-line-strong bg-white/[0.02] p-1.5 lg:grid-cols-4"
      >
        {personas.map((p, i) => {
          const selected = i === active;
          const pm = personaMeta[p.id] ?? meta;
          return (
            <button
              key={p.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              id={`${baseId}-tab-${p.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${p.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                "group relative flex items-center gap-2.5 rounded-xl px-3.5 py-3 text-left transition-colors duration-200 ease-precise",
                selected ? "text-ink" : "text-ink-dim hover:text-ink",
              )}
            >
              {selected && (
                <motion.span
                  layoutId={reduced ? undefined : `${baseId}-pill`}
                  aria-hidden
                  className="absolute inset-0 rounded-xl border border-cyan/40 bg-cyan-soft shadow-glow-cyan-sm"
                  transition={{ duration: 0.4, ease: easePrecise }}
                />
              )}
              <span
                aria-hidden
                className={cn(
                  "relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition-colors duration-200",
                  selected
                    ? "border-cyan/50 text-cyan"
                    : "border-line-strong text-ink-faint group-hover:text-ink-dim",
                )}
              >
                <Icon name={pm.icon} size={16} />
              </span>
              <span className="relative z-10 flex flex-col">
                <span className="text-[13px] font-medium leading-tight">{p.name}</span>
                <span className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
                  {`0${i + 1}`} / use case
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Detail panel */}
      <div className="relative">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            role="tabpanel"
            id={`${baseId}-panel-${current.id}`}
            aria-labelledby={`${baseId}-tab-${current.id}`}
            tabIndex={0}
            initial={reduced ? false : { opacity: 0, y: 16, rotateX: 5 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12, rotateX: -4 }}
            transition={{ duration: 0.45, ease: easePrecise }}
            style={{ transformPerspective: 1200 }}
            className="preserve-3d"
          >
            <Panel raised ticks className="overflow-hidden p-6 sm:p-8 lg:p-10">
              <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr]">
                {/* Narrative column */}
                <div className="flex flex-col gap-7">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden
                      className="grid h-11 w-11 place-items-center rounded-xl border border-cyan/40 bg-cyan-soft text-cyan"
                    >
                      <Icon name={meta.icon} size={20} />
                    </span>
                    <div className="flex flex-col">
                      <span className="font-mono text-2xs uppercase tracking-eyebrow text-cyan">
                        Solution profile
                      </span>
                      <h3 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                        {current.name}
                      </h3>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <span className="font-mono text-2xs uppercase tracking-eyebrow text-magenta">
                      The problem
                    </span>
                    <p className="text-[15px] leading-relaxed text-ink-dim">
                      {current.problem}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <span className="font-mono text-2xs uppercase tracking-eyebrow text-cyan">
                      How Powerpath fits
                    </span>
                    <p className="text-[15px] leading-relaxed text-ink">{current.fit}</p>
                  </div>

                  <div className="flex flex-col gap-2 pt-1">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs text-ink-dim">Decision readiness for this team</span>
                      <span className="font-mono text-xs tabular-nums text-ink">
                        {meta.readiness} / 100
                      </span>
                    </div>
                    <Meter value={meta.readiness} tone={meta.tone} />
                  </div>
                </div>

                {/* KPI column */}
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-2xs uppercase tracking-eyebrow text-ink-faint">
                    Impact on the metrics that matter
                  </span>
                  <div className="flex flex-col gap-3">
                    {current.kpis.map((kpi, ki) => (
                      <motion.div
                        key={kpi.label}
                        initial={reduced ? false : { opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.45,
                          ease: easePrecise,
                          delay: reduced ? 0 : 0.08 + ki * 0.07,
                        }}
                        className="rounded-xl border border-line-strong bg-white/[0.015] p-4"
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="text-xs uppercase tracking-wider text-ink-faint">
                            {kpi.label}
                          </span>
                          <span className="font-mono text-2xl font-semibold tracking-tight text-ink tnum">
                            {kpi.value}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-ink-dim">{kpi.note}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </Panel>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
