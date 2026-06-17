import type { Config } from "tailwindcss";

/**
 * Powerpath design system.
 *
 * Colors are exposed as CSS custom properties in globals.css and referenced
 * here via `var(--pp-*)` so the palette can be retuned in one place (and, if
 * ever needed, themed at runtime) without touching component code.
 */
const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/config/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "var(--pp-bg)",
          raised: "var(--pp-bg-2)",
          deep: "var(--pp-bg-0)",
        },
        ink: {
          DEFAULT: "var(--pp-text)",
          dim: "var(--pp-text-dim)",
          faint: "var(--pp-text-faint)",
        },
        line: {
          DEFAULT: "var(--pp-line)",
          strong: "var(--pp-line-strong)",
        },
        cyan: {
          DEFAULT: "var(--pp-cyan)",
          soft: "var(--pp-cyan-soft)",
        },
        magenta: {
          DEFAULT: "var(--pp-magenta)",
        },
        amber: {
          DEFAULT: "var(--pp-amber)",
        },
        panel: "var(--pp-panel)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "2xs": ["0.6875rem", { lineHeight: "1rem", letterSpacing: "0.04em" }],
      },
      letterSpacing: {
        tightest: "-0.04em",
        eyebrow: "0.22em",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      boxShadow: {
        panel:
          "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 24px 60px -20px rgba(0,0,0,0.7)",
        "panel-lift":
          "0 1px 0 0 rgba(255,255,255,0.08) inset, 0 40px 90px -28px rgba(0,0,0,0.85)",
        "glow-cyan": "0 0 0 1px rgba(31,214,255,0.35), 0 12px 40px -8px rgba(31,214,255,0.35)",
        "glow-cyan-sm": "0 0 24px -6px rgba(31,214,255,0.55)",
        "glow-magenta": "0 0 28px -8px rgba(192,73,127,0.5)",
        "inset-hair": "inset 0 0 0 1px rgba(255,255,255,0.06)",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent, var(--pp-bg) 70%)",
        "cyan-sheen":
          "linear-gradient(120deg, rgba(31,214,255,0.16), rgba(31,214,255,0) 45%)",
        "panel-sheen":
          "linear-gradient(160deg, rgba(255,255,255,0.06), rgba(255,255,255,0) 40%)",
      },
      transitionTimingFunction: {
        // smooth, "control-room" easing reused across micro-interactions
        precise: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "pulse-node": {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.15)" },
        },
        "flow-dash": {
          to: { strokeDashoffset: "-200" },
        },
        "fade-rise": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        sheen: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(220%)" },
        },
        "scan-y": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(900%)" },
        },
      },
      animation: {
        "pulse-node": "pulse-node 3.2s ease-in-out infinite",
        "flow-dash": "flow-dash 3s linear infinite",
        "fade-rise": "fade-rise 0.6s var(--ease-precise) both",
        sheen: "sheen 2.4s ease-in-out infinite",
        "scan-y": "scan-y 6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
