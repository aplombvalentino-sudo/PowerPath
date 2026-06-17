import type { SVGProps } from "react";

/**
 * Powerpath brand mark — a metallic node-network pierced by a rising cyan
 * arrow, rebuilt as crisp vector from the company logo so it stays sharp at
 * any size and sits cleanly on the dark UI (transparent background).
 *
 * `tile` renders the mark on a rounded navy plate (matching the original
 * logo's backdrop) — used for the favicon. The default is the transparent
 * mark used inline in the navbar and footer.
 */
interface LogoProps extends Omit<SVGProps<SVGSVGElement>, "viewBox"> {
  size?: number;
  tile?: boolean;
}

export function Logo({ size = 32, tile = false, className, ...rest }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      role="img"
      aria-label="Powerpath"
      className={className}
      {...rest}
    >
      <defs>
        <linearGradient id="pp-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f2f6fa" />
          <stop offset="45%" stopColor="#c2ccd6" />
          <stop offset="100%" stopColor="#6d7782" />
        </linearGradient>
        <linearGradient id="pp-metal-dark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8b94a0" />
          <stop offset="100%" stopColor="#2a2f37" />
        </linearGradient>
        <linearGradient id="pp-cyan" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#0bb4e0" />
          <stop offset="55%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#8af0ff" />
        </linearGradient>
        <radialGradient id="pp-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1fd6ff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#1fd6ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {tile && (
        <>
          <rect x="0.5" y="0.5" width="47" height="47" rx="11" fill="#0a1830" />
          <rect
            x="0.5"
            y="0.5"
            width="47"
            height="47"
            rx="11"
            fill="none"
            stroke="#1fd6ff"
            strokeOpacity="0.25"
          />
        </>
      )}

      {/* soft cyan halo behind the arrow */}
      <ellipse cx="30" cy="20" rx="17" ry="17" fill="url(#pp-glow)" opacity="0.6" />

      {/* network struts */}
      <path
        d="M24 11 L12 20 M24 11 L27 22 M12 20 L20 27 M27 22 L20 27 M12 20 L13 37 M20 27 L13 37 M20 27 L30 34 M27 22 L30 34"
        stroke="url(#pp-metal)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* nodes */}
      <circle cx="24" cy="11" r="3.2" fill="#eef4fa" stroke="#1b2330" strokeWidth="0.7" />
      <circle cx="12" cy="20" r="3" fill="url(#pp-metal)" stroke="#1b2330" strokeWidth="0.7" />
      <circle cx="27" cy="22" r="2.3" fill="url(#pp-metal)" stroke="#1b2330" strokeWidth="0.7" />
      <circle cx="13" cy="37" r="3.2" fill="url(#pp-metal-dark)" stroke="#11151c" strokeWidth="0.7" />
      <circle cx="30" cy="34" r="3.2" fill="url(#pp-metal)" stroke="#1b2330" strokeWidth="0.7" />
      {/* the bright cyan node */}
      <circle cx="20" cy="27" r="3.4" fill="url(#pp-cyan)" />
      <circle cx="20" cy="27" r="1.4" fill="#d8fbff" opacity="0.85" />

      {/* rising cyan arrow, layered over the network */}
      <polygon
        points="15,41 32,24 34.2,26.2 40,12 25.8,17.8 28,20 11,37"
        fill="url(#pp-cyan)"
        stroke="#0a8fb8"
        strokeWidth="0.5"
        strokeLinejoin="round"
      />
      {/* arrow sheen */}
      <path
        d="M13.5 38.6 L29.8 22.3"
        stroke="#dffaff"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}
