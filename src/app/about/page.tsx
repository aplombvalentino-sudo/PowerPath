import { PageHeader } from "@/components/layout/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Panel } from "@/components/ui/Panel";
import { TiltCard } from "@/components/ui/TiltCard";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Chip } from "@/components/ui/Chip";
import { Stat } from "@/components/ui/Stat";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { companyValues, team } from "@/config/siteConfig";

export const metadata = { title: "Company" };

/* -------------------------------------------------------------------------- */
/* Section 1 — supporting points behind the lead paragraph                     */
/* -------------------------------------------------------------------------- */
interface ContextPoint {
  index: string;
  title: string;
  body: string;
}

const contextPoints: ContextPoint[] = [
  {
    index: "01",
    title: "Demand arrived faster than the grid could study it",
    body: "AI training clusters and hyperscale data centers are requesting hundreds of megawatts at a single point of interconnection, on timelines measured in months. The system that evaluates those requests still moves in multi-year cluster studies — and the gap between the two is widening.",
  },
  {
    index: "02",
    title: "Queues are congested and the filed dates do not hold",
    body: "Active queues hold far more capacity than the grid can realistically absorb, withdrawal rates run high, and network upgrade costs shift mid-study. A nominal commercial-operation date describes an application, not an outcome — and planning on it is how a two-year slip becomes a surprise.",
  },
  {
    index: "03",
    title: "Siting deserves the same discipline as underwriting",
    body: "Where to put a multi-hundred-million-dollar load is now a power decision before it is a real estate one. That decision deserves an independent, probabilistic, explainable read of time-to-power — the kind of rigor capital markets already demand everywhere else.",
  },
];

/* The three company values, mapped to an instrument glyph. */
const valueIcons: IconName[] = ["shield", "score", "layers"];

/* Initials for the stylized monogram avatars (no images). */
function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

/* Forward-looking pillars rendered inside the vision panel. */
interface VisionPillar {
  icon: IconName;
  label: string;
  body: string;
}

