import { type ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Optional CTA / actions row. */
  actions?: ReactNode;
  /** Optional aside rendered to the right on large screens (e.g. a stat panel). */
  aside?: ReactNode;
  className?: string;
}

/**
 * The consistent hero header for inner pages: a tall, control-room style
 * banner with a coordinate rule on the left margin. Keeps every route's
 * opening visually aligned with the home hero.
 */
export function PageHeader({ eyebrow, title, intro, actions, aside, className }: PageHeaderProps) {
  return (
    <header className={cn("relative pt-28 sm:pt-36", className)}>
      <div className="pp-container">
        <div className="grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
          <Reveal className="flex flex-col gap-6">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="max-w-3xl text-balance text-4xl font-semibold leading-[1.04] tracking-tightest text-ink sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            {intro && (
              <p className="max-w-2xl text-balance text-base leading-relaxed text-ink-dim sm:text-lg">
                {intro}
              </p>
            )}
            {actions && <div className="flex flex-wrap items-center gap-3 pt-1">{actions}</div>}
          </Reveal>
          {aside && (
            <Reveal delay={0.1} className="lg:justify-self-end">
              {aside}
            </Reveal>
          )}
        </div>
      </div>
    </header>
  );
}
