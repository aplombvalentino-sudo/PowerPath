"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { workSteps } from "@/config/siteConfig";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { useReducedMotion } from "@/lib/hooks";
import { easePrecise } from "@/lib/motion";
import { cn } from "@/lib/utils";

const ADVANCE_MS = 5000;

/* -------------------------------------------------------------------------- */
/* Per-step mock visualizations (inline SVG + Framer Motion)                  */
/* -------------------------------------------------------------------------- */

/** 01 — Ingest: scattered raw rows converge into a clean lattice. */
function IngestViz({ reduced }: { reduced: boolean }) {
  const rawRows = [
    { x: 14, y: 22, w: 70 },
    { x: 40, y: 50, w: 54 },
    { x: 20, y: 86, w: 88 },
    { x: 60, y: 120, w: 46 },
  ];
  const cols = [0, 1, 2, 3];
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" role="img" aria-label="Raw filings converging into a normalized lattice">
      {/* messy raw rows on the left */}
      {rawRows.map((r, i) => (
        <motion.rect
          key={`raw-${i}`}
          x={r.x}
          y={r.y}
          width={r.w}
          height="10"
          rx="3"
          fill="rgba(130,165,215,0.22)"
          initial={reduced ? false : { opacity: 0, x: r.x - 16 }}
          animate={{ opacity: [0.9, 0.2], x: r.x }}
          transition={{ duration: 1.6, ease: easePrecise, delay: i * 0.1 }}
        />
      ))}
      {/* clean normalized lattice on the right */}
      {cols.map((c) =>
        [0, 1, 2, 3].map((row) => (
          <motion.rect
            key={`cell-${c}-${row}`}
            x={176 + c * 32}
            y={36 + row * 28}
            width="24"
            height="18"
            rx="3"
            fill={row === 0 ? "var(--pp-cyan)" : "rgba(31,214,255,0.16)"}
            stroke="rgba(31,214,255,0.35)"
            strokeWidth="0.75"
            initial={reduced ? false : { opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.5,
              ease: easePrecise,
              delay: 0.4 + (c + row) * 0.06,
            }}
          />
        )),
      )}
      <line x1="150" y1="20" x2="150" y2="160" stroke="rgba(130,165,215,0.18)" strokeWidth="1" strokeDasharray="3 4" />
    </svg>
  );
}

/** 02 — Score: scattered bars resolve into a single gauge. */
function ScoreViz({ reduced }: { reduced: boolean }) {
  const bars = [44, 70, 28, 86, 52];
  const radius = 52;
  const circ = Math.PI * radius;
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" role="img" aria-label="Bars resolving into a probabilistic score gauge">
      {bars.map((h, i) => (
        <motion.rect
          key={`bar-${i}`}
          x={20 + i * 22}
          width="12"
          rx="2"
          fill="rgba(31,214,255,0.3)"
          initial={reduced ? { y: 150 - h, height: h, opacity: 1 } : { y: 150, height: 0 }}
          animate={
            reduced
              ? { y: 150 - h, height: h, opacity: 1 }
              : {
                  y: [150 - h, 150 - h, 150],
                  height: [h, h, 0],
                  opacity: [1, 1, 0],
                }
          }
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 2, ease: easePrecise, delay: i * 0.08, times: [0, 0.4, 1] }
          }
        />
      ))}
      <line x1="14" y1="150" x2="138" y2="150" stroke="rgba(130,165,215,0.2)" strokeWidth="1" />
      {/* gauge */}
      <g transform="translate(232 112)">
        <path
          d={`M ${-radius} 0 A ${radius} ${radius} 0 0 1 ${radius} 0`}
          fill="none"
          stroke="rgba(130,165,215,0.18)"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <motion.path
          d={`M ${-radius} 0 A ${radius} ${radius} 0 0 1 ${radius} 0`}
          fill="none"
          stroke="var(--pp-cyan)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={`${circ * 0.74} ${circ}`}
          initial={reduced ? false : { strokeDashoffset: circ }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 1, ease: easePrecise, delay: 0.9 }}
        />
        <text x="0" y="-6" textAnchor="middle" className="fill-[var(--pp-text)] font-mono" fontSize="22" fontWeight="600">
          74
        </text>
        <text x="0" y="14" textAnchor="middle" className="fill-[var(--pp-text-faint)] font-mono" fontSize="8" letterSpacing="1.5">
          TTP SCORE
        </text>
      </g>
    </svg>
  );
}

