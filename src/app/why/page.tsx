import { PageHeader } from "@/components/layout/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Panel } from "@/components/ui/Panel";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Chip } from "@/components/ui/Chip";
import { Stat } from "@/components/ui/Stat";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { companyValues } from "@/config/siteConfig";
import { CongestionChart } from "@/components/widgets/why/CongestionChart";
import { RiskMap } from "@/components/widgets/why/RiskMap";

export const metadata = { title: "Why Powerpath" };

/* -------------------------------------------------------------------------- */
/* Section 2 content — why a dedicated power-readiness layer must exist        */
/* -------------------------------------------------------------------------- */
interface CaseStep {
  index: string;
  title: string;
  body: string;
}

const caseSteps: CaseStep[] = [
  {
    index: "01",
    title: "Queue data is unusable as published",
    body: "Every ISO, RTO and utility releases interconnection data on its own schema, cadence and units — spreadsheets, PDFs and portals that disagree with each other. There is no shared, queryable view of where capacity is actually contending for the grid.",
  },
  {
    index: "02",
    title: "Nominal dates are not timelines",
    body: "A filed commercial-operation date describes an application, not an outcome. With multi-year cluster studies and high withdrawal rates, the spread between nominal COD and realized energization is where projects quietly fail.",
  },
  {
    index: "03",
    title: "Risk hides in the upgrades",
    body: "Network upgrade exposure, restudy risk and deliverability constraints rarely surface until a project is deep into study. By then the capital is committed and the schedule is no longer yours to set.",
  },
  {
    index: "04",
    title: "The decision needs a defensible layer",
    body: "Siting, capital allocation and load growth now turn on time-to-power. That decision deserves an independent, probabilistic, explainable read — not a hopeful number in a management deck.",
  },
];

/* The three company values, mapped to a glyph for the value strip. */
const valueIcons: IconName[] = ["score", "shield", "layers"];

/* -------------------------------------------------------------------------- */
/* Section 3 content — how Powerpath turns the read into better decisions      */
/* -------------------------------------------------------------------------- */
interface StrategyPoint {
  icon: IconName;
  title: string;
  body: string;
}

const strategyPoints: StrategyPoint[] = [
  {
    icon: "site",
    title: "Screen out the bad picks early",
    body: "Rank candidate sites on realistic energization before real estate, fiber or incentives lock the decision. A site that looks perfect on a map can be years from power once the queue and upgrades are priced in.",
  },
  {
    icon: "clock",
    title: "Commit to a timeline you can hold",
    body: "Underwrite against P70 / P90 energization windows instead of a nominal date. When the model is uncertain, the confidence band says so — so the schedule you publish survives contact with the queue.",
  },
  {
    icon: "strategy",
    title: "Frame the alternatives, not just the wait",
    body: "Grid-only is rarely the only path. Powerpath quantifies grid+storage, phased and off-grid bridge strategies on time, cost and risk, so the load date drives the strategy rather than the other way around.",
  },
];

