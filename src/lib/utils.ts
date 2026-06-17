import { clsx, type ClassValue } from "clsx";

/** Tiny class combiner. (We keep it dependency-light — no tailwind-merge.) */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

/** Clamp a number to a range. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Linear interpolation. */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Map a value from one range to another (unclamped). */
export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
): number {
  if (inMax === inMin) return outMin;
  return outMin + ((value - inMin) * (outMax - outMin)) / (inMax - inMin);
}

/** Format a whole number with thousands separators. */
export function formatNumber(n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
}

/** Format megawatts compactly (e.g. 1200 -> "1.2 GW", 480 -> "480 MW"). */
export function formatPower(mw: number): string {
  if (mw >= 1000) {
    const gw = mw / 1000;
    return `${gw % 1 === 0 ? gw.toFixed(0) : gw.toFixed(1)} GW`;
  }
  return `${formatNumber(mw)} MW`;
}

/** Stable id helper for keys / aria wiring. */
export function slug(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
