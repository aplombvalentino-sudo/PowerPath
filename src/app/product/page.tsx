import { type ReactNode } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Chip } from "@/components/ui/Chip";
import { features, type Feature } from "@/config/siteConfig";
import { cn } from "@/lib/utils";
import { QueueTablePreview } from "@/components/widgets/product/QueueTablePreview";
import { TtpChart } from "@/components/widgets/product/TtpChart";
import { ConstraintsMap } from "@/components/widgets/product/ConstraintsMap";
import { ScenarioEngine } from "@/components/widgets/product/ScenarioEngine";
import { MemoEditor } from "@/components/widgets/product/MemoEditor";

export const metadata = { title: "Product" };

/** Map each feature id to its widget and the monospace "coordinate" header. */
const widgetFor: Record<string, { caption: string; node: ReactNode }> = {
  queue: { caption: "queue.normalized // 18 positions", node: <QueueTablePreview /> },
  forecast: { caption: "ttp.windows // P50–P90", node: <TtpChart /> },
  site: { caption: "network.constraints // abstract", node: <ConstraintsMap /> },
  strategy: { caption: "strategy.engine // 5 archetypes", node: <ScenarioEngine /> },
  workspace: { caption: "workspace.memo // draft v0.3", node: <MemoEditor /> },
};

const ORDER = ["queue", "forecast", "site", "strategy", "workspace"];
const orderedFeatures: Feature[] = ORDER.map(
  (id) => features.find((f) => f.id === id) as Feature,
);

