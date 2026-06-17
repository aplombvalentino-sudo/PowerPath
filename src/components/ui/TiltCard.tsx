"use client";

import { type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useTilt } from "@/lib/hooks";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Max tilt in degrees. */
  max?: number;
  /** Disable the moving light highlight (e.g. for dense content). */
  noGlare?: boolean;
}

/**
 * A panel that tilts toward the pointer in real 3D, with a soft specular
 * highlight that tracks the cursor along the surface. The rotation is driven
 * by CSS custom properties (`--rx`, `--ry`, `--mx`, `--my`) from useTilt and
 * applied through an inline transform, so it degrades to a flat, still card
 * under reduced motion (the transition is neutralized and the values reset).
 */
export function TiltCard({ children, className, max = 7, noGlare }: TiltCardProps) {
  const { ref, style, onMove, onLeave } = useTilt(max);

  return (
    <div className="perspective-near">
      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{
          ...style,
          transform:
            "perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))",
        }}
        className={cn(
          "pp-panel pp-ticks group relative h-full overflow-hidden shadow-panel transition-[transform,box-shadow] duration-300 ease-precise will-change-transform hover:shadow-panel-lift",
          className,
        )}
      >
        {!noGlare && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(360px circle at var(--mx,50%) var(--my,50%), rgba(31,214,255,0.16), transparent 45%)",
            }}
          />
        )}
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  );
}