/** 03 — Compare: two site columns with scores. */
function CompareViz({ reduced }: { reduced: boolean }) {
  const sites = [
    { label: "Site Alpha", score: 82, x: 60, tone: "var(--pp-cyan)" },
    { label: "Site Delta", score: 49, x: 200, tone: "var(--pp-magenta)" },
  ];
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" role="img" aria-label="Two candidate sites compared by readiness score">
      {sites.map((s, i) => {
        const barH = (s.score / 100) * 110;
        return (
          <g key={s.label}>
            <rect x={s.x - 28} y={26} width="56" height="120" rx="6" fill="rgba(130,165,215,0.06)" stroke="rgba(130,165,215,0.16)" strokeWidth="0.75" />
            <motion.rect
              x={s.x - 18}
              width="36"
              rx="4"
              fill={s.tone}
              opacity={0.85}
              initial={reduced ? { y: 138 - barH, height: barH } : { y: 138, height: 0 }}
              animate={{ y: 138 - barH, height: barH }}
              transition={{ duration: 0.9, ease: easePrecise, delay: 0.2 + i * 0.18 }}
            />
            <text x={s.x} y={20} textAnchor="middle" className="fill-[var(--pp-text-dim)]" fontSize="9">
              {s.label}
            </text>
            <text x={s.x} y={166} textAnchor="middle" className="fill-[var(--pp-text)] font-mono" fontSize="15" fontWeight="600">
              {s.score}
            </text>
          </g>
        );
      })}
      {/* preferred marker */}
      <motion.g
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 1.1 }}
      >
        <circle cx="60" cy="40" r="9" fill="var(--pp-cyan)" />
        <path d="M 55.5 40 L 58.5 43 L 64.5 36.5" fill="none" stroke="#021018" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
    </svg>
  );
}

/** 04 — Decide: a memo document with a check. */
function DecideViz({ reduced }: { reduced: boolean }) {
  const lines = [70, 120, 96, 140, 110];
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" role="img" aria-label="A siting memo finalized with a recommendation">
      <motion.g
        initial={reduced ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: easePrecise }}
      >
        <rect x="92" y="22" width="136" height="138" rx="8" fill="rgba(130,165,215,0.06)" stroke="rgba(130,165,215,0.2)" strokeWidth="0.9" />
        <rect x="108" y="38" width="80" height="9" rx="2.5" fill="rgba(31,214,255,0.5)" />
        {lines.map((w, i) => (
          <motion.rect
            key={i}
            x="108"
            y={60 + i * 16}
            height="6"
            rx="2"
            fill="rgba(130,165,215,0.22)"
            initial={reduced ? { width: w } : { width: 0 }}
            animate={{ width: w }}
            transition={
              reduced ? { duration: 0 } : { duration: 0.5, ease: easePrecise, delay: 0.2 + i * 0.1 }
            }
          />
        ))}
      </motion.g>
      {/* recommendation seal */}
      <motion.g
        initial={reduced ? false : { scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.9 }}
      >
        <circle cx="206" cy="138" r="18" fill="var(--pp-cyan)" />
        <path d="M 198 138 L 203 143 L 215 131" fill="none" stroke="#021018" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
    </svg>
  );
}

const vizById: Record<string, (p: { reduced: boolean }) => JSX.Element> = {
  ingest: IngestViz,
  score: ScoreViz,
  compare: CompareViz,
  decide: DecideViz,
};

