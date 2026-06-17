import type { Region, Status, Tech } from "@/config/mockData";

/**
 * Local UI state for the sandbox. Kept in one place so the table, filter bar
 * and detail panel agree on shapes without prop drilling stringly-typed values.
 */
export interface FilterState {
  query: string;
  regions: Region[];
  techs: Tech[];
  /** Empty string means "no bound set". */
  mwMin: string;
  mwMax: string;
  /** "" = All statuses. */
  status: Status | "";
}

export const EMPTY_FILTERS: FilterState = {
  query: "",
  regions: [],
  techs: [],
  mwMin: "",
  mwMax: "",
  status: "",
};

/** Columns that support click-to-sort. */
export type SortKey = "mw" | "ttpScore" | "riskScore";
export type SortDir = "asc" | "desc";

export interface SortState {
  key: SortKey;
  dir: SortDir;
}
