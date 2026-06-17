import { Reveal } from "@/components/ui/Reveal";
import { Panel } from "@/components/ui/Panel";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

/** Closing call-to-action band in a glowing panel. */
export function HomeCta() {
  return (
    <section aria-labelledby="home-cta-title" className="pp-section pt-0">
      <div className="pp-container">
        <Reveal>
          <Panel
            ticks
            className="relative overflow-hidden px-6 py-14 text-center shadow-glow-cyan sm:px-12 sm:py-20"
          >
            {/* ambient glow + grid wash */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 pp-gridlines opacity-20"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-0 h-64 w-[36rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/20 blur-[90px]"
            />

            <div className="relative flex flex-col items-center gap-6">
              <Eyebrow>Get started</Eyebrow>
              <h2
                id="home-cta-title"
                className="max-w-2xl text-balance text-3xl font-semibold tracking-tightest text-ink sm:text-[2.6rem]"
              >
                See your markets in <span className="pp-gradient-text">Powerpath</span>
              </h2>
              <p className="max-w-xl text-balance text-[15px] leading-relaxed text-ink-dim sm:text-base">
                Bring your candidate sites and pipeline. We&apos;ll show you realistic
                time-to-power, the interconnection risk behind it, and the strategies
                that protect your schedule.
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                <Button href="/contact" size="lg" icon="arrow">
                  Request demo
                </Button>
                <Button href="/demo" variant="ghost" size="lg">
                  Explore the demo sandbox
                </Button>
              </div>
            </div>
          </Panel>
        </Reveal>
      </div>
    </section>
  );
}