/* -------------------------------------------------------------------------- */
/* How it works stepper                                                       */
/* -------------------------------------------------------------------------- */
export function HowItWorks() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = workSteps.length;
  const goTo = useCallback((i: number) => setActive(((i % total) + total) % total), [total]);

  // Auto-advance, paused on hover/focus and gated by reduced motion.
  useEffect(() => {
    if (reduced || paused) return;
    const t = window.setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, ADVANCE_MS);
    return () => window.clearInterval(t);
  }, [reduced, paused, total]);

  const step = workSteps[active];
  const Viz = vizById[step.id];

  return (
    <section aria-labelledby="how-title" className="pp-section">
      <div className="pp-container">
        <SectionHeading
          eyebrow="How it works"
          title={<span id="how-title">From raw filings to an underwritten decision</span>}
          description="Four stages turn fragmented interconnection data into a recommendation your committee can stand behind."
        />

        <div
          className="mt-14"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          {/* Desktop: horizontal connector with numbered tabs */}
          <div
            className="hidden lg:block"
            role="tablist"
            aria-label="How Powerpath works"
          >
            <div className="relative">
              {/* connector line */}
              <div aria-hidden className="absolute left-0 right-0 top-5 h-px bg-line-strong" />
              <motion.div
                aria-hidden
                className="absolute top-5 h-px bg-cyan shadow-glow-cyan-sm"
                animate={{ left: 0, width: `${((active + 0.5) / total) * 100}%` }}
                transition={{ duration: 0.5, ease: easePrecise }}
              />
              <div className="relative grid grid-cols-4 gap-4">
                {workSteps.map((s, i) => {
                  const isActive = i === active;
                  return (
                    <button
                      key={s.id}
                      role="tab"
                      id={`how-tab-${s.id}`}
                      aria-selected={isActive}
                      aria-controls={`how-panel-${s.id}`}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => goTo(i)}
                      onKeyDown={(e) => {
                        if (e.key === "ArrowRight") {
                          e.preventDefault();
                          goTo(active + 1);
                        } else if (e.key === "ArrowLeft") {
                          e.preventDefault();
                          goTo(active - 1);
                        }
                      }}
                      className="group flex flex-col items-start gap-3 pt-0 text-left outline-none"
                    >
                      <span
                        className={cn(
                          "flex h-10 w-10 items-center justify-center rounded-full border font-mono text-sm transition-all duration-300 ease-precise",
                          isActive
                            ? "border-cyan/60 bg-cyan text-[#021018] shadow-glow-cyan-sm"
                            : "border-line-strong bg-bg text-ink-dim group-hover:border-cyan/40 group-hover:text-ink",
                        )}
                      >
                        {s.index}
                      </span>
                      <span
                        className={cn(
                          "text-sm font-medium tracking-tight transition-colors duration-300",
                          isActive ? "text-ink" : "text-ink-faint group-hover:text-ink-dim",
                        )}
                      >
                        {s.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active panel with 3D depth swap */}
            <div className="perspective-near mt-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step.id}
                  id={`how-panel-${step.id}`}
                  role="tabpanel"
                  aria-labelledby={`how-tab-${step.id}`}
                  initial={reduced ? false : { opacity: 0, rotateX: 8, y: 18, transformPerspective: 1200 }}
                  animate={{ opacity: 1, rotateX: 0, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, rotateX: -6, y: -14, transformPerspective: 1200 }}
                  transition={{ duration: 0.45, ease: easePrecise }}
                  className="grid grid-cols-[1.1fr_0.9fr] items-stretch gap-6"
                >
                  <div className="pp-panel pp-ticks flex flex-col justify-between p-8">
                    <div>
                      <div className="flex items-center gap-3">
                        <Icon name={step.icon} size={22} className="text-cyan" />
                        <span className="font-mono text-2xs uppercase tracking-eyebrow text-ink-faint">
                          Stage {step.index} / 04
                        </span>
                      </div>
                      <h3 className="mt-4 text-2xl font-semibold tracking-tight text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-dim">
                        {step.body}
                      </p>
                    </div>
                    <ul className="mt-7 flex flex-col gap-2.5 border-t border-line pt-6">
                      {step.detail.map((d) => (
                        <li key={d} className="flex items-start gap-2.5 text-sm text-ink-dim">
                          <Icon name="check" size={15} className="mt-0.5 shrink-0 text-cyan" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pp-panel-raised relative flex items-center justify-center overflow-hidden p-6 shadow-panel">
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 pp-gridlines opacity-30"
                    />
                    <div className="relative h-44 w-full">
                      <Viz reduced={reduced} />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile / tablet: vertical stepper */}
          <ol className="flex flex-col gap-4 lg:hidden">
            {workSteps.map((s, i) => {
              const isActive = i === active;
              const StepViz = vizById[s.id];
              return (
                <li key={s.id}>
                  <button
                    onClick={() => goTo(i)}
                    aria-expanded={isActive}
                    aria-controls={`how-m-panel-${s.id}`}
                    className="flex w-full items-center gap-4 text-left"
                  >
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-mono text-xs transition-all duration-300",
                        isActive
                          ? "border-cyan/60 bg-cyan text-[#021018]"
                          : "border-line-strong bg-bg text-ink-dim",
                      )}
                    >
                      {s.index}
                    </span>
                    <span
                      className={cn(
                        "text-sm font-medium tracking-tight",
                        isActive ? "text-ink" : "text-ink-dim",
                      )}
                    >
                      {s.title}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={`how-m-panel-${s.id}`}
                        initial={reduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: easePrecise }}
                        className="overflow-hidden"
                      >
                        <div className="ml-[3.25rem] mt-3 pp-panel p-5">
                          <p className="text-sm leading-relaxed text-ink-dim">{s.body}</p>
                          <div className="pp-panel-raised mt-4 flex h-32 items-center justify-center overflow-hidden p-3">
                            <StepViz reduced={reduced} />
                          </div>
                          <ul className="mt-4 flex flex-col gap-2 border-t border-line pt-4">
                            {s.detail.map((d) => (
                              <li key={d} className="flex items-start gap-2.5 text-sm text-ink-dim">
                                <Icon name="check" size={15} className="mt-0.5 shrink-0 text-cyan" />
                                <span>{d}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
