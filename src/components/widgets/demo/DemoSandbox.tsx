"use client";

import { useMemo, useState } from "react";
import { Panel } from "@/components/ui/Panel";
import { FilterBar } from "./FilterBar";
import { ProjectTable } from "./ProjectTable";
import { ProjectDetail } from "./ProjectDetail";
import { EMPTY_FILTERS } from "./types";
import type { FilterState, SortKey, SortState } from "./types";
// DATA BOUNDARY: the sandbox reads a static, illustrative array today. Swapping
// `projects` for a fetched/typed source (same `Project[]` shape) requires no
// changes below — all filtering, sorting and detail rendering work off the type.
import { projects } from "@/config/mockData";
import type { Project } from "@/config/mockData";

const DEFAULT_SORT: SortState = { key: "ttpScore", dir: "desc" };

export function DemoSandbox() {
  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS);
  const [sort, setSort] = useState<SortState>(DEFAULT_SORT);
  const [selected, setSelected] = useState<Project | null>(null);

  const patchFilters = (patch: Partial<FilterState>) =>
    setFilters((prev) => ({ ...prev, ...patch }));

  const resetFilters = () => setFilters(EMPTY_FILTERS);

  const toggleSort = (key: SortKey) =>
    setSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        : // Sensible default direction per column: scores high-first, MW high-first.
          { key, dir: "desc" },
    );

  // Live filtering — recomputed only when filters change.
  const filtered = useMemo<Project[]>(() => {
    const q = filters.query.trim().toLowerCase();
    const min = filters.mwMin === "" ? null : Number(filters.mwMin);
    const max = filters.mwMax === "" ? null : Number(filters.mwMax);

    return projects.filter((p) => {
      if (q && !p.name.toLowerCase().includes(q) && !p.id.toLowerCase().includes(q)) {
        return false;
      }
      if (filters.regions.length > 0 && !filters.regions.includes(p.region)) return false;
      if (filters.techs.length > 0 && !filters.techs.includes(p.tech)) return false;
      if (min !== null && !Number.isNaN(min) && p.mw < min) return false;
      if (max !== null && !Number.isNaN(max) && p.mw > max) return false;
      if (filters.status !== "" && p.status !== filters.status) return false;
      return true;
    });
  }, [filters]);

  // Sorting — separate memo so re-sorting doesn't re-run the filter pass.
  const rows = useMemo<Project[]>(() => {
    const sorted = [...filtered].sort((a, b) => a[sort.key] - b[sort.key]);
    if (sort.dir === "desc") sorted.reverse();
    return sorted;
  }, [filtered, sort]);

  return (
    <div className="flex flex-col gap-6">
      <FilterBar
        filters={filters}
        shown={rows.length}
        total={projects.length}
        onPatch={patchFilters}
        onReset={resetFilters}
      />

      <Panel className="overflow-hidden" aria-label="Project queue">
        <ProjectTable
          rows={rows}
          sort={sort}
          activeId={selected?.id ?? null}
          onSort={toggleSort}
          onSelect={setSelected}
          onResetFilters={resetFilters}
        />
      </Panel>

      <ProjectDetail project={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
