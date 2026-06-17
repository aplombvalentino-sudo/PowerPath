"use client";

import { Chip } from "@/components/ui/Chip";
import { Icon } from "@/components/ui/Icon";
import { cn, formatPower } from "@/lib/utils";
import { yearToQuarter } from "@/config/mockData";
import type { Project } from "@/config/mockData";
import { statusTone, ttpTone, riskTone, toneColor } from "@/lib/scales";
import type { SortKey, SortState } from "./types";

interface ProjectTableProps {
  rows: Project[];
  sort: SortState;
  activeId: string | null;
  onSort: (key: SortKey) => void;
  onSelect: (project: Project) => void;
  onResetFilters: () => void;
}

interface ColumnDef {
  key: SortKey;
  label: string;
}

const sortableColumns: ColumnDef[] = [
  { key: "mw", label: "MW" },
  { key: "ttpScore", label: "Time-to-power" },
  { key: "riskScore", label: "Risk" },
];

/** A tiny inline score pill: a tone dot + the figure. */
function ScorePill({ score, tone }: { score: number; tone: ReturnType<typeof ttpTone> }) {
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-sm tnum text-ink">
      <span
        aria-hidden
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: toneColor(tone) }}
      />
      {score}
    </span>
  );
}

function SortIndicator({ active, dir }: { active: boolean; dir: SortState["dir"] }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block transition-all duration-200 ease-precise",
        active ? "text-cyan opacity-100" : "text-ink-faint opacity-40",
        active && dir === "asc" && "rotate-180",
      )}
    >
      <Icon name="arrowDown" size={12} />
    </span>
  );
}

export function ProjectTable({
  rows,
  sort,
  activeId,
  onSort,
  onSelect,
  onResetFilters,
}: ProjectTableProps) {
  if (rows.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 px-6 py-20 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line-strong text-ink-faint">
          <Icon name="search" size={20} />
        </span>
        <h3 className="text-lg font-semibold tracking-tight text-ink">No projects match these filters</h3>
        <p className="max-w-sm text-sm leading-relaxed text-ink-dim">
          Widen the MW range, clear a region, or reset to see the full illustrative portfolio of
          18 positions across nine markets.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="rounded-full border border-line-strong px-4 py-1.5 text-sm text-ink-dim transition-colors duration-200 ease-precise hover:border-cyan/40 hover:text-ink"
        >
          Reset filters
        </button>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      {/* role=grid table built from buttons so rows stay keyboard-operable */}
      <table className="w-full min-w-[760px] border-collapse text-left">
        <thead>
          <tr className="border-b border-line-strong">
            <th scope="col" className="px-4 py-3 font-mono text-2xs uppercase tracking-wider text-ink-faint">
              Project
            </th>
            <th scope="col" className="px-4 py-3 font-mono text-2xs uppercase tracking-wider text-ink-faint">
              Region
            </th>
            <th scope="col" className="px-4 py-3 font-mono text-2xs uppercase tracking-wider text-ink-faint">
              Tech
            </th>
            {sortableColumns.map((col) => {
              const active = sort.key === col.key;
              return (
                <th
                  key={col.key}
                  scope="col"
                  aria-sort={active ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}
                  className="px-4 py-3"
                >
                  <button
                    type="button"
                    onClick={() => onSort(col.key)}
                    className={cn(
                      "inline-flex items-center gap-1.5 font-mono text-2xs uppercase tracking-wider transition-colors duration-200 ease-precise hover:text-ink",
                      active ? "text-ink" : "text-ink-faint",
                    )}
                  >
                    {col.label}
                    <SortIndicator active={active} dir={sort.dir} />
                  </button>
                </th>
              );
            })}
            <th scope="col" className="px-4 py-3 font-mono text-2xs uppercase tracking-wider text-ink-faint">
              Est. window (P70)
            </th>
            <th scope="col" className="px-4 py-3 font-mono text-2xs uppercase tracking-wider text-ink-faint">
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => {
            const isActive = p.id === activeId;
            return (
              <tr
                key={p.id}
                className={cn(
                  "group border-b border-line transition-colors duration-200 ease-precise",
                  isActive ? "bg-cyan-soft" : "hover:bg-white/[0.03]",
                )}
              >
                <td className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() => onSelect(p)}
                    aria-pressed={isActive}
                    className="flex flex-col items-start text-left focus-visible:outline-none"
                  >
                    <span className="text-sm font-medium text-ink transition-colors group-hover:text-cyan">
                      {p.name}
                    </span>
                    <span className="font-mono text-2xs tracking-wider text-ink-faint">{p.id}</span>
                  </button>
                </td>
                <td className="px-4 py-3">
                  <span className="font-mono text-xs text-ink-dim">{p.region}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-ink-dim">{p.tech}</span>
                </td>
                <td className="px-4 py-3 font-mono text-sm tnum text-ink">{formatPower(p.mw)}</td>
                <td className="px-4 py-3">
                  <ScorePill score={p.ttpScore} tone={ttpTone(p.ttpScore)} />
                </td>
                <td className="px-4 py-3">
                  <Chip tone={riskTone(p.riskScore)}>{p.riskScore}</Chip>
                </td>
                <td className="px-4 py-3 font-mono text-xs tnum text-ink-dim">
                  {yearToQuarter(p.windowP70)}
                </td>
                <td className="px-4 py-3">
                  <Chip tone={statusTone[p.status]}>{p.status}</Chip>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
