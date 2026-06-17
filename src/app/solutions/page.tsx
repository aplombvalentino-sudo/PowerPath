import { type Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Panel } from "@/components/ui/Panel";
import { Button } from "@/components/ui/Button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Chip } from "@/components/ui/Chip";
import { Icon } from "@/components/ui/Icon";
import { personas } from "@/config/siteConfig";
import { congestion } from "@/config/mockData";
import { PersonaTabs } from "@/components/widgets/solutions/PersonaTabs";
import { PersonaTimeline } from "@/components/widgets/solutions/PersonaTimeline";

export const metadata: Metadata = { title: "Solutions" };

/** Shared decision question every persona is really asking. */
const sharedQuestions = [
  {
    icon: "site" as const,
    title: "Where can we realistically get power?",
    body: "Rank candidate locations on power readiness — substation headroom, congestion and constraints — not just land and fiber.",
  },
  {
    icon: "clock" as const,
    title: "On what timeline will it energize?",
    body: "Replace nominal COD with probabilistic P50 / P70 / P90 windows you can plan and underwrite against.",
  },
  {
    icon: "strategy" as const,
    title: "Which strategy de-risks the date?",
    body: "Weigh grid-only against grid+storage, phased and bridge options on time-to-first-MW, cost and risk.",
  },
];

export default function SolutionsPage() {
  const topMarket = [...congestion].sort((a, b) => b.queueGw - a.queueGw)[0];

  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title="Built around how power-dependent teams actually decide."
        intro="Data center developers, renewables and storage teams, infrastructure investors and large industrial loads all face one binding constraint: the grid. Powerpath gives each of them the same evidence base — realistic time-to-power, interconnection risk and the strategies that move the date."
        actions={
          <>
            <Button href="/contact" icon="arrow">
              Request demo
            </Button>
            <Button href="/demo" variant="ghost">
              Explore a sample site screen
            </Button>
          </>
        }
        aside={
          <Panel ticks className="w-full max-w-sm p-6">
            <span className="font-mono text-2xs uppercase tracking-eyebrow text-cyan">
              The constraint, by the numbers
            </span>
            <dl className="mt-4 flex flex-col divide-y divide-line">
              <div className="flex items-baseline justify-between py-2.5">
                <dt className="text-xs text-ink-dim">Largest active queue</dt>
                <dd className="font-mono text-sm text-ink tnum">
                  {topMarket.region} · {topMarket.queueGw} GW
                </dd>
              </div>
              <div className="flex items-baseline justify-between py-2.5">
                <dt className="text-xs text-ink-dim">Median wait to energize</dt>
                <dd className="font-mono text-sm text-ink tnum">
                  {topMarket.medianWaitYears} yrs
                </dd>
              </div>
              <div className="flex items-baseline justify-between py-2.5">
                <dt className="text-xs text-ink-dim">Historical withdrawal rate</dt>
                <dd className="font-mono text-sm text-ink tnum">
                  {Math.round(topMarket.withdrawalRate * 100)}%
                </dd>
              </div>
              <div className="flex items-baseline justify-between py-2.5">
                <dt className="text-xs text-ink-dim">Teams served</dt>
                <dd className="font-mono text-sm text-ink tnum">{personas.length} use cases</dd>
              </div>
            </dl>
          </Panel>
        }
      />

      {/* Shared decision frame */}
      <section className="pp-section" aria-labelledby="shared-questions">
        <div className="pp-container">
          <SectionHeading
            eyebrow="One question, four teams"
            title={<span id="shared-questions">Every power-dependent decision asks the same three things.</span>}
            description="The vocabulary differs — load date, pipeline triage, diligence read, ramp schedule — but the underlying questions are identical. Powerpath answers them with the same rigor for everyone."
            maxWidthClass="max-w-3xl"
          />
          <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
            {sharedQuestions.map((q) => (
              <StaggerItem key={q.title}>
                <Panel className="flex h-full flex-col gap-4 p-6">
                  <span
                    aria-hidden
                    className="grid h-11 w-11 place-items-center rounded-xl border border-cyan/40 bg-cyan-soft text-cyan"
                  >
                    <Icon name={q.icon} size={20} />
                  </span>
                  <h3 className="text-base font-semibold tracking-tight text-ink">{q.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-dim">{q.body}</p>
                </Panel>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Persona tabs */}
      <section className="pp-section pt-0" aria-labelledby="solutions-personas">
        <div className="pp-container">
          <SectionHeading
            eyebrow="By use case"
            title={
              <span id="solutions-personas">Select your team. See the problem, the fit, the impact.</span>
            }
            description="Each profile maps a real workflow to the metrics it moves. Switch between teams to see how the same intelligence is applied to different mandates."
            maxWidthClass="max-w-3xl"
          />
          <Reveal className="mt-12">
            <PersonaTabs />
          </Reveal>
        </div>
      </section>

      {/* Worked example timeline */}
      <section className="pp-section pt-0" aria-labelledby="solutions-timeline">
        <div className="pp-container">
          <SectionHeading
            eyebrow="A worked example"
            title={
              <span id="solutions-timeline">
                A data center developer&rsquo;s path to a credible plan.
              </span>
            }
            description="From a board-level load mandate to an investment-committee-ready memo — the five steps a development team walks through inside Powerpath, with the artifact each one produces."
            maxWidthClass="max-w-3xl"
          />
          <Reveal className="mt-12">
            <PersonaTimeline />
          </Reveal>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="pp-section pt-0">
        <div className="pp-container">
          <Reveal>
            <Panel raised ticks className="relative overflow-hidden p-8 sm:p-12">
              <div className="pp-gridlines pp-mask-fade-b pointer-events-none absolute inset-0 opacity-[0.35]" />
              <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex max-w-2xl flex-col gap-4">
                  <Chip tone="cyan">Bring power into the decision early</Chip>
                  <h2 className="text-balance text-2xl font-semibold tracking-tightest text-ink sm:text-3xl">
                    See where your sites stand on time-to-power.
                  </h2>
                  <p className="text-[15px] leading-relaxed text-ink-dim">
                    Walk through a live screen with your own shortlist, or start in the demo
                    sandbox. Either way you leave with a defensible read on which sites can deliver
                    power on your timeline.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Button href="/contact" icon="arrow">
                    Request demo
                  </Button>
                  <Button href="/product" variant="ghost">
                    See the product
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