function FeatureSection({ feature, index }: { feature: Feature; index: number }) {
  const widget = widgetFor[feature.id];
  const widgetFirst = index % 2 === 1; // alternate sides for asymmetry

  const narrative = (
    <Reveal className="flex flex-col gap-5">
      <Eyebrow>{feature.name}</Eyebrow>
      <h2
        id={`${feature.id}-title`}
        className="text-balance text-2xl font-semibold tracking-tightest text-ink sm:text-3xl"
      >
        {feature.tagline}
      </h2>
      <p className="text-[15px] leading-relaxed text-ink-dim">{feature.long}</p>
      <ul className="mt-1 flex flex-col gap-3">
        {feature.points.map((point) => (
          <li key={point} className="flex items-start gap-3 text-[15px] text-ink">
            <span
              aria-hidden
              className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border border-cyan/40 bg-cyan-soft text-cyan"
            >
              <Icon name="check" size={13} />
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  );

  const visual = (
    <Reveal delay={0.1}>
      <Panel raised ticks className="overflow-hidden p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3 border-b border-line pb-3">
          <span className="inline-flex items-center gap-2 font-mono text-2xs uppercase tracking-wider text-ink-faint">
            <Icon name={feature.icon} size={14} className="text-cyan" />
            {widget.caption}
          </span>
          <span className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
            {`0${index + 1}`}
          </span>
        </div>
        {widget.node}
      </Panel>
    </Reveal>
  );

  return (
    <section
      id={feature.id}
      aria-labelledby={`${feature.id}-title`}
      className="pp-section scroll-mt-24 border-t border-line py-16 first:border-t-0 sm:py-20"
    >
      <div className="pp-container">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className={cn(widgetFirst && "lg:order-2")}>{narrative}</div>
          <div className={cn(widgetFirst && "lg:order-1")}>{visual}</div>
        </div>
      </div>
    </section>
  );
}

export default function ProductPage() {
  return (
    <>
      <PageHeader
        eyebrow="Product"
        title="The intelligence layer between the grid and your capital."
        intro="Powerpath turns fragmented interconnection data into underwritable time-to-power: normalized queues, probabilistic energization windows, side-by-side site constraints, strategic alternatives, and the memos your investment committee signs off on."
        actions={
          <>
            <Button href="/contact">Request demo</Button>
            <Button variant="ghost" href="/demo">
              Open demo sandbox
            </Button>
          </>
        }
      />

      {orderedFeatures.map((feature, index) => (
        <FeatureSection key={feature.id} feature={feature} index={index} />
      ))}

      {/* Programmatic access (Enterprise) */}
      <section
        id="api"
        aria-labelledby="api-title"
        className="pp-section scroll-mt-24 border-t border-line py-16 sm:py-24"
      >
        <div className="pp-container">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
            <Reveal className="flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <Eyebrow>Programmatic access</Eyebrow>
                <Chip tone="cyan">Enterprise</Chip>
              </div>
              <h2
                id="api-title"
                className="text-balance text-2xl font-semibold tracking-tightest text-ink sm:text-3xl"
              >
                Pipe normalized queues and time-to-power into your own models.
              </h2>
              <p className="text-[15px] leading-relaxed text-ink-dim">
                Enterprise plans expose the same normalized model behind a versioned REST
                API and scheduled data feeds. Query positions by market, capacity and
                status; pull probabilistic windows and risk scores; and stream incremental
                updates into your diligence stack, data warehouse or underwriting models —
                with SSO, scoped tokens and a full audit trail.
              </p>
              <ul className="flex flex-col gap-3">
                {[
                  "Versioned REST endpoints with stable, documented schemas",
                  "Scheduled bulk feeds (CSV / Parquet) for the data warehouse",
                  "Webhook notifications on status and window changes",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[15px] text-ink"
                  >
                    <span
                      aria-hidden
                      className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border border-cyan/40 bg-cyan-soft text-cyan"
                    >
                      <Icon name="check" size={13} />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-1">
                <Button href="/contact" icon="arrow">
                  Talk to sales about API access
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <Panel
                ticks
                className="overflow-hidden font-mono text-[13px] leading-relaxed"
              >
                {/* Terminal chrome */}
                <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
                  <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-magenta/70" />
                  <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-amber/70" />
                  <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-cyan/70" />
                  <span className="ml-2 text-2xs uppercase tracking-wider text-ink-faint">
                    api.powerpath.io / v1
                  </span>
                </div>

                <pre className="overflow-x-auto px-4 py-4 text-ink-dim">
                  <code className="block whitespace-pre">
                    <span className="text-ink-faint">$</span>{" "}
                    <span className="text-cyan">GET</span>{" "}
                    <span className="text-ink">
                      /v1/projects?region=PJM&min_mw=500
                    </span>
                    {"\n"}
                    <span className="text-ink-faint">  Authorization:</span> Bearer ••••••
                    {"\n\n"}
                    <span className="text-ink-faint">200 OK · application/json</span>
                    {"\n"}
                    {"{\n"}
                    {'  "count": '}
                    <span className="text-amber">3</span>
                    {",\n"}
                    {'  "results": [\n'}
                    {"    {\n"}
                    {'      "id": '}
                    <span className="text-cyan">&quot;PJM-4821&quot;</span>
                    {",\n"}
                    {'      "region": '}
                    <span className="text-cyan">&quot;PJM&quot;</span>
                    {",\n"}
                    {'      "mw": '}
                    <span className="text-amber">900</span>
                    {",\n"}
                    {'      "ttp_score": '}
                    <span className="text-amber">58</span>
                    {",\n"}
                    {'      "window_p70": '}
                    <span className="text-cyan">&quot;2029-Q1&quot;</span>
                    {"\n    },\n"}
                    {"    {\n"}
                    {'      "id": '}
                    <span className="text-cyan">&quot;PJM-5102&quot;</span>
                    {",\n"}
                    {'      "region": '}
                    <span className="text-cyan">&quot;PJM&quot;</span>
                    {",\n"}
                    {'      "mw": '}
                    <span className="text-amber">1200</span>
                    {",\n"}
                    {'      "ttp_score": '}
                    <span className="text-amber">38</span>
                    {",\n"}
                    {'      "window_p70": '}
                    <span className="text-cyan">&quot;2031-Q3&quot;</span>
                    {"\n    }\n"}
                    {"  ]\n"}
                    {"}"}
                  </code>
                </pre>
              </Panel>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
