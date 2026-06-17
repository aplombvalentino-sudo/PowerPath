"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Panel } from "@/components/ui/Panel";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Chip } from "@/components/ui/Chip";
import { useReducedMotion } from "@/lib/hooks";
import { easePrecise } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface TimelineStep {
  id: string;
  label: string;
  /** Short verb phrase shown under the node on desktop. */
  short: string;
  icon: IconName;
  detail: string;
  /** Concrete artifact / output produced at this step. */
  output: string;
  /** Quantified marker that reads like real tooling. */
  marker: { value: string; caption: string };
}

const steps: TimelineStep[] = [
  {
    id: "mandate",
    label: "We need 1 GW online by 2028",
    short: "Set the mandate",
    icon: "bolt",
    detail:
      "The board has committed to 1 GW of new compute load energized by 2028. Land and fiber teams have a shortlist, but no one can yet say which sites can actually deliver power on that date. Powerpath turns the mandate into a measurable target: a load size, a date, and a confidence threshold to underwrite against.",
    output: "Target: 1,000 MW · in service Q4 2028 · P70 confidence",
    marker: { value: "1 GW", caption: "load target" },
  },
  {
    id: "screen",
    label: "Screen candidate sites by realistic time-to-power",
    short: "Screen on time-to-power",
    icon: "search",
    detail:
      "Each candidate is scored on probability-adjusted time-to-power, not the nominal COD on a queue filing. Powerpath ranks the shortlist by P50/P70 energization windows, queue position and upgrade exposure — so sites that look identical on a map separate by years once the grid is in the picture.",
    output: "11 sites ranked · 4 clear P70 by 2028 · 3 deprioritized early",
    marker: { value: "11 → 4", caption: "shortlist narrowed" },
  },
  {
    id: "compare",
    label: "Compare interconnection risk and constraints",
    short: "Compare risk",
    icon: "compare",
    detail:
      "The finalists go side by side on the constraints that gate the schedule: substation headroom, transmission congestion, network-upgrade scope and restudy exposure. Each risk factor is explainable, so the development and power teams agree on why one site carries a heavier interconnection tail than another.",
    output: "Driver attribution per site · congestion + upgrade scope flagged",
    marker: { value: "P50 / P90", caption: "windows compared" },
  },
  {
    id: "strategy",
    label: "Choose a strategy: grid+storage or phased energization",
    short: "Choose a strategy",
    icon: "strategy",
    detail:
      "Grid-only misses the load date on the lead site, so the team models alternatives. Phased energization brings the first tranche online 12–18 months sooner, and pairing it with storage firms capacity through the constrained period — quantified on time-to-first-MW, cost and risk before any capital is committed.",
    output: "Strategy: phased + storage · first tranche 14 mo sooner",
    marker: { value: "−14 mo", caption: "to first power" },
  },
  {
    id: "underwrite",
    label: "Underwrite the plan with confidence",
    short: "Underwrite the plan",
    icon: "workspace",
    detail:
      "The analysis becomes a structured siting and time-to-power memo: assumptions, ranked sites, the chosen strategy, downside cases and a recommendation. The investment committee reviews an auditable, versioned document instead of a hopeful date in a slide — and signs off knowing the timeline was stress-tested.",
    output: "IC memo · P90 downside modeled · assumptions auditable",
    marker: { value: "IC-ready", caption: "memo exported" },
  },
];

const AUTO_ADVANCE_MS = 6000;

