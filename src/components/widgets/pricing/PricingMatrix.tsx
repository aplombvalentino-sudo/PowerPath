"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Chip } from "@/components/ui/Chip";
import { cn } from "@/lib/utils";
import { pricingTiers, pricingMatrix } from "@/config/siteConfig";

/**
 * Comparison matrix for the three pricing tiers.
 *
 * Desktop / tablet: a single table with the three tiers as columns and a
 * clearly-styled header. The highlighted tier column reads with a subtle cyan
 * wash. On mobile the table would be unreadable, so a tier-focus toggle lets a
 * visitor pin one tier and the table collapses to a single-value column —
 * keeping every row legible without horizontal hunting.
 */

/** Index of the highlighted tier (falls back to the last column). */
const highlightIndex = Math.max(
  pricingTiers.findIndex((t) => t.highlighted),
  0,
);

type CellProps = { value: string; emphasized: boolean };

function MatrixCell({ value, emphasized }: CellProps) {
  if (value === "—") {
    return (
      <span aria-label="Not included" className="font-mono text-ink-faint">
        —
      </span>
    );
  }
  if (value === "Included") {
    return (
      <span className="inline-flex items-center justify-center" aria-label="Included">
        <span
          className={cn(
            "inline-flex h-6 w-6 items-center justify-center rounded-full",
            emphasized
              ? "bg-cyan-soft text-cyan shadow-glow-cyan-sm"
              : "text-cyan",
          )}
        >
          <Icon name="check" size={15} />
        </span>
      </span>
    );
  }
  return <span className="font-mono text-sm text-ink tnum">{value}</span>;
}

export function PricingMatrix() {
  // Mobile-only: which tier is pinned in the single-column view.
  const [focusTier, setFocusTier] = useState<number>(highlightIndex);

  return (
    <div>
      {/* Mobile tier-focus toggle (hidden from md+ where the full table shows) */}
      <div className="mb-5 md:hidden">
        <p id="matrix-focus-label" className="pp-label">
          Compare a single plan
        </p>
        <div
          role="tablist"
          aria-labelledby="matrix-focus-label"
          className="grid grid-cols-3 gap-2"
        >
          {pricingTiers.map((tier, i) => {
            const active = focusTier === i;
            return (
              <button
                key={tier.id}
                type="button"
                role="tab"
                id={`matrix-tab-${tier.id}`}
                aria-selected={active}
                aria-controls="matrix-mobile-panel"
                onClick={() => setFocusTier(i)}
                className={cn(
                  "rounded-lg border px-2 py-2 text-center text-sm font-medium transition-all duration-200 ease-precise",
                  active
                    ? "border-cyan/60 bg-cyan-soft text-ink shadow-glow-cyan-sm"
                    : "border-line-strong text-ink-dim hover:border-cyan/30 hover:text-ink",
                )}
              >
                {tier.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Full table — md and up */}
      <div className="hidden overflow-hidden rounded-xl2 border border-line-strong md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <caption className="sr-only">
              Feature comparison across the Analyst, Team and Enterprise plans
            </caption>
            <thead>
              <tr className="bg-bg-raised">
                <th
                  scope="col"
                  className="sticky left-0 z-10 bg-bg-raised px-5 py-4 align-bottom"
                >
                  <span className="font-mono text-2xs uppercase tracking-eyebrow text-ink-faint">
                    Capability
                  </span>
                </th>
                {pricingTiers.map((tier, i) => {
                  const emphasized = i === highlightIndex;
                  return (
                    <th
                      key={tier.id}
                      scope="col"
                      className={cn(
                        "px-5 py-4 align-bottom",
                        emphasized && "bg-cyan-soft",
                      )}
                    >
                      <div className="flex flex-col gap-1.5">
                        <span className="text-base font-semibold tracking-tight text-ink">
                          {tier.name}
                        </span>
                        <span className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
                          {tier.cadence}
                        </span>
                        {emphasized && (
                          <Chip tone="cyan" className="mt-1 w-fit">
                            Most popular
                          </Chip>
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {pricingMatrix.map((row, rowIdx) => (
                <tr
                  key={row.label}
                  className={cn(
                    "border-t border-line",
                    rowIdx % 2 === 1 && "bg-white/[0.015]",
                  )}
                >
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-bg px-5 py-3.5 text-sm font-medium text-ink-dim"
                  >
                    {row.label}
                  </th>
                  {row.values.map((value, colIdx) => {
                    const emphasized = colIdx === highlightIndex;
                    return (
                      <td
                        key={pricingTiers[colIdx].id}
                        className={cn(
                          "px-5 py-3.5 text-sm",
                          emphasized && "bg-cyan/[0.06]",
                        )}
                      >
                        <MatrixCell value={value} emphasized={emphasized} />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Single-tier stacked view — mobile only */}
      <div
        id="matrix-mobile-panel"
        role="tabpanel"
        aria-labelledby={`matrix-tab-${pricingTiers[focusTier].id}`}
        className="overflow-hidden rounded-xl2 border border-line-strong md:hidden"
      >
        <div className="flex items-center justify-between gap-3 bg-bg-raised px-4 py-3.5">
          <span className="text-base font-semibold tracking-tight text-ink">
            {pricingTiers[focusTier].name}
          </span>
          <span className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
            {pricingTiers[focusTier].cadence}
          </span>
        </div>
        <dl>
          {pricingMatrix.map((row, rowIdx) => (
            <div
              key={row.label}
              className={cn(
                "flex items-center justify-between gap-4 border-t border-line px-4 py-3",
                rowIdx % 2 === 1 && "bg-white/[0.015]",
              )}
            >
              <dt className="text-sm text-ink-dim">{row.label}</dt>
              <dd className="shrink-0 text-right">
                <MatrixCell value={row.values[focusTier]} emphasized />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
