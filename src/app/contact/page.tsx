import { PageHeader } from "@/components/layout/PageHeader";
import { Panel } from "@/components/ui/Panel";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Stat } from "@/components/ui/Stat";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/widgets/contact/ContactForm";
import { brand } from "@/config/siteConfig";

export const metadata = { title: "Contact" };

/** What a prospect can expect when they request a demo. */
const expectations: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "site",
    title: "A working session on your markets",
    body: "We map your candidate sites and pipeline onto Powerpath and walk the time-to-power read live — not a canned deck.",
  },
  {
    icon: "forecast",
    title: "Probabilistic, not promotional",
    body: "You'll see P50 / P70 / P90 energization windows and the drivers behind them, so the numbers stand up in committee.",
  },
  {
    icon: "strategy",
    title: "Strategy framed to your timeline",
    body: "Grid-only, grid+storage, phased, hybrid or off-grid bridge — scored against your load date before you commit capital.",
  },
];

/** Headline coverage figures echoed from the platform. */
const coverage: { value: string; label: string }[] = [
  { value: "9", label: "ISO / RTO markets" },
  { value: "2,600+", label: "queue positions" },
  { value: "P70", label: "default planning window" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Request demo"
        title="See your markets in Powerpath."
        intro="Tell us where you're trying to get power and on what timeline. We'll set up a working session on your live markets and show you the realistic time-to-power picture — windows, risk drivers and the strategies that de-risk the schedule."
      />

      <section className="pp-section pt-12 sm:pt-16" aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="sr-only">
          Request a demo
        </h2>
        <div className="pp-container">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
            {/* ---------------------------------------------------------- */}
            {/* Left — supporting info                                     */}
            {/* ---------------------------------------------------------- */}
            <Reveal className="flex flex-col gap-8 lg:sticky lg:top-28 lg:self-start">
              <div className="flex flex-col gap-5">
                <Eyebrow>What to expect</Eyebrow>
                <ul className="flex flex-col gap-5">
                  {expectations.map((item) => (
                    <li key={item.title} className="flex items-start gap-4">
                      <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-soft text-cyan ring-1 ring-inset ring-cyan/20">
                        <Icon name={item.icon} size={19} />
                      </span>
                      <div className="flex flex-col gap-1">
                        <h3 className="text-base font-semibold tracking-tight text-ink">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-ink-dim">{item.body}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <Panel className="flex flex-col gap-5 p-6">
                <div className="flex items-center gap-2.5">
                  <span className="text-cyan">
                    <Icon name="clock" size={18} />
                  </span>
                  <p className="text-sm text-ink">
                    Typical response within{" "}
                    <span className="font-medium text-ink">one business day</span>.
                  </p>
                </div>
                <div className="h-px w-full bg-line" aria-hidden />
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-2xs uppercase tracking-eyebrow text-ink-faint">
                    Prefer email?
                  </span>
                  <a
                    href={`mailto:${brand.email}`}
                    className="inline-flex w-fit items-center gap-2 font-mono text-sm text-cyan transition-colors hover:text-ink"
                  >
                    {brand.email}
                    <Icon name="arrow" size={15} />
                  </a>
                </div>
              </Panel>

              <Panel raised ticks className="p-6">
                <span className="font-mono text-2xs uppercase tracking-eyebrow text-ink-faint">
                  Coverage at a glance
                </span>
                <div className="mt-5 grid grid-cols-3 gap-4">
                  {coverage.map((c) => (
                    <Stat key={c.label} value={c.value} label={c.label} />
                  ))}
                </div>
              </Panel>
            </Reveal>

            {/* ---------------------------------------------------------- */}
            {/* Right — the form                                           */}
            {/* ---------------------------------------------------------- */}
            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
