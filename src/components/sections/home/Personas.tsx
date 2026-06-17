import Link from "next/link";
import { personas } from "@/config/siteConfig";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { Icon } from "@/components/ui/Icon";

/**
 * Persona grid. Each card links to /solutions and lifts an edge light on hover
 * (the TiltCard glare plus a top hairline that brightens).
 */
export function Personas() {
  return (
    <section aria-labelledby="personas-title" className="pp-section">
      <div className="pp-container">
        <SectionHeading
          eyebrow="Who it's for"
          title={<span id="personas-title">Who uses Powerpath</span>}
          description="Four teams, one binding constraint. Powerpath gives each of them an independent, defensible read on time-to-power."
        />

        <Stagger className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {personas.map((persona) => (
            <StaggerItem key={persona.id} className="h-full">
              <Link
                href="/solutions"
                className="group block h-full rounded-[18px] outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                aria-label={`${persona.name} — see solutions`}
              >
                <TiltCard className="h-full">
                  {/* edge light that brightens on hover */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/0 to-transparent transition-all duration-300 group-hover:via-cyan/70"
                  />
                  <div className="flex h-full flex-col p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-2xs uppercase tracking-eyebrow text-ink-faint">
                        Audience
                      </span>
                      <Icon
                        name="arrow"
                        size={16}
                        className="text-ink-faint transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-cyan"
                      />
                    </div>
                    <h3 className="mt-5 text-base font-semibold tracking-tight text-ink">
                      {persona.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-dim">
                      {persona.blurb}
                    </p>
                  </div>
                </TiltCard>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
