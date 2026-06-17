import { features } from "@/config/siteConfig";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

/**
 * Capability grid. The first feature card spans two columns on large screens
 * to break the rhythm into an asymmetric, information-dense layout.
 */
export function Benefits() {
  return (
    <section aria-labelledby="benefits-title" className="pp-section">
      <div className="pp-container">
        <SectionHeading
          eyebrow="Capabilities"
          title={
            <span id="benefits-title">
              One intelligence layer for power readiness
            </span>
          }
          description="From raw interconnection filings to an underwritten decision — five capabilities that turn time-to-power from a hopeful assumption into an analyzable line item."
          maxWidthClass="max-w-2xl"
        />

        <Stagger className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <StaggerItem
              key={feature.id}
              className={cn(i === 0 && "sm:col-span-2 lg:col-span-2")}
            >
              <TiltCard className="h-full">
                <div
                  className={cn(
                    "flex h-full flex-col p-6 sm:p-7",
                    i === 0 && "lg:flex-row lg:items-start lg:gap-8",
                  )}
                >
                  <div
                    className={cn(
                      "flex items-center justify-center rounded-xl border border-line-strong bg-cyan-soft text-cyan",
                      "h-11 w-11 shrink-0",
                      i === 0 && "lg:h-14 lg:w-14",
                    )}
                  >
                    <Icon name={feature.icon} size={i === 0 ? 26 : 22} />
                  </div>

                  <div className={cn("mt-5", i === 0 && "lg:mt-0")}>
                    <h3 className="text-lg font-semibold tracking-tight text-ink">
                      {feature.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-cyan">
                      {feature.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-dim">
                      {feature.short}
                    </p>

                    {i === 0 && (
                      <ul className="mt-5 flex flex-col gap-2 border-t border-line pt-5">
                        {feature.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm text-ink-dim"
                          >
                            <Icon
                              name="check"
                              size={15}
                              className="mt-0.5 shrink-0 text-cyan"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
