"use client";

import { useId, useMemo, useState } from "react";
import { projects, REGIONS, TECHS, STATUSES } from "@/config/mockData";
import type { Project, Region, Tech, Status } from "@/config/mockData";
import { Chip } from "@/components/ui/Chip";
import { ChipToggle, SelectField } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import { statusTone, ttpTone } from "@/lib/scales";
import { formatPower } from "@/lib/utils";
import { cn } from "@/lib/utils";

const ALL = "all";

/**
 * Compact, interactive preview of the normalized queue. Filters run entirely in
 * the browser over the static mock dataset — region (multi-select chips), tech
 * (multi-select chips), an MW range and status. The result count updates live
 * and the body scrolls to keep the section compact.
 */
export function QueueTablePreview() {
  const baseId = useId();
  const [regionsOn, setRegionsOn] = useState<Region[]>([]);
  const [techsOn, setTechsOn] = useState<Tech[]>([]);
  const [minMw, setMinMw] = useState<string>("");
  const [maxMw, setMaxMw] = useState<string>("");
  const [status, setStatus] = useState<string>(ALL);

  const toggleRegion = (r: Region) =>
    setRegionsOn((prev) =>
      prev.includes(r) ? prev.filter((x) => x !== r) : [...prev, r],
    );

  const toggleTech = (t: Tech) =>
    setTechsOn((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t],
    );

  const reset = () => {
    setRegionsOn([]);
    setTechsOn([]);
    setMinMw("");
    setMaxMw("");
    setStatus(ALL);
  };

  const filtered = useMemo<Project[]>(() => {
    const lo = minMw === "" ? -Infinity : Number(minMw);
    const hi = maxMw === "" ? Infinity : Number(maxMw);
    return projects.filter((p) => {
      if (regionsOn.length && !regionsOn.includes(p.region)) return false;
      if (techsOn.length && !techsOn.includes(p.tech)) return false;
      if (status !== ALL && p.status !== (status as Status)) return false;
      if (p.mw < lo || p.mw > hi) return false;
      return true;
    });
  }, [regionsOn, techsOn, minMw, maxMw, status]);

  const statusOptions = [
    { value: ALL, label: "All statuses" },
    ...STATUSES.map((s) => ({ value: s, label: s })),
  ];

  const hasFilters =
    regionsOn.length > 0 ||
    techsOn.length > 0 ||
    minMw !== "" ||
    maxMw !== "" ||
    status !== ALL;

  return (
    <div className="flex flex-col gap-5">
      {/* Filter bar */}
      <div className="flex flex-col gap-4">
        <fieldset className="flex flex-col gap-2">
          <legend className="pp-label mb-0 flex items-center gap-1.5">
            <Icon name="filter" size={13} className="text-ink-faint" />
            Region
          </legend>
          <div className="flex flex-wrap gap-1.5">
            {REGIONS.map((r) => (
              <ChipToggle
                key={r}
                active={regionsOn.includes(r)}
                onClick={() => toggleRegion(r)}
              >
                <span className="font-mono text-2xs uppercase tracking-wider">{r}</span>
              </ChipToggle>
            ))}
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-2">
          <legend className="pp-label mb-0">Technology</legend>
          <div className="flex flex-wrap gap-1.5">
            {TECHS.map((t) => (
              <ChipToggle
                key={t}
                active={techsOn.includes(t)}
                onClick={() => toggleTech(t)}
              >
                <span className="text-[13px]">{t}</span>
              </ChipToggle>
            ))}
          </div>
        </fieldset>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-[1fr_1fr_1.4fr]">
          <div className="flex flex-col">
            <label htmlFor={`${baseId}-min`} className="pp-label">
              Min MW
            </label>
            <input
              id={`${baseId}-min`}
              type="number"
              inputMode="numeric"
              min={0}
              placeholder="0"
              value={minMw}
              onChange={(e) => setMinMw(e.target.value)}
              className="pp-input tnum"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor={`${baseId}-max`} className="pp-label">
              Max MW
            </label>
            <input
              id={`${baseId}-max`}
              type="number"
              inputMode="numeric"
              min={0}
              placeholder="1200"
              value={maxMw}
              onChange={(e) => setMaxMw(e.target.value)}
              className="pp-input tnum"
            />
          </div>
          <SelectField
            id={`${baseId}-status`}
            label="Status"
            value={status}
            onChange={setStatus}
            options={statusOptions}
          />
        </div>
      </div>

      {/* Result count + reset */}
      <div className="flex items-center justify-between gap-3 border-t border-line pt-3">
        <span className="font-mono text-2xs uppercase tracking-wider text-ink-dim">
          <span className="text-cyan tnum">{filtered.length}</span> of{" "}
          <span className="tnum">{projects.length}</span> projects
        </span>
        <button
          type="button"
          onClick={reset}
          disabled={!hasFilters}
          className={cn(
            "rounded-md px-2.5 py-1 font-mono text-2xs uppercase tracking-wider transition-colors",
            hasFilters
              ? "text-ink-dim hover:text-cyan"
              : "cursor-not-allowed text-ink-faint/50",
          )}
        >
          Reset filters
        </button>
      </div>

      {/* Table */}
      <div
        className="max-h-[20rem] overflow-auto rounded-xl border border-line"
        role="region"
        aria-label="Filtered interconnection queue"
      >
        <table className="w-full border-collapse text-left text-sm">
          <thead className="sticky top-0 z-10 bg-bg-raised/95 backdrop-blur">
            <tr className="border-b border-line-strong">
              <th scope="col" className="px-3 py-2.5 font-mono text-2xs font-medium uppercase tracking-wider text-ink-faint">
                Project
              </th>
              <th scope="col" className="px-3 py-2.5 font-mono text-2xs font-medium uppercase tracking-wider text-ink-faint">
                Region
              </th>
              <th scope="col" className="hidden px-3 py-2.5 font-mono text-2xs font-medium uppercase tracking-wider text-ink-faint sm:table-cell">
                Tech
              </th>
              <th scope="col" className="px-3 py-2.5 text-right font-mono text-2xs font-medium uppercase tracking-wider text-ink-faint">
                MW
              </th>
              <th scope="col" className="hidden px-3 py-2.5 font-mono text-2xs font-medium uppercase tracking-wider text-ink-faint md:table-cell">
                Status
              </th>
              <th scope="col" className="px-3 py-2.5 text-right font-mono text-2xs font-medium uppercase tracking-wider text-ink-faint">
                TTP
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr
                key={p.id}
                className="border-b border-line/70 transition-colors last:border-0 hover:bg-white/[0.025]"
              >
                <td className="px-3 py-2.5">
                  <span className="block text-[13px] font-medium leading-tight text-ink">
                    {p.name}
                  </span>
                  <span className="font-mono text-2xs text-ink-faint">{p.id}</span>
                </td>
                <td className="px-3 py-2.5">
                  <span className="font-mono text-2xs uppercase tracking-wider text-ink-dim">
                    {p.region}
                  </span>
                </td>
                <td className="hidden px-3 py-2.5 text-[13px] text-ink-dim sm:table-cell">
                  {p.tech}
                </td>
                <td className="px-3 py-2.5 text-right font-mono text-[13px] text-ink tnum">
                  {formatPower(p.mw)}
                </td>
                <td className="hidden px-3 py-2.5 md:table-cell">
                  <Chip tone={statusTone[p.status]}>{p.status}</Chip>
                </td>
                <td className="px-3 py-2.5 text-right">
                  <Chip tone={ttpTone(p.ttpScore)} className="tnum">
                    {p.ttpScore}
                  </Chip>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-3 py-10 text-center text-sm text-ink-faint">
                  No queue positions match these filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