export function PersonaTimeline() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  const last = steps.length - 1;
  const progress = last === 0 ? 0 : (active / last) * 100;

  // Optional auto-advance, gated behind reduced motion and a user toggle.
  useEffect(() => {
    if (reduced || !playing) return;
    const t = window.setTimeout(() => {
      setActive((prev) => (prev >= last ? 0 : prev + 1));
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(t);
  }, [active, playing, reduced, last]);

  const go = (next: number) => {
    setActive(Math.min(last, Math.max(0, next)));
  };

  const currentStep = steps[active];

  return (
    <div className="flex flex-col gap-8">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Chip tone="cyan">
            Step {active + 1} / {steps.length}
          </Chip>
          <span className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
            Data center developer workflow
          </span>
        </div>
        <div className="flex items-center gap-2">
          {!reduced && (
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-pressed={playing}
              className="rounded-full border border-line-strong px-3.5 py-1.5 text-xs text-ink-dim transition-colors duration-200 ease-precise hover:border-cyan/40 hover:text-ink"
            >
              {playing ? "Pause walkthrough" : "Auto-play walkthrough"}
            </button>
          )}
          <button
            type="button"
            onClick={() => go(active - 1)}
            disabled={active === 0}
            aria-label="Previous step"
            className="grid h-9 w-9 place-items-center rounded-full border border-line-strong text-ink-dim transition-colors duration-200 ease-precise hover:border-cyan/40 hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Icon name="arrow" size={16} className="rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => go(active + 1)}
            disabled={active === last}
            aria-label="Next step"
            className="grid h-9 w-9 place-items-center rounded-full border border-line-strong text-ink-dim transition-colors duration-200 ease-precise hover:border-cyan/40 hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Icon name="arrow" size={16} />
          </button>
        </div>
      </div>

      {/* Track of step nodes — horizontal on desktop, vertical on mobile */}
      <ol
        className="relative flex flex-col gap-4 lg:flex-row lg:gap-0"
        aria-label="Path to a credible plan"
      >
        {/* Base line (unfilled track) */}
        <span
          aria-hidden
          className="absolute left-[18px] top-2 h-[calc(100%-1rem)] w-px bg-line-strong lg:left-0 lg:top-[18px] lg:h-px lg:w-full"
        />
        {/* Animated progress fill — vertical on mobile, horizontal on desktop.
            Two elements gated by responsive utilities so each only animates
            the dimension it owns; the inactive one is collapsed to 0. */}
        <motion.span
          aria-hidden
          className="absolute left-[18px] top-2 w-px bg-gradient-to-b from-cyan to-cyan/50 shadow-glow-cyan-sm lg:hidden"
          initial={false}
          animate={{ height: `calc((100% - 1rem) * ${progress / 100})` }}
          transition={{ duration: reduced ? 0 : 0.5, ease: easePrecise }}
        />
        <motion.span
          aria-hidden
          className="absolute left-0 top-[18px] hidden h-px bg-gradient-to-r from-cyan to-cyan/50 shadow-glow-cyan-sm lg:block"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ duration: reduced ? 0 : 0.5, ease: easePrecise }}
        />

        {steps.map((step, i) => {
          const done = i <= active;
          return (
            <li key={step.id} className="relative z-10 flex-1 pl-12 lg:pl-0">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-current={i === active ? "step" : undefined}
                className="group flex w-full items-start gap-3 text-left lg:flex-col lg:items-start lg:gap-3 lg:pr-6"
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute left-0 top-0 grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ease-precise lg:relative",
                    done
                      ? "border-cyan/60 bg-cyan-soft text-cyan shadow-glow-cyan-sm"
                      : "border-line-strong bg-bg-raised text-ink-faint group-hover:border-cyan/30",
                    i === active && "ring-2 ring-cyan/40",
                  )}
                >
                  <Icon name={step.icon} size={16} />
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
                    {`0${i + 1}`}
                  </span>
                  <span
                    className={cn(
                      "text-[13px] font-medium leading-snug transition-colors duration-200",
                      i === active ? "text-ink" : "text-ink-dim group-hover:text-ink",
                    )}
                  >
                    {step.short}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* Active step detail card */}
      <div className="relative">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentStep.id}
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: easePrecise }}
          >
            <Panel ticks className="p-6 sm:p-8">
              <div className="grid gap-7 sm:grid-cols-[1.6fr_1fr] sm:gap-10">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden
                      className="grid h-10 w-10 place-items-center rounded-xl border border-cyan/40 bg-cyan-soft text-cyan"
                    >
                      <Icon name={currentStep.icon} size={18} />
                    </span>
                    <h3 className="text-lg font-semibold leading-snug tracking-tight text-ink sm:text-xl">
                      {currentStep.label}
                    </h3>
                  </div>
                  <p className="text-[15px] leading-relaxed text-ink-dim">
                    {currentStep.detail}
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-5 rounded-xl border border-line-strong bg-white/[0.015] p-5">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-2xs uppercase tracking-eyebrow text-cyan">
                      Step output
                    </span>
                    <span className="font-mono text-3xl font-semibold tracking-tight text-ink tnum">
                      {currentStep.marker.value}
                    </span>
                    <span className="text-xs uppercase tracking-wider text-ink-faint">
                      {currentStep.marker.caption}
                    </span>
                  </div>
                  <div className="border-t border-line pt-4">
                    <span className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
                      Artifact
                    </span>
                    <p className="mt-1 font-mono text-xs leading-relaxed text-ink-dim">
                      {currentStep.output}
                    </p>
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
