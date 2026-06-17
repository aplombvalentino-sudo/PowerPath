"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import { hero } from "@/config/siteConfig";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Stat } from "@/components/ui/Stat";
import { Chip } from "@/components/ui/Chip";
import { Icon } from "@/components/ui/Icon";
import { useReducedMotion } from "@/lib/hooks";
import { easePrecise } from "@/lib/motion";
import { cn } from "@/lib/utils";

/* The headline emphasizes a single clause via .pp-gradient-text. */
function Headline() {
  return (
    <h1 className="text-balance text-4xl font-semibold leading-[1.04] tracking-tightest text-ink sm:text-5xl lg:text-[3.6rem]">
      Know where the grid can power you —{" "}
      <span className="pp-gradient-text">and when.</span>
    </h1>
  );
}

/* -------------------------------------------------------------------------- */
/* Floating control-room panels                                               */
/* -------------------------------------------------------------------------- */
interface FloatCardProps {
  children: ReactNode;
  className?: string;
  /** Resting 3D placement so the cluster reads with real depth. */
  depth: { z: number; rotX: number; rotY: number };
  /** Drift animation phase (seconds) so cards don't move in lockstep. */
  delay: number;
  reduced: boolean;
  /** Pointer parallax strength multiplier. */
  parallax: number;
  px: MotionValue<number>;
  py: MotionValue<number>;
}

function FloatCard({
  children,
  className,
  depth,
  delay,
  reduced,
  parallax,
  px,
  py,
}: FloatCardProps) {
  // Outer layer: pointer parallax (translates slightly opposite the cursor).
  // Kept separate from the drift layer below so the bound MotionValues and the
  // looping `animate` never fight over the same transform key.
  const tx = useTransform(px, [-1, 1], [parallax * 18, parallax * -18]);
  const ty = useTransform(py, [-1, 1], [parallax * 14, parallax * -14]);

  return (
    <motion.div
      className={cn("absolute will-change-transform", className)}
      style={{ x: reduced ? 0 : tx, y: reduced ? 0 : ty }}
    >
      {/* Drift + perspective layer */}
      <motion.div
        className="preserve-3d"
        style={{ translateZ: depth.z, rotateX: depth.rotX, rotateY: depth.rotY }}
        initial={{ opacity: 0, y: 24 }}
        animate={reduced ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -10, 0] }}
        transition={
          reduced
            ? { duration: 0.6, ease: easePrecise }
            : {
                opacity: { duration: 0.7, ease: easePrecise, delay },
                y: { duration: 7.5, ease: "easeInOut", repeat: Infinity, delay },
              }
        }
      >
        <div className="pp-panel pp-ticks shadow-panel-lift">{children}</div>
      </motion.div>
    </motion.div>
  );
}

/* Mini time-to-power readout card. */
function TtpCard() {
  return (
    <div className="w-[clamp(15rem,22vw,17rem)] p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-2xs uppercase tracking-eyebrow text-cyan">
          Time-to-power
        </span>
        <Icon name="clock" size={15} className="text-ink-faint" />
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="font-mono text-3xl font-semibold tracking-tight text-ink tnum">
          Q3 2028
        </span>
        <span className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
          P70
        </span>
      </div>
      <p className="mt-1 text-xs text-ink-dim">Blue Ridge Compute Campus · PJM</p>
      {/* P50 / P70 / P90 window ticks */}
      <div className="mt-4">
        <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/5 ring-1 ring-inset ring-white/5">
          <span
            className="absolute inset-y-0 left-0 rounded-full"
            style={{
              width: "62%",
              background:
                "linear-gradient(90deg, rgba(31,214,255,0.5), var(--pp-cyan))",
            }}
          />
          <span
            aria-hidden
            className="absolute top-1/2 h-2.5 w-0.5 -translate-y-1/2 rounded bg-amber"
            style={{ left: "62%" }}
          />
        </div>
        <div className="mt-2 flex justify-between font-mono text-2xs tracking-wide text-ink-faint tnum">
          <span>P50 ’28.4</span>
          <span className="text-amber">P70 ’29.1</span>
          <span>P90 ’30.6</span>
        </div>
      </div>
    </div>
  );
}

