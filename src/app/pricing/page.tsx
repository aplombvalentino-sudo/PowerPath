import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { TiltCard } from "@/components/ui/TiltCard";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Chip } from "@/components/ui/Chip";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { PricingMatrix } from "@/components/widgets/pricing/PricingMatrix";
import { pricingTiers } from "@/config/siteConfig";
import { cn } from "@/lib/utils";

export const metadata = { title: "Pricing" };

/** Cross-plan guarantees rendered in the closing strip. */
const everyPlanIncludes: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "data",
    title: "Continuous data refresh",
    body: "Queue filings, interconnection agreements and utility data ingested and normalized on a rolling cadence — no stale snapshots.",
  },
  {
    icon: "score",
    title: "Explainable scores",
    body: "Every time-to-power window and risk score exposes its drivers — study phase, upgrades, withdrawals, congestion — so you can defend it in committee.",
  },
  {
    icon: "decision",
    title: "Illustrative-to-production path",
    body: "Start in the demo sandbox on illustrative data, then graduate the same workflow onto your live markets and calibrated models.",
  },
  {
    icon: "shield",
    title: "Security from day one",
    body: "Encrypted in transit and at rest, scoped access, and an upgrade path to SSO, role controls and audit logging as you scale.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Enterprise pricing, scoped to your markets."
        intro="Powerpath is sold by contract, not by credit card. Pricing scales with the markets you cover, the seats you deploy and the depth of modeling you need — so we scope every engagement to the decisions it underwrites. No self-serve tier, no per-query metering surprises."
        actions={
          <>
            <Button href="/contact" icon="arrow" size="lg">
              Talk to sales
            </Button>
            <Button href="/demo" variant="ghost" size="lg">
              Explore the demo
            </Button>
          </>
        }
        aside={
          <Panel ticks className="w-full max-w-sm p-6">
            <Eyebrow>How we price</Eyebrow>
            <ul className="mt-5 flex flex-col gap-4">
              {[
                ["Market coverage", "From a single ISO/RTO to full multi-market coverage."],
                ["Team footprint", "Single analyst seat through organization-wide deployment."],
                ["Modeling depth", "Standard windows, or custom models calibrated to your portfolio."],
              ].map(([label, body]) => (
                <li key={label} className="flex flex-col gap-1">
                  <span className="font-mono text-2xs uppercase tracking-eyebrow text-cyan">
                    {label}
                  </span>
                  <span className="text-sm leading-relaxed text-ink-dim">{body}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-line pt-4 font-mono text-2xs uppercase tracking-wider text-ink-faint">
              Annual contracts · Custom ACV
            </p>
          </Panel>
        }
      />

      {/* ---------------------------------------------------------------- */}
      {/* Tier cards                                                       */}
      {/* ---------------------------------------------------------------- */}
      <section className="pp-section" aria-labelledby="tiers-heading">
        <div className="pp-container">
          <SectionHeading
            eyebrow="Plans"
            title={<span id="tiers-heading">Three ways to engage</span>}
            description="Every plan is quoted to your scope. Choose the footprint that matches where you are in the time-to-power practice — from a first analyst to a platform underwriting at scale."
          />

          <Stagger className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-stretch">
            {pricingTiers.map((tier) => (
              <StaggerItem
                key={tier.id}
                className={cn("h-full", tier.highlighted && "lg:-mt-4 lg:mb-4")}
              >
                <TiltCard
                  noGlare
                  className={cn(
                    "flex h-full flex-col p-7 sm:p-8",
                    tier.highlighted && "shadow-glow-cyan ring-1 ring-cyan/40",
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-semibold tracking-tight text-ink">
                      {tier.name}
                    </h3>
                    {tier.highlighted && <Chip tone="cyan">Most popular</Chip>}
                  </div>

                  <p className="mt-3 min-h-[2.75rem] text-sm leading-relaxed text-ink-dim">
                    {tier.positioning}
                  </p>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="font-mono text-4xl font-semibold tracking-tightest text-ink tnum">
                      {tier.price}
                    </span>
                    <span className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
                      {tier.cadence}
                    </span>
                  </div>

                  <div className="my-6 h-px w-full bg-line" aria-hidden />

                  <ul className="flex flex-col gap-3">
                    {tier.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span
                          aria-hidden
                          className="mt-0.5 shrink-0 text-cyan"
                        >
                          <Icon name="check" size={17} />
                        </span>
                        <span className="text-sm leading-snug text-ink">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-2">
                    <Button
                      href={tier.cta.href}
                      variant={tier.highlighted ? "primary" : "ghost"}
                      icon="arrow"
                      className="w-full"
                    >
                      {tier.cta.label}
                    </Button>
                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-6">
            <p className="text-center font-mono text-2xs uppercase tracking-wider text-ink-faint">
              All prices quoted on annual contracts · figures shown are illustrative tiers, not list prices
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Comparison matrix                                                */}
      {/* ---------------------------------------------------------------- */}
      <section className="pp-section pt-0" aria-labelledby="matrix-heading">
        <div className="pp-container">
          <SectionHeading
            eyebrow="Compare"
            title={<span id="matrix-heading">What&rsquo;s in each plan</span>}
            description="Feature coverage across the three plans. Capabilities deepen as you move from a single-analyst footprint to organization-wide deployment."
          />
          <Reveal className="mt-10">
            <PricingMatrix />
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Every plan includes                                              */}
      {/* ---------------------------------------------------------------- */}
      <section className="pp-section pt-0" aria-labelledby="includes-heading">
        <div className="pp-container">
          <SectionHeading
            eyebrow="Standard on every plan"
            title={<span id="includes-heading">Every plan includes</span>}
            description="Whatever scope you start with, the foundations are the same: live data, scores you can defend, and a clean path from sandbox to production."
          />
          <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {everyPlanIncludes.map((item) => (
              <StaggerItem key={item.title} className="h-full">
                <Panel className="flex h-full flex-col gap-3 p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-soft text-cyan ring-1 ring-inset ring-cyan/20">
                    <Icon name={item.icon} size={20} />
                  </span>
                  <h3 className="text-base font-semibold tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-dim">{item.body}</p>
                </Panel>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Final CTA band                                                   */}
      {/* ---------------------------------------------------------------- */}
      <section className="pp-section pt-0">
        <div className="pp-container">
          <Reveal>
            <Panel
              raised
              ticks
              className="relative overflow-hidden p-8 sm:p-12 lg:p-16"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-cyan-sheen opacity-60"
              />
              <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
                <div className="flex flex-col gap-4">
                  <Eyebrow>Scope your engagement</Eyebrow>
                  <h2 className="text-balance text-3xl font-semibold tracking-tightest text-ink sm:text-[2.4rem]">
                    Let&rsquo;s price it to your markets.
                  </h2>
                  <p className="max-w-xl text-balance text-[15px] leading-relaxed text-ink-dim sm:text-base">
                    Tell us which ISOs and RTOs you&rsquo;re working, how many people
                    need access, and what you&rsquo;re underwriting. We&rsquo;ll come
                    back with a scoped proposal and a working session on your live
                    markets.
                  </p>
                </div>
                <div className="flex flex-col gap-3 lg:items-end">
                  <Button href="/contact" icon="arrow" size="lg" className="w-full sm:w-auto">
                    Talk to sales
                  </Button>
                  <Button
                    href="/demo"
                    variant="ghost"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    Open the demo sandbox
                  </Button>
                </div>
              </div>
            </Panel>
          </Reveal>
        </div>
      </section>
    </>
  );
}
