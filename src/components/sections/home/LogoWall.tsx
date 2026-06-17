import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/components/ui/Icon";

interface Wordmark {
  name: string;
  glyph: IconName;
}

/**
 * Invented, plausible infra/energy/capital wordmarks. Rendered as monogram +
 * type (no external images), low-opacity by default and brightening on hover.
 */
const wordmarks: Wordmark[] = [
  { name: "Northwind Capital", glyph: "layers" },
  { name: "Helix Data", glyph: "data" },
  { name: "Cardinal Grid", glyph: "bolt" },
  { name: "Meridian Power", glyph: "forecast" },
  { name: "Atlas Compute", glyph: "workspace" },
  { name: "Verdant Storage", glyph: "shield" },
];

export function LogoWall() {
  return (
    <section aria-labelledby="logowall-caption" className="border-y border-line py-16 sm:py-20">
      <div className="pp-container">
        <Reveal>
          <p
            id="logowall-caption"
            className="text-center font-mono text-2xs uppercase tracking-eyebrow text-ink-faint"
          >
            Built for teams across data centers, energy, and infrastructure capital.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <ul className="mt-10 grid grid-cols-2 items-center gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
            {wordmarks.map((w) => (
              <li
                key={w.name}
                className="group flex items-center justify-center gap-2.5 opacity-45 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-line-strong text-ink-dim transition-colors duration-300 group-hover:border-cyan/40 group-hover:text-cyan">
                  <Icon name={w.glyph} size={16} />
                </span>
                <span className="text-sm font-semibold tracking-tight text-ink-dim transition-colors duration-300 group-hover:text-ink">
                  {w.name}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
