import type { Status } from "@/config/mockData";

/**
 * Shared color/tone mapping so every data surface (Product queue table, Demo
 * sandbox, detail panels) renders status and scores consistently. Tones match
 * the <Chip tone> API.
 */
export type Tone = "cyan" | "magenta" | "amber" | "muted";

export const statusTone: Record<Status, Tone> = {
  Feasibility: "muted",
  "System Impact Study": "amber",
  "Facilities Study": "amber",
  "IA Executed": "cyan",
  "Under Construction": "cyan",
  Energized: "cyan",
};

/** Higher time-to-power score = closer/likelier => cyan; low => magenta. */
export function ttpTone(score: number): Tone {
  if (score >= 70) return "cyan";
  if (score >= 50) return "amber";
  return "magenta";
}

/** Higher risk = magenta; low = cyan. */
export function riskTone(score: number): Tone {
  if (score >= 65) return "magenta";
  if (score >= 45) return "amber";
  return "cyan";
}

/** Map a 0–100 score to the matching CSS color variable (for inline styling). */
export function toneColor(tone: Tone): string {
  switch (tone) {
    case "cyan":
      return "var(--pp-cyan)";
    case "magenta":
      return "var(--pp-magenta)";
    case "amber":
      return "var(--pp-amber)";
    default:
      return "var(--pp-text-faint)";
  }
}