const visionPillars: VisionPillar[] = [
  {
    icon: "forecast",
    label: "Sharper forecasts",
    body: "Energization models that learn from every newly realized connection across the markets we cover.",
  },
  {
    icon: "layers",
    label: "Deeper coverage",
    body: "More ISOs, more utility queues, and the substation-level constraint detail that decides real timelines.",
  },
  {
    icon: "decision",
    label: "Earlier decisions",
    body: "Power readiness brought into siting and capital allocation before the expensive commitments are made.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Company"
        title="We built Powerpath because timelines decide outcomes."
        intro="In a market where power has become the binding constraint, when the grid can deliver matters more than almost anything else on a development plan. Powerpath exists to turn time-to-power from a hopeful assumption into an underwritten, defensible read."
        aside={
          <Panel ticks className="w-full max-w-sm p-6">
            <Eyebrow>What we do</Eyebrow>
            <p className="mt-4 text-sm leading-relaxed text-ink-dim">
              A dedicated intelligence layer for interconnection and time-to-power — built so
              developers, investors and operators can see where grid power is realistically
              available, and when.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-5 border-t border-line pt-6">
              <Stat value="9" label="ISO / RTO markets" />
              <Stat value="2,600+" label="queue positions" />
            </div>
          </Panel>
        }
      />

      {/* ----------------------------------------------------------------- */}
      {/* Section 1 — Why Powerpath exists                                   */}
      {/* ----------------------------------------------------------------- */}
      <section className="pp-section" aria-labelledby="exists-heading">
        <div className="pp-container">
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div className="flex flex-col gap-6">
              <SectionHeading
                eyebrow="Why we exist"
                title={<span id="exists-heading">The grid became the bottleneck.</span>}
                description="For a generation, the scarce inputs were land and capital. Today the binding constraint is when the grid can actually deliver power — and that answer is getting longer, not shorter."
                maxWidthClass="max-w-xl"
              />

              <Reveal className="flex flex-col gap-4 text-[15px] leading-relaxed text-ink-dim">
                <p>
                  A wave of AI and data-center load is landing on the power system all at once,
                  alongside electrification and a backlog of renewable and storage projects. The
                  result is structural congestion: interconnection queues holding far more
                  capacity than the grid can realistically absorb, cluster studies that take years
                  to clear, and high withdrawal rates that leave the remaining projects to absorb
                  shifting upgrade costs.
                </p>
                <p>
                  In that environment, the conventional planning inputs quietly break. A filed
                  commercial-operation date reflects when a developer hoped to be online — not how
                  comparable projects have actually moved through the same queue. The information
                  that would correct it is scattered across inconsistent spreadsheets, PDFs and
                  utility portals, in different schemas and units for every market.
                </p>
                <p>
                  We built Powerpath because that decision now deserves its own intelligence layer
                  — one that brings underwriting discipline to siting. Not an optimistic point
                  estimate, but a probabilistic, explainable read of time-to-power that a
                  development team, an investment committee or a lender can actually stand behind.
                </p>
              </Reveal>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Chip tone="cyan">Congested queues</Chip>
                <Chip tone="amber">Multi-year studies</Chip>
                <Chip tone="magenta">High withdrawal</Chip>
              </div>
            </div>

            <Reveal delay={0.08}>
              <Panel raised className="p-6 sm:p-8">
                <Eyebrow>The case for a dedicated layer</Eyebrow>
                <ol className="mt-6 flex flex-col">
                  {contextPoints.map((point, i) => (
                    <li
                      key={point.index}
                      className={`grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 py-6 ${
                        i !== 0 ? "border-t border-line" : "pt-0"
                      }`}
                    >
                      <span className="font-mono text-sm font-semibold tabular-nums text-cyan">
                        {point.index}
                      </span>
                      <h3 className="text-base font-semibold tracking-tight text-ink">
                        {point.title}
                      </h3>
                      <span aria-hidden />
                      <p className="text-sm leading-relaxed text-ink-dim">{point.body}</p>
                    </li>
                  ))}
                </ol>
              </Panel>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------- */}
      {/* Section 2 — Values                                                 */}
      {/* ----------------------------------------------------------------- */}
      <section className="pp-section" aria-labelledby="values-heading">
        <div className="pp-container">
          <SectionHeading
            eyebrow="What we stand on"
            title={<span id="values-heading">The principles the work runs on.</span>}
            description="These are not slogans — they are the constraints we hold the product to. Every score, window and memo is built to honor them."
            maxWidthClass="max-w-2xl"
          />

          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {companyValues.map((value, i) => (
              <StaggerItem key={value.title} className="h-full">
                <TiltCard className="h-full p-6 sm:p-7">
                  <div className="flex h-full flex-col gap-5">
                    <span
                      aria-hidden
                      className="flex h-12 w-12 items-center justify-center rounded-xl border border-line-strong bg-cyan-soft text-cyan shadow-glow-cyan-sm"
                    >
                      <Icon name={valueIcons[i] ?? "spark"} size={22} />
                    </span>
                    <div className="flex flex-col gap-2">
                      <h3 className="text-lg font-semibold tracking-tight text-ink">
                        {value.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-ink-dim">{value.body}</p>
                    </div>
                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ----------------------------------------------------------------- */}
      {/* Section 3 — Team                                                   */}
      {/* ----------------------------------------------------------------- */}
      <section className="pp-section" aria-labelledby="team-heading">
        <div className="pp-container">
          <SectionHeading
            eyebrow="Who we are"
            title={<span id="team-heading">Grid operators, market engineers, product people.</span>}
            description="A team that has sat on both sides of the interconnection process — developing load, planning transmission, and building the data systems that energy markets run on."
            maxWidthClass="max-w-2xl"
          />

          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <StaggerItem key={member.name} className="h-full">
                <Panel className="flex h-full flex-col gap-5 p-6">
                  <div className="flex items-center gap-4">
                    <span
                      aria-hidden
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-cyan-soft font-mono text-lg font-semibold tracking-tight text-cyan shadow-glow-cyan-sm"
                    >
                      {initials(member.name)}
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <h3 className="text-base font-semibold tracking-tight text-ink">
                        {member.name}
                      </h3>
                      <p className="font-mono text-2xs uppercase tracking-wider text-cyan">
                        {member.role}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-ink-dim">{member.bio}</p>
                </Panel>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ----------------------------------------------------------------- */}
      {/* Section 4 — Vision                                                 */}
      {/* ----------------------------------------------------------------- */}
      <section className="pp-section" aria-labelledby="vision-heading">
        <div className="pp-container">
          <Reveal>
            <Panel
              raised
              ticks
              className="relative overflow-hidden p-8 shadow-glow-cyan sm:p-12"
            >
              <div
                aria-hidden
                className="pp-gridlines pp-mask-fade-b pointer-events-none absolute inset-0 opacity-[0.35]"
              />
              <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
                <div className="flex flex-col gap-6">
                  <Eyebrow>Where we are going</Eyebrow>
                  <h2
                    id="vision-heading"
                    className="text-balance text-3xl font-semibold tracking-tightest text-ink sm:text-[2.6rem]"
                  >
                    Toward energy-intelligent infrastructure.
                  </h2>
                  <div className="flex flex-col gap-4 text-[15px] leading-relaxed text-ink-dim">
                    <p>
                      The next decade of infrastructure will be built on the grid&apos;s terms.
                      Compute, manufacturing and electrified demand will keep racing toward the
                      same scarce resource — deliverable power — and the projects that win will be
                      the ones that planned around it from the first decision, not the last.
                    </p>
                    <p>
                      Our goal is to make time-to-power a first-class, quantitative input across
                      that entire lifecycle: from the earliest screen of a candidate site to the
                      memo a committee signs. Powerpath is the layer that makes it legible — and
                      we are only at the beginning of what an energy-intelligent siting workflow
                      can be.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Button href="/contact" icon="arrow" size="lg">
                      Talk to the team
                    </Button>
                    <Button href="/demo" variant="ghost" size="lg">
                      Explore the demo
                    </Button>
                  </div>
                </div>

                <Stagger className="flex flex-col gap-4">
                  {visionPillars.map((pillar) => (
                    <StaggerItem key={pillar.label}>
                      <div className="flex gap-4 rounded-xl border border-line-strong bg-bg-raised/40 p-4">
                        <span
                          aria-hidden
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line-strong bg-cyan-soft text-cyan"
                        >
                          <Icon name={pillar.icon} size={18} />
                        </span>
                        <div className="flex flex-col gap-1">
                          <h3 className="text-sm font-semibold tracking-tight text-ink">
                            {pillar.label}
                          </h3>
                          <p className="text-sm leading-relaxed text-ink-dim">{pillar.body}</p>
                        </div>
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </Panel>
          </Reveal>
        </div>
      </section>
    </>
  );
}
