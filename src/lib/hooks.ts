"use client";

import { useEffect, useRef, useState } from "react";

/** Tracks the user's reduced-motion preference (reactive to changes). */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

/** True once mounted on the client — guards against SSR/hydration mismatches. */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

/** Reactive matchMedia hook. */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    setMatches(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

/**
 * Pointer-driven tilt for cards/panels. Returns handlers + a style object
 * carrying CSS custom properties (`--rx`, `--ry`, `--mx`, `--my`) that the
 * consuming component maps onto a 3D transform / light highlight.
 */
export function useTilt(max = 8) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [style, setStyle] = useState<React.CSSProperties>({
    // defaults keep the element flat until interacted with
    ["--rx" as string]: "0deg",
    ["--ry" as string]: "0deg",
    ["--mx" as string]: "50%",
    ["--my" as string]: "50%",
  });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0..1
    const py = (e.clientY - rect.top) / rect.height; // 0..1
    setStyle({
      ["--rx" as string]: `${(0.5 - py) * max * 2}deg`,
      ["--ry" as string]: `${(px - 0.5) * max * 2}deg`,
      ["--mx" as string]: `${px * 100}%`,
      ["--my" as string]: `${py * 100}%`,
    });
  };

  const onLeave = () => {
    setStyle({
      ["--rx" as string]: "0deg",
      ["--ry" as string]: "0deg",
      ["--mx" as string]: "50%",
      ["--my" as string]: "50%",
    });
  };

  return { ref, style, onMove, onLeave };
}