export default function WhyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Why Powerpath"
        title="Power, not land, is the new constraint."
        intro="Interconnection queues are congested, study cycles run for years, and a filed commercial-operation date rarely survives contact with reality. Time-to-power has become a C-level concern — it now gates capital allocation, siting and load growth, especially as AI and data-center demand land on the grid all at once."
        aside={
          <Panel ticks className="w-full max-w-sm p-6">
            <Eyebrow>The shift</Eyebrow>
            <p className="mt-4 text-sm leading-relaxed text-ink-dim">
              For a generation, the scarce input was land and capital. Today the binding
              constraint is when the grid can actually deliver power — and that answer is
              getting longer, not shorter.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-5 border-t border-line pt-6">
              <Stat value="9" label="ISO / RTO markets" />
              <Stat value="P70" label="energization windows" />
            </div>
          </Panel>
        }
      />

      {/* ----------------------------------------------------------------- */}
      {/* Section 1 — Macro context + congestion chart                       */}
      {/* ----------------------------------------------------------------- */}
      <section className="pp-section" aria-labelledby="macro-heading">
        <div className="pp-container">
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div className="flex flex-col gap-6">
              <SectionHeading
                eyebrow="The macro picture"
                title={<span id="macro-heading">The queue is the bottleneck.</span>}
                description="Demand for grid power is arriving faster than the system can study and connect it. The result is a structural backlog that distorts every planning assumption built on a filed date."
                maxWidthClass="max-w-xl"
              />

              <Reveal className="flex flex-col gap-4 text-[15px] leading-relaxed text-ink-dim">
                <p>
                  Active interconnection queues now hold far more capacity than the grid can
                  realistically absorb on the timelines projects assume. Requests stack into
                  cluster studies that take years to clear, and a large share of those positions
                  are withdrawn before they ever energize — leaving the projects that remain to
                  absorb shifting upgrade costs and repeated restudies.
                </p>
                <p>
                  Against that backdrop, a nominal commercial-operation date overstates reality.
                  It reflects when a developer hoped to be online, not how comparable projects
                  have actually moved through the same queue. Planning on the nominal date is how
                  a two-year slip becomes a surprise instead of a modeled outcome.
                </p>
                <p>
                  Time-to-power has consequently moved from an engineering footnote to a board-level
                  input. It gates where capital is allocated, which sites clear diligence, and how
                  fast load can grow — and with AI and data-center demand compounding at once, the
                  cost of getting that timeline wrong has never been higher.
                </p>
              </Reveal>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Chip tone="cyan">Congested queues</Chip>
                <Chip tone="amber">Multi-year studies</Chip>
                <Chip tone="magenta">High withdrawal</Chip>
              </div>
            </div>

            <Reveal delay={0.08}>
              <CongestionChart />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------- */}
      {/* Section 2 — Why Powerpath exists                                   */}
      {/* ----------------------------------------------------------------- */}
      <section className="pp-section" aria-labelledby="exists-heading">
        <div className="pp-container">
          <SectionHeading
            eyebrow="Why we built it"
            title={
              <span id="exists-heading">
                A dedicated layer for power readiness.
              </span>
            }
            description="If time-to-power is the decision, it deserves its own intelligence layer — rigorous, transparent, and built on a real understanding of how queues behave. That layer did not exist, so we built it."
            maxWidthClass="max-w-2xl"
          />

          <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            {/* The stepped case */}
            <Panel raised className="p-6 sm:p-8">
              <ol className="flex flex-col">
                {caseSteps.map((step, i) => (
                  <li
                    key={step.index}
                    className={`grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 py-6 ${
                      i !== 0 ? "border-t border-line" : "pt-0"
                    }`}
                  >
                    <span className="font-mono text-sm font-semibold tabular-nums text-cyan">
                      {step.index}
                    </span>
                    <h3 className="text-base font-semibold tracking-tight text-ink">
                      {step.title}
                    </h3>
                    <span aria-hidden />
                    <p className="text-sm leading-relaxed text-ink-dim">{step.body}</p>
                  </li>
                ))}
              </ol>
            </Panel>

            {/* The values that ground the layer */}
            <div className="flex flex-col gap-5">
              <p className="text-sm uppercase tracking-eyebrow text-ink-faint">
                The principles it runs on
              </p>
              <Stagger className="flex flex-col gap-4">
                {companyValues.map((value, i) => (
                  <StaggerItem key={value.title}>
                    <Panel className="flex gap-4 p-5">
                      <span
                        aria-hidden
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line-strong bg-cyan-soft text-cyan"
                      >
                        <Icon name={valueIcons[i] ?? "spark"} size={18} />
                      </span>
                      <div className="flex flex-col gap-1.5">
                        <h3 className="text-sm font-semibold tracking-tight text-ink">
                          {value.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-ink-dim">{value.body}</p>
                      </div>
                    </Panel>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------- */}
      {/* Section 3 — Risk & strategy + risk map                             */}
      {/* ----------------------------------------------------------------- */}
      <section className="pp-section" aria-labelledby="risk-heading">
        <div className="pp-container">
          <SectionHeading
            eyebrow="Risk & strategy"
            title={
              <span id="risk-heading">
                Avoid the wrong site. Commit to a real date.
              </span>
            }
            description="Not every market carries the same risk, and not every site is worth the wait. Powerpath puts the tradeoffs on one surface so teams can deprioritize early and underwrite the rest with confidence."
            maxWidthClass="max-w-2xl"
          />

          <div className="mt-12 grid items-start gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <Reveal>
              <RiskMap />
            </Reveal>

            <div className="flex flex-col gap-6">
              <Stagger className="flex flex-col gap-4">
                {strategyPoints.map((point) => (
                  <StaggerItem key={point.title}>
                    <Panel className="flex gap-4 p-5 sm:p-6">
                      <span
                        aria-hidden
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line-strong bg-cyan-soft text-cyan"
                      >
                        <Icon name={point.icon} size={18} />
                      </span>
                      <div className="flex flex-col gap-1.5">
                        <h3 className="text-base font-semibold tracking-tight text-ink">
                          {point.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-ink-dim">{point.body}</p>
                      </div>
                    </Panel>
                  </StaggerItem>
                ))}
              </Stagger>

              <Reveal delay={0.1}>
                <Panel ticks raised className="flex flex-col gap-5 p-6 sm:p-7">
                  <Eyebrow>From read to decision</Eyebrow>
                  <p className="text-[15px] leading-relaxed text-ink-dim">
                    The map is the start, not the answer. Powerpath turns the same data into
                    site shortlists, probabilistic windows and strategy scenarios you can stand
                    behind in front of an investment committee.
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button href="/demo" icon="arrow">
                      Open the demo sandbox
                    </Button>
                    <Button href="/contact" variant="ghost">
                      Request a demo
                    </Button>
                  </div>
                </Panel>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
