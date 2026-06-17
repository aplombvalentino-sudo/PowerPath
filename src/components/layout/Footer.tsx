import Link from "next/link";
import { brand, footerColumns } from "@/config/siteConfig";
import { Icon } from "@/components/ui/Icon";

export function Footer() {
  const year = 2026; // static; avoids hydration drift from new Date()

  return (
    <footer className="relative mt-10 border-t border-line-strong">
      <div className="pp-container py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <span className="grid h-7 w-7 place-items-center rounded-md border border-cyan/40 bg-cyan-soft">
                <Icon name="bolt" size={15} className="text-cyan" />
              </span>
              <span className="text-[17px] font-semibold tracking-tight text-ink">
                {brand.wordmark}
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-dim">
              {brand.tagline} Built for teams underwriting power-dependent
              infrastructure with discipline.
            </p>
            <a
              href={`mailto:${brand.email}`}
              className="inline-flex w-fit items-center gap-2 font-mono text-sm text-cyan transition-colors hover:text-ink"
            >
              {brand.email}
              <Icon name="arrow" size={14} />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerColumns.map((col) => (
              <div key={col.title} className="flex flex-col gap-3">
                <h3 className="text-2xs font-mono uppercase tracking-eyebrow text-ink-faint">
                  {col.title}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-ink-dim transition-colors hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-ink-faint sm:flex-row sm:items-center">
          <p>© {year} {brand.name}. All rights reserved. Illustrative data only.</p>
          <p className="font-mono">
            <span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse-node rounded-full bg-cyan align-middle" />
            Markets monitored continuously
          </p>
        </div>
      </div>
    </footer>
  );
}
