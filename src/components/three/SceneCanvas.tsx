"use client";

import { Canvas } from "@react-three/fiber";
import { Component, type ReactNode } from "react";
import GridScene from "./GridScene";
import { useReducedMotion } from "@/lib/hooks";

/**
 * Catches WebGL context-creation failures (old GPUs, blocked WebGL, headless)
 * and silently yields to the CSS atmosphere rendered behind the canvas.
 */
class GLBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    /* swallow — the CSS fallback layer is already on screen */
  }
  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

export default function SceneCanvas() {
  const reduced = useReducedMotion();

  return (
    <GLBoundary>
      <Canvas
        // The canvas is transparent so the CSS atmosphere shows through.
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 8.6], fov: 55, near: 0.1, far: 60 }}
        // Reduced motion -> render a single static frame instead of looping.
        frameloop={reduced ? "demand" : "always"}
        style={{ position: "absolute", inset: 0 }}
        onCreated={({ gl }) => gl.setClearAlpha(0)}
      >
        <GridScene paused={reduced} />
      </Canvas>
    </GLBoundary>
  );
}
