"use client";

/**
 * A tiny, render-free store for global pointer + scroll state.
 *
 * The 3D background and parallax effects need pointer/scroll values every
 * animation frame. Pushing those through React state would cause a re-render
 * storm, so instead we keep mutable values in a module singleton and let the
 * R3F `useFrame` loop (and a few imperative effects) read them directly.
 */
export interface PointerState {
  /** Normalized pointer position, each axis in [-1, 1], origin at center. */
  x: number;
  y: number;
  /** Smoothed (eased) values — updated by the scene's frame loop. */
  smoothX: number;
  smoothY: number;
  /** Normalized full-document scroll progress in [0, 1]. */
  scroll: number;
  /** Whether a coarse pointer (touch) is in use — drives perf fallbacks. */
  isTouch: boolean;
}

export const pointer: PointerState = {
  x: 0,
  y: 0,
  smoothX: 0,
  smoothY: 0,
  scroll: 0,
  isTouch: false,
};

let started = false;

/** Idempotently attach the global listeners. Safe to call from any client. */
export function startPointerTracking(): () => void {
  if (typeof window === "undefined") return () => {};
  if (started) return () => {};
  started = true;

  const onMove = (e: PointerEvent) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    if (e.pointerType === "touch") pointer.isTouch = true;
  };

  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    pointer.scroll = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
  };

  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  return () => {
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("scroll", onScroll);
    started = false;
  };
}
