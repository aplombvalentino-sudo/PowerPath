"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { clamp } from "@/lib/utils";
import { inViewOnce, easePrecise } from "@/lib/motion";

type Tone = "cyan" | "magenta" | "amber";

const fill: Record<Tone, string> = {
  cyan: "linear-gradient(90deg, rgba(31,214,255,0.5), var(--pp-cyan))",
  magenta: "linear-gradient(90deg, rgba(192,73,127,0.45), var(--pp-magenta))",
  amber: "linear-gradient(90deg, rgba(244,176,78,0.4), var(--pp-amber))",
};

interface MeterProps {
  /** 0–100. */
  value: number;
  label?: string;
  /** Right-aligned value caption (defaults to the rounded number). */
  caption?: string;
  tone?: Tone;
  className?: string;
}

/**
 * A labelled horizontal score bar. The fill grows from zero when it scrolls
 * into view, and animates smoothly whenever `value` changes (e.g. when a user
 * switches strategy scenarios), so the data feels live.
 */
export function Meter({ value, label, caption, tone = "cyan", className }: MeterProps) {
  const pct = clamp(value, 0, 100);
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {(label || caption) && (
        <div className="flex items-baseline justify-between text-xs">
          {label && <span className="text-ink-dim">{label}</span>}
          <span className="font-mono tabular-nums text-ink">{caption ?? Math.round(pct)}</span>
        </div>
      )}
      <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/5 ring-1 ring-inset ring-white/5">
        <motion.span
          className="absolute inset-y-0 left-0 rounded-full"
          style={{ background: fill[tone] }}
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          animate={{ width: `${pct}%` }}
          viewport={inViewOnce}
          transition={{ duration: 0.8, ease: easePrecise }}
        />
      </div>
    </div>
  );
}
