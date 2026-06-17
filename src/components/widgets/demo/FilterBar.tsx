"use client";

import { Panel } from "@/components/ui/Panel";
import { Icon } from "@/components/ui/Icon";
import { TextField, SelectField, ChipToggle } from "@/components/ui/Field";
import { REGIONS, TECHS, STATUSES } from "@/config/mockData";
import type { Region, Status, Tech } from "@/config/mockData";
import type { FilterState } from "./types";

interface FilterBarProps {
  filters: FilterState;
  /** Result counts surfaced as "N of M". */
  shown: number;
  total: number;
  onPatch: (patch: Partial<FilterState>) => void;
  onReset: () => void;
}

const statusOptions = [
  { value: "", label: "All statuses" },
  ...STATUSES.map((s) => ({ value: s, label: s })),
];

/**
 * The live filter rail. Every control writes straight back into the parent's
 * typed FilterState via onPatch; filtering itself happens upstream in a useMemo
 * so the UI here stays purely declarative.
 */
export function FilterBar({ filters, shown, total, onPatch, onReset }: FilterBarProps) {
  const toggleRegion = (region: Region) => {
    const next = filters.regions.includes(region)
      ? filters.regions.filter((r) => r !== region)
      : [...filters.regions, region];
    onPatch({ regions: next });
  };

  const toggleTech = (tech: Tech) => {
    const next = filters.techs.includes(tech)
      ? filters.techs.filter((t) => t !== tech)
      : [...filters.techs, tech];
    onPatch({ techs: next });
  };

  const isFiltered =
    filters.query !== "" ||
    filters.regions.length > 0 ||
    filters.techs.length > 0 ||
    filters.mwMin !== "" ||
    filters.mwMax !== "" ||
    filters.status !== "";

  return (
    <Panel className="p-5 sm:p-6" aria-label="Portfolio filters">
      <div className="flex flex-col gap-6">
        {/* Header row: title + counts + reset */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="pp-eyebrow">
            <Icon name="filter" size={13} className="text-cyan" />
            Filters
          </span>
          <div className="flex items-center gap-3">
            <span className="font-mono text-2xs uppercase tracking-wider text-ink-faint tnum">
              <span className="text-ink">{shown}</span> of {total} projects
            </span>
            <button
              type="button"
              onClick={onReset}
              disabled={!isFiltered}
              className="rounded-md border border-line-strong px-2.5 py-1 font-mono text-2xs uppercase tracking-wider text-ink-dim transition-colors duration-200 ease-precise hover:border-cyan/40 hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Search + MW range + status */}
        <div className="grid gap-4 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.2fr)]">
          <TextField
            id="filter-query"
            label="Search project"
            value={filters.query}
            onChange={(v) => onPatch({ query: v })}
            placeholder="Name or ID…"
          />
          <TextField
            id="filter-mw-min"
            label="MW min"
            type="number"
            value={filters.mwMin}
            onChange={(v) => onPatch({ mwMin: v })}
            placeholder="0"
          />
          <TextField
            id="filter-mw-max"
            label="MW max"
            type="number"
            value={filters.mwMax}
            onChange={(v) => onPatch({ mwMax: v })}
            placeholder="1500"
          />
          <SelectField
            id="filter-status"
            label="Status"
            value={filters.status}
            onChange={(v) => onPatch({ status: v as Status | "" })}
            options={statusOptions}
          />
        </div>

        {/* Region toggles */}
        <fieldset className="flex flex-col gap-2.5">
          <legend className="pp-label mb-0">Region</legend>
          <div className="flex flex-wrap gap-2">
            {REGIONS.map((region) => (
              <ChipToggle
                key={region}
                active={filters.regions.includes(region)}
                onClick={() => toggleRegion(region)}
              >
                {region}
              </ChipToggle>
            ))}
          </div>
        </fieldset>

        {/* Tech toggles */}
        <fieldset className="flex flex-col gap-2.5">
          <legend className="pp-label mb-0">Technology</legend>
          <div className="flex flex-wrap gap-2">
            {TECHS.map((tech) => (
              <ChipToggle
                key={tech}
                active={filters.techs.includes(tech)}
                onClick={() => toggleTech(tech)}
              >
                {tech}
              </ChipToggle>
            ))}
          </div>
        </fieldset>
      </div>
    </Panel>
  );
}
