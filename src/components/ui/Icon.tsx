import type { SVGProps } from "react";

/**
 * A small, dependency-free line-icon set drawn on a 24×24 grid with
 * `currentColor` strokes. Keys cover the product capabilities plus the
 * utility glyphs used across navigation, forms and widgets.
 */
const paths: Record<string, JSX.Element> = {
  // --- capability glyphs ---
  queue: (
    <>
      <rect x="3" y="4" width="18" height="3.2" rx="1" />
      <rect x="3" y="10.4" width="13" height="3.2" rx="1" />
      <rect x="3" y="16.8" width="8" height="3.2" rx="1" />
    </>
  ),
  forecast: (
    <>
      <path d="M3 17 L9 11 L13 14 L21 6" />
      <path d="M16 6 H21 V11" />
    </>
  ),
  site: (
    <>
      <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  strategy: (
    <>
      <circle cx="6" cy="6" r="2.2" />
      <circle cx="18" cy="6" r="2.2" />
      <circle cx="12" cy="18" r="2.2" />
      <path d="M7.6 7.6 11 15.8M16.4 7.6 13 15.8M8.2 6h7.6" />
    </>
  ),
  workspace: (
    <>
      <rect x="3.5" y="4" width="17" height="13" rx="2" />
      <path d="M3.5 8.4h17M8 20.5h8M12 17v3.5" />
    </>
  ),
  data: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="2.6" />
      <path d="M5 6v6c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6" />
      <path d="M5 12v6c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6v-6" />
    </>
  ),
  score: (
    <>
      <circle cx="12" cy="12" r="8.2" />
      <path d="M12 12 L12 6.2M12 12 L16 14.4" />
    </>
  ),
  compare: (
    <>
      <rect x="3.5" y="5" width="7" height="14" rx="1.4" />
      <rect x="13.5" y="8" width="7" height="11" rx="1.4" />
    </>
  ),
  decision: (
    <>
      <path d="M5 12.5 10 17.5 19 6.5" />
    </>
  ),
  // --- utility glyphs ---
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowDown: <path d="M12 5v14M6 13l6 6 6-6" />,
  check: <path d="M5 12.5 10 17.5 19 6.5" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  spark: (
    <>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
      <path d="M6.3 6.3l2.5 2.5M15.2 15.2l2.5 2.5M17.7 6.3l-2.5 2.5M8.8 15.2l-2.5 2.5" />
    </>
  ),
  external: (
    <>
      <path d="M14 5h5v5M19 5l-8 8" />
      <path d="M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5c0 4.4 3 8 7 10 4-2 7-5.6 7-10V6l-7-3Z" />
      <path d="M9 12l2 2 4-4.4" />
    </>
  ),
  filter: <path d="M3 5h18l-7 8v6l-4 2v-8L3 5Z" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6" />
      <path d="m20 20-3.6-3.6" />
    </>
  ),
  bolt: <path d="M13 3 4 14h6l-1 7 9-11h-6l1-7Z" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.2" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5M3 17l9 5 9-5" />
    </>
  ),
};

export type IconName = keyof typeof paths;

interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: IconName;
  size?: number;
}

export function Icon({ name, size = 20, className, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
