"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Icon } from "@/components/ui/Icon";
import { Meter } from "@/components/ui/Meter";
import { Stat } from "@/components/ui/Stat";
import { cn, formatPower, mapRange } from "@/lib/utils";
import { useReducedMotion } from "@/lib/hooks";
import { easePrecise } from "@/lib/motion";
import { yearToQuarter, strategiesForProject } from "@/config/mockData";
import type { Project } from "@/config/mockData";
import { statusTone, ttpTone, riskTone, toneColor } from "@/lib/scales";
import type { Tone } from "@/lib/scales";

interface ProjectDetailProps {
  project: Project | null;
  onClose: () => void;
}

/** Meter only accepts the three accent tones; narrow the shared Tone union. */
function meterTone(tone: Tone): "cyan" | "magenta" | "amber" {
  return tone === "muted" ? "cyan" : tone;
}

/* The detail panel reads everything it needs off the Project object plus the
   strategiesForProject() helper, so it is fully decoupled from where the
   project came from (mock array today, fetched record tomorrow). */
export function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  const reduced = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Move focus to the close button when the panel opens (focus management).
  useEffect(() => {
    if (project) closeRef.current?.focus();
  }, [project]);

  // Close on Escape.
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  // Reset the toast when switching to a different project.
  useEffect(() => {
    setToast(null);
    if (toastTimer.current) clearTimeout(toastTimer.current);
  }, [project?.id]);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const addToMemo = () => {
    if (!project) return;
    setToast(`${project.name} added to your siting memo.`);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  };

  const slide = reduced
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, x: 40, rotateY: 6 },
        animate: { opacity: 1, x: 0, rotateY: 0 },
        exit: { opacity: 0, x: 40, rotateY: 6 },
      };

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Scrim */}
          <motion.div
            className="fixed inset-0 z-40 bg-bg-deep/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: easePrecise }}
            onClick={onClose}
            aria-hidden
          />

          {/* Panel: side sheet on desktop, full-width bottom-anchored on mobile */}
          <motion.aside
            key={project.id}
            role="dialog"
            aria-modal="true"
            aria-label={`Project detail — ${project.name}`}
            className="perspective-near fixed inset-x-0 bottom-0 top-auto z-50 max-h-[92vh] overflow-y-auto sm:inset-y-0 sm:left-auto sm:right-0 sm:top-0 sm:max-h-none sm:w-[min(560px,94vw)]"
            initial={slide.initial}
            animate={slide.animate}
            exit={slide.exit}
            transition={{ duration: 0.42, ease: easePrecise }}
          >
            <div className="pp-panel-raised h-full rounded-b-none border-x-0 border-b-0 shadow-panel-lift sm:rounded-l-[18px] sm:rounded-r-none sm:border-x sm:border-y">
              <div className="flex flex-col gap-7 p-6 sm:p-8">
                {/* Header */}
                <header className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <span className="pp-eyebrow">
                      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-cyan shadow-glow-cyan-sm" />
                      {project.id}
                    </span>
                    <h2 className="text-2xl font-semibold tracking-tightest text-ink">{project.name}</h2>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <Chip tone="cyan">{project.region}</Chip>
                      <Chip>{project.tech}</Chip>
                      <Chip tone={statusTone[project.status]}>{project.status}</Chip>
                    </div>
                  </div>
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={onClose}
                    aria-label="Close detail panel"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink-dim transition-colors duration-200 ease-precise hover:border-cyan/40 hover:text-ink"
                  >
                    <Icon name="close" size={16} />
                  </button>
                </header>

                {/* Key figures */}
                <div className="grid grid-cols-3 gap-4 border-y border-line py-5">
                  <Stat value={formatPower(project.mw)} label="Capacity" />
                  <Stat value={`#${project.queuePosition}`} label="Queue position" />
                  <Stat value={yearToQuarter(project.windowP70)} label="P70 window" />
                </div>

                {/* Scores */}
                <div className="grid grid-cols-2 gap-5">
                  <Meter
                    value={project.ttpScore}
                    tone={meterTone(ttpTone(project.ttpScore))}
                    label="Time-to-power score"
                    caption={`${project.ttpScore} / 100`}
                  />
                  <Meter
                    value={project.riskScore}
                    tone={meterTone(riskTone(project.riskScore))}
                    label="Interconnection risk"
                    caption={`${project.riskScore} / 100`}
                  />
                </div>

                {/* Probabilistic energization band */}
                <WindowBand project={project} />

                {/* Risk factors */}
                <section className="flex flex-col gap-3">
                  <h3 className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
                    Risk factors
                  </h3>
                  <ul className="flex flex-col gap-2.5">
                    {project.riskFactors.map((factor) => (
                      <li key={factor} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-dim">
                        <span
                          aria-hidden
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: toneColor(riskTone(project.riskScore)) }}
                        />
                        {factor}
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Strategy scenarios */}
                <StrategyScenarios project={project} />

                {/* Action + toast */}
                <footer className="flex flex-col gap-3 border-t border-line pt-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <Button onClick={addToMemo} icon="workspace">
                      Add to memo
                    </Button>
                    <Button onClick={onClose} variant="ghost">
                      Close
                    </Button>
                  </div>
                  <div aria-live="polite" className="min-h-[1.25rem]">
                    <AnimatePresence>
                      {toast && (
                        <motion.p
                          initial={{ opacity: 0, y: reduced ? 0 : 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: reduced ? 0 : 6 }}
                          transition={{ duration: 0.25, ease: easePrecise }}
                          className="inline-flex items-center gap-2 font-mono text-2xs uppercase tracking-wider text-cyan"
                        >
                          <Icon name="check" size={13} />
                          {toast}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </footer>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

/* -------------------------------------------------------------------------- */
/* Probabilistic energization band                                            */
/* -------------------------------------------------------------------------- */
function WindowBand({ project }: { project: Project }) {
  // Map the P50–P90 spread onto a fixed timeline track so the band's width
  // communicates schedule uncertainty at a glance.
  const trackStart = Math.floor(project.windowP50) - 0.25;
  const trackEnd = Math.ceil(project.windowP90) + 0.25;
  const pos = (year: number) => mapRange(year, trackStart, trackEnd, 0, 100);

  const p50 = pos(project.windowP50);
  const p70 = pos(project.windowP70);
  const p90 = pos(project.windowP90);

  const marks: { key: string; year: number; label: string; x: number }[] = [
    { key: "p50", year: project.windowP50, label: "P50", x: p50 },
    { key: "p70", year: project.windowP70, label: "P70", x: p70 },
    { key: "p90", year: project.windowP90, label: "P90", x: p90 },
  ];

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between">
        <h3 className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
          Probabilistic energization window
        </h3>
        <span className="font-mono text-2xs tracking-wider text-ink-faint tnum">
          {yearToQuarter(project.windowP50)} – {yearToQuarter(project.windowP90)}
        </span>
      </div>

      <div className="relative h-12">
        {/* Base track */}
        <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-white/5 ring-1 ring-inset ring-white/5" />
        {/* P50 -> P90 confidence band */}
        <div
          className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full"
          style={{
            left: `${p50}%`,
            width: `${Math.max(2, p90 - p50)}%`,
            background:
              "linear-gradient(90deg, rgba(31,214,255,0.55), rgba(244,176,78,0.5), rgba(192,73,127,0.55))",
          }}
        />
        {/* P-markers */}
        {marks.map((m) => {
          const tone = m.key === "p50" ? "cyan" : m.key === "p70" ? "amber" : "magenta";
          return (
            <div
              key={m.key}
              className="absolute top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
              style={{ left: `${m.x}%` }}
            >
              <span
                className="h-3 w-3 rounded-full ring-2 ring-bg-raised"
                style={{ backgroundColor: toneColor(tone) }}
              />
            </div>
          );
        })}
        {/* Labels under the markers */}
        {marks.map((m) => (
          <div
            key={`${m.key}-label`}
            className="absolute bottom-0 -translate-x-1/2 text-center"
            style={{ left: `${m.x}%` }}
          >
            <span className="block font-mono text-[0.625rem] uppercase tracking-wider text-ink-faint">
              {m.label}
            </span>
            <span className="block font-mono text-[0.625rem] text-ink-dim tnum">
              {yearToQuarter(m.year)}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Strategy scenarios                                                         */
/* -------------------------------------------------------------------------- */
function StrategyScenarios({ project }: { project: Project }) {
  const scenarios = strategiesForProject(project);
  return (
    <section className="flex flex-col gap-4">
      <h3 className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
        Strategy scenarios
      </h3>
      <div className="flex flex-col gap-3.5">
        {scenarios.map((s) => (
          <div
            key={s.id}
            className={cn(
              "rounded-xl border border-line p-4 transition-colors duration-200 ease-precise hover:border-line-strong",
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium text-ink">{s.name}</span>
                <span className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
                  First MW: {s.firstMw}
                </span>
              </div>
            </div>
            <div className="mt-3.5 grid grid-cols-3 gap-3">
              <Meter value={s.time} tone="cyan" label="Speed" caption={`${s.time}`} />
              <Meter value={s.cost} tone="amber" label="Cost" caption={`${s.cost}`} />
              <Meter value={s.risk} tone="magenta" label="Risk" caption={`${s.risk}`} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
