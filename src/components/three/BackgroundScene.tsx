"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { startPointerTracking } from "@/lib/pointerStore";

// The R3F canvas is client-only; never SSR it.
const SceneCanvas = dynamic(() => import("./SceneCanvas"), { ssr: false });

/**
 * The single, persistent background for the whole site. It is mounted once in
 * the root layout (which does not remount across route changes), so the 3D
 * scene's camera and animation state carry continuously between pages —
 * reinforcing the "same control room" feeling.
 *
 * Three stacked layers, all behind content (z-index -10):
 *   1. a static CSS atmosphere (always present — also the no-WebGL fallback)
 *   2. faint coordinate gridlines, masked toward the bottom
 *   3. the live R3F lattice
 *   4. an edge vignette to seat content
 */
export default function BackgroundScene() {
  useEffect(() => startPointerTracking(), []);

  return (
    <div
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, zIndex: -10, pointerEvents: "none" }}
    >
      {/* 1 — base atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(62% 48% at 50% -4%, rgba(31,214,255,0.12), transparent 60%)," +
            "radial-gradient(46% 46% at 86% 92%, rgba(192,73,127,0.09), transparent 62%)," +
            "radial-gradient(60% 60% at 12% 78%, rgba(31,214,255,0.05), transparent 60%)," +
            "var(--pp-bg)",
        }}
      />
      {/* 2 — coordinate gridlines */}
      <div className="pp-gridlines pp-mask-fade-b absolute inset-0 opacity-[0.18]" />
      {/* 3 — live scene */}
      <div className="absolute inset-0">
        <SceneCanvas />
      </div>
      {/* 4 — vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 120% at 50% 30%, transparent 55%, rgba(2,4,9,0.55) 100%)",
        }}
      />
    </div>
  );
}