/* Tiny queue row with a status chip. */
function QueueCard() {
  const rows = [
    { id: "ERCOT-2290", label: "IA Executed", tone: "cyan" as const },
    { id: "MISO-7714", label: "Facilities", tone: "amber" as const },
    { id: "PJM-5102", label: "Feasibility", tone: "muted" as const },
  ];
  return (
    <div className="w-[clamp(15rem,21vw,16.5rem)] p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-2xs uppercase tracking-eyebrow text-cyan">
          Queue positions
        </span>
        <Icon name="queue" size={15} className="text-ink-faint" />
      </div>
      <ul className="mt-3 flex flex-col gap-2">
        {rows.map((r) => (
          <li
            key={r.id}
            className="flex items-center justify-between rounded-lg border border-line px-2.5 py-1.5"
          >
            <span className="font-mono text-2xs tracking-wide text-ink tnum">
              {r.id}
            </span>
            <Chip tone={r.tone}>{r.label}</Chip>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Small risk gauge as a radial SVG arc. */
function RiskCard({ reduced }: { reduced: boolean }) {
  const value = 64; // riskScore
  const radius = 48; // matches the arc path geometry below
  const circumference = Math.PI * radius; // half ring length
  const dash = (value / 100) * circumference;
  return (
    <div className="w-[clamp(13rem,18vw,14.5rem)] p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-2xs uppercase tracking-eyebrow text-cyan">
          Risk score
        </span>
        <Icon name="shield" size={15} className="text-ink-faint" />
      </div>
      <div className="mt-2 flex items-center justify-center">
        <svg width="120" height="74" viewBox="0 0 120 74" aria-hidden>
          <path
            d="M 12 66 A 48 48 0 0 1 108 66"
            fill="none"
            stroke="rgba(130,165,215,0.18)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <motion.path
            d="M 12 66 A 48 48 0 0 1 108 66"
            fill="none"
            stroke="var(--pp-magenta)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${circumference}`}
            initial={reduced ? false : { strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 1.1, ease: easePrecise, delay: 0.5 }}
          />
        </svg>
      </div>
      <div className="-mt-7 text-center">
        <span className="font-mono text-2xl font-semibold text-ink tnum">{value}</span>
        <span className="ml-1 font-mono text-2xs uppercase tracking-wider text-ink-faint">
          / 100
        </span>
      </div>
      <p className="mt-1 text-center text-2xs text-ink-dim">Elevated · upgrade exposure</p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Hero                                                                       */
/* -------------------------------------------------------------------------- */
export function Hero() {
  const reduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);

  // Normalized pointer position (-1..1) shared by all floating cards.
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 60, damping: 18, mass: 0.6 });
  const py = useSpring(rawY, { stiffness: 60, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (reduced) return;
    const el = stageRef.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rawX.set(Math.max(-1, Math.min(1, nx * 2)));
      rawY.set(Math.max(-1, Math.min(1, ny * 2)));
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, rawX, rawY]);

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-28 sm:pt-36 lg:min-h-[calc(100vh-4rem)] lg:pt-40"
    >
      {/* Hairline grid wash behind the hero. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 pp-gridlines opacity-[0.5] pp-mask-fade-b"
      />

      <div className="pp-container">
        <div className="grid items-center gap-y-16 pb-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-x-12 lg:pb-32">
          {/* Left column — copy + CTAs + stats */}
          <div className="flex flex-col gap-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: easePrecise }}
            >
              <Eyebrow>{hero.eyebrow}</Eyebrow>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easePrecise, delay: 0.05 }}
              id="hero-title"
            >
              <Headline />
            </motion.div>

            <motion.p
              className="max-w-xl text-balance text-base leading-relaxed text-ink-dim sm:text-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easePrecise, delay: 0.12 }}
            >
              {hero.sub}
            </motion.p>

            <motion.div
              className="flex flex-wrap items-center gap-3 pt-1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easePrecise, delay: 0.18 }}
            >
              <Button href={hero.primaryCta.href} size="lg" icon="arrow">
                {hero.primaryCta.label}
              </Button>
              <Button href={hero.secondaryCta.href} variant="ghost" size="lg">
                {hero.secondaryCta.label}
              </Button>
            </motion.div>

            <motion.div
              className="mt-4 grid grid-cols-3 gap-6 border-t border-line pt-7"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easePrecise, delay: 0.26 }}
            >
              {hero.stats.map((s) => (
                <Stat key={s.label} value={s.value} label={s.label} />
              ))}
            </motion.div>
          </div>

          {/* Right column — floating 3D control-room cluster */}
          <div
            ref={stageRef}
            className="perspective-near relative hidden h-[30rem] lg:block"
            aria-hidden
          >
            <div className="preserve-3d relative h-full w-full">
              <FloatCard
                depth={{ z: 40, rotX: 6, rotY: -12 }}
                delay={0}
                reduced={reduced}
                parallax={1.3}
                px={px}
                py={py}
                className="left-[2%] top-[4%]"
              >
                <TtpCard />
              </FloatCard>

              <FloatCard
                depth={{ z: 0, rotX: 8, rotY: -10 }}
                delay={1.1}
                reduced={reduced}
                parallax={0.8}
                px={px}
                py={py}
                className="right-[1%] top-[24%]"
              >
                <QueueCard />
              </FloatCard>

              <FloatCard
                depth={{ z: 70, rotX: 5, rotY: -14 }}
                delay={0.6}
                reduced={reduced}
                parallax={1.7}
                px={px}
                py={py}
                className="bottom-[2%] left-[14%]"
              >
                <RiskCard reduced={reduced} />
              </FloatCard>
            </div>
          </div>

          {/* Mobile / tablet — show one static, simplified card */}
          <div className="lg:hidden">
            <div className="pp-panel pp-ticks shadow-panel-lift">
              <TtpCard />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
