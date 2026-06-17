/**
 * Mock interconnection dataset for the Demo sandbox, Product page table,
 * forecasts, constraints map and strategy engine.
 *
 * This is plausible, internally-consistent FAKE data. It is intentionally
 * shaped like a real normalized feed so a backend can later replace the arrays
 * below without touching any component. Nothing here calls a network.
 */

export type Region =
  | "PJM"
  | "ERCOT"
  | "MISO"
  | "CAISO"
  | "SPP"
  | "NYISO"
  | "ISO-NE"
  | "WECC";

export type Tech = "Solar" | "Wind" | "Storage" | "Gas" | "Hybrid" | "Load";

export type Status =
  | "Feasibility"
  | "System Impact Study"
  | "Facilities Study"
  | "IA Executed"
  | "Under Construction"
  | "Energized";

export const REGIONS: Region[] = [
  "PJM",
  "ERCOT",
  "MISO",
  "CAISO",
  "SPP",
  "NYISO",
  "ISO-NE",
  "WECC",
];

export const TECHS: Tech[] = ["Solar", "Wind", "Storage", "Gas", "Hybrid", "Load"];

export const STATUSES: Status[] = [
  "Feasibility",
  "System Impact Study",
  "Facilities Study",
  "IA Executed",
  "Under Construction",
  "Energized",
];

export interface Project {
  id: string;
  name: string;
  region: Region;
  tech: Tech;
  /** Capacity in megawatts. */
  mw: number;
  status: Status;
  /** Nominal commercial operation date as filed (year). */
  nominalCod: number;
  /** Queue position (lower = earlier in cluster). */
  queuePosition: number;
  /** Probability-adjusted time-to-power score, 0–100 (higher = sooner/likelier). */
  ttpScore: number;
  /** Interconnection risk score, 0–100 (higher = riskier). */
  riskScore: number;
  /** Probabilistic energization windows (calendar year, fractional). */
  windowP50: number;
  windowP70: number;
  windowP90: number;
  /** Plain-language risk factors surfaced in the detail panel. */
  riskFactors: string[];
  /** Normalized map coordinates (0–100) for the constraints map abstraction. */
  mapX: number;
  mapY: number;
}

/**
 * 18 fictional projects spanning markets, technologies and queue maturity.
 * Scores are hand-tuned to be internally consistent (later study phase + low
 * queue position + low upgrade exposure => higher ttpScore, lower riskScore).
 */
export const projects: Project[] = [
  {
    id: "PJM-4821",
    name: "Blue Ridge Compute Campus",
    region: "PJM",
    tech: "Load",
    mw: 900,
    status: "System Impact Study",
    nominalCod: 2027,
    queuePosition: 184,
    ttpScore: 58,
    riskScore: 64,
    windowP50: 2028.4,
    windowP70: 2029.1,
    windowP90: 2030.6,
    riskFactors: [
      "Large network upgrade exposure at the 500 kV interface",
      "Cluster study restudy risk from upstream withdrawals",
      "COD predates likely facilities study completion",
    ],
    mapX: 64,
    mapY: 38,
  },
  {
    id: "ERCOT-2290",
    name: "Llano Mesa Storage",
    region: "ERCOT",
    tech: "Storage",
    mw: 420,
    status: "IA Executed",
    nominalCod: 2026,
    queuePosition: 41,
    ttpScore: 86,
    riskScore: 22,
    windowP50: 2026.3,
    windowP70: 2026.7,
    windowP90: 2027.2,
    riskFactors: [
      "Limited upgrade scope — interconnection agreement executed",
      "Supply-chain lead time on transformers",
    ],
    mapX: 34,
    mapY: 66,
  },
  {
    id: "MISO-7714",
    name: "Northwind Plains",
    region: "MISO",
    tech: "Wind",
    mw: 310,
    status: "Facilities Study",
    nominalCod: 2027,
    queuePosition: 96,
    ttpScore: 64,
    riskScore: 48,
    windowP50: 2027.6,
    windowP70: 2028.2,
    windowP90: 2029.0,
    riskFactors: [
      "Shared network upgrade cost allocation under review",
      "Seasonal construction window compresses schedule",
    ],
    mapX: 48,
    mapY: 30,
  },
  {
    id: "CAISO-1180",
    name: "Mojave Solar + Storage",
    region: "CAISO",
    tech: "Hybrid",
    mw: 540,
    status: "System Impact Study",
    nominalCod: 2028,
    queuePosition: 132,
    ttpScore: 52,
    riskScore: 60,
    windowP50: 2028.9,
    windowP70: 2029.7,
    windowP90: 2031.1,
    riskFactors: [
      "Cluster-wide deliverability constraints",
      "Affected-system study with neighboring balancing authority",
      "Permitting overlap on federal land",
    ],
    mapX: 12,
    mapY: 54,
  },
  {
    id: "PJM-5102",
    name: "Keystone Data Hub",
    region: "PJM",
    tech: "Load",
    mw: 1200,
    status: "Feasibility",
    nominalCod: 2029,
    queuePosition: 287,
    ttpScore: 38,
    riskScore: 78,
    windowP50: 2030.5,
    windowP70: 2031.6,
    windowP90: 2033.4,
    riskFactors: [
      "Early study phase with wide outcome distribution",
      "Significant transmission reinforcement likely",
      "High queue position in a congested cluster",
      "Load ramp assumes phased energization not yet modeled",
    ],
    mapX: 70,
    mapY: 42,
  },
  {
    id: "ERCOT-2455",
    name: "Permian Load Center",
    region: "ERCOT",
    tech: "Load",
    mw: 760,
    status: "Facilities Study",
    nominalCod: 2026,
    queuePosition: 58,
    ttpScore: 74,
    riskScore: 34,
    windowP50: 2026.8,
    windowP70: 2027.3,
    windowP90: 2028.1,
    riskFactors: [
      "Local congestion during peak export hours",
      "Substation expansion on critical path",
    ],
    mapX: 30,
    mapY: 70,
  },
  {
    id: "SPP-3320",
    name: "Cimarron Wind",
    region: "SPP",
    tech: "Wind",
    mw: 280,
    status: "IA Executed",
    nominalCod: 2026,
    queuePosition: 33,
    ttpScore: 82,
    riskScore: 26,
    windowP50: 2026.4,
    windowP70: 2026.9,
    windowP90: 2027.5,
    riskFactors: ["Tax-equity timing", "Limited remaining upgrade scope"],
    mapX: 44,
    mapY: 50,
  },
  {
    id: "NYISO-0907",
    name: "Hudson Edge Storage",
    region: "NYISO",
    tech: "Storage",
    mw: 200,
    status: "System Impact Study",
    nominalCod: 2027,
    queuePosition: 71,
    ttpScore: 60,
    riskScore: 50,
    windowP50: 2027.7,
    windowP70: 2028.3,
    windowP90: 2029.2,
    riskFactors: [
      "Dense urban interconnection with limited headroom",
      "Class Year study timing",
    ],
    mapX: 80,
    mapY: 26,
  },
  {
    id: "MISO-7990",
    name: "Great Lakes Solar",
    region: "MISO",
    tech: "Solar",
    mw: 360,
    status: "Feasibility",
    nominalCod: 2028,
    queuePosition: 210,
    ttpScore: 44,
    riskScore: 70,
    windowP50: 2029.3,
    windowP70: 2030.2,
    windowP90: 2031.8,
    riskFactors: [
      "Early phase with high withdrawal rate in cluster",
      "Network upgrade cost uncertainty",
      "Interregional coordination required",
    ],
    mapX: 52,
    mapY: 24,
  },
  {
    id: "ISO-NE-0412",
    name: "Bay State Bridge Gas",
    region: "ISO-NE",
    tech: "Gas",
    mw: 480,
    status: "Under Construction",
    nominalCod: 2025,
    queuePosition: 12,
    ttpScore: 92,
    riskScore: 14,
    windowP50: 2025.6,
    windowP70: 2025.8,
    windowP90: 2026.2,
    riskFactors: ["Commissioning schedule", "Fuel supply contracting"],
    mapX: 84,
    mapY: 32,
  },
  {
    id: "WECC-6601",
    name: "High Desert Compute",
    region: "WECC",
    tech: "Load",
    mw: 650,
    status: "System Impact Study",
    nominalCod: 2028,
    queuePosition: 158,
    ttpScore: 49,
    riskScore: 63,
    windowP50: 2028.8,
    windowP70: 2029.6,
    windowP90: 2031.0,
    riskFactors: [
      "Long radial line to nearest 345 kV substation",
      "Water and permitting dependencies",
      "Upgrade cost allocation in flux",
    ],
    mapX: 8,
    mapY: 46,
  },
  {
    id: "ERCOT-2610",
    name: "Gulf Coast Hybrid",
    region: "ERCOT",
    tech: "Hybrid",
    mw: 500,
    status: "Facilities Study",
    nominalCod: 2027,
    queuePosition: 84,
    ttpScore: 70,
    riskScore: 38,
    windowP50: 2027.4,
    windowP70: 2027.9,
    windowP90: 2028.7,
    riskFactors: [
      "Coastal congestion zone",
      "Storage augmentation schedule",
    ],
    mapX: 36,
    mapY: 78,
  },
  {
    id: "PJM-5440",
    name: "Allegheny Storage",
    region: "PJM",
    tech: "Storage",
    mw: 250,
    status: "IA Executed",
    nominalCod: 2026,
    queuePosition: 49,
    ttpScore: 80,
    riskScore: 28,
    windowP50: 2026.5,
    windowP70: 2027.0,
    windowP90: 2027.6,
    riskFactors: ["Transformer lead time", "Limited upgrade scope"],
    mapX: 66,
    mapY: 36,
  },
  {
    id: "CAISO-1265",
    name: "Central Valley Solar",
    region: "CAISO",
    tech: "Solar",
    mw: 390,
    status: "Facilities Study",
    nominalCod: 2027,
    queuePosition: 103,
    ttpScore: 62,
    riskScore: 46,
    windowP50: 2027.8,
    windowP70: 2028.4,
    windowP90: 2029.3,
    riskFactors: [
      "Deliverability allocation pending",
      "Curtailment exposure midday",
    ],
    mapX: 10,
    mapY: 58,
  },
  {
    id: "SPP-3505",
    name: "Red Earth Load",
    region: "SPP",
    tech: "Load",
    mw: 430,
    status: "System Impact Study",
    nominalCod: 2028,
    queuePosition: 121,
    ttpScore: 55,
    riskScore: 57,
    windowP50: 2028.6,
    windowP70: 2029.3,
    windowP90: 2030.5,
    riskFactors: [
      "Network upgrade scope still being defined",
      "Generation deliverability interplay",
    ],
    mapX: 42,
    mapY: 56,
  },
  {
    id: "MISO-8120",
    name: "Prairie Compute Park",
    region: "MISO",
    tech: "Load",
    mw: 820,
    status: "Feasibility",
    nominalCod: 2029,
    queuePosition: 244,
    ttpScore: 41,
    riskScore: 73,
    windowP50: 2030.0,
    windowP70: 2031.0,
    windowP90: 2032.7,
    riskFactors: [
      "Early feasibility with wide window",
      "Large load step on a constrained corridor",
      "Restudy exposure from cluster churn",
    ],
    mapX: 50,
    mapY: 34,
  },
  {
    id: "WECC-6740",
    name: "Sierra Pumped Storage",
    region: "WECC",
    tech: "Storage",
    mw: 600,
    status: "System Impact Study",
    nominalCod: 2030,
    queuePosition: 169,
    ttpScore: 46,
    riskScore: 66,
    windowP50: 2030.7,
    windowP70: 2031.5,
    windowP90: 2033.0,
    riskFactors: [
      "Long-lead civil works",
      "Affected-system study across BAs",
      "Permitting on mixed-use land",
    ],
    mapX: 6,
    mapY: 40,
  },
  {
    id: "NYISO-1044",
    name: "Empire Offshore Tie",
    region: "NYISO",
    tech: "Wind",
    mw: 700,
    status: "Feasibility",
    nominalCod: 2030,
    queuePosition: 198,
    ttpScore: 36,
    riskScore: 80,
    windowP50: 2031.4,
    windowP70: 2032.5,
    windowP90: 2034.2,
    riskFactors: [
      "Offshore export cable and onshore POI both gating",
      "Public Policy Transmission interplay",
      "Early study phase, high uncertainty",
    ],
    mapX: 82,
    mapY: 22,
  },
];

/* -------------------------------------------------------------------------- */
/* Strategic alternatives                                                     */
/* -------------------------------------------------------------------------- */
export type StrategyId =
  | "grid-only"
  | "grid-storage"
  | "phased"
  | "hybrid"
  | "off-grid-bridge";

export interface Strategy {
  id: StrategyId;
  name: string;
  summary: string;
  /** Qualitative scores 0–100 (time = speed to first MW; higher is faster). */
  time: number;
  cost: number; // higher = more expensive
  risk: number; // higher = riskier
  /** Time to first megawatt, plain language. */
  firstMw: string;
  notes: string[];
}

export const strategies: Strategy[] = [
  {
    id: "grid-only",
    name: "Grid-only",
    summary:
      "Wait for full grid interconnection at target capacity. Lowest cost per MW, but fully exposed to queue and upgrade timelines.",
    time: 32,
    cost: 30,
    risk: 74,
    firstMw: "On energization (no early power)",
    notes: [
      "No capital for bridge generation or storage",
      "Schedule is hostage to cluster studies and upgrades",
      "Best when queue position is strong and upgrades are light",
    ],
  },
  {
    id: "grid-storage",
    name: "Grid + storage",
    summary:
      "Pair the grid interconnection with on-site storage to firm capacity and absorb congestion. Modest premium, materially lower schedule risk.",
    time: 58,
    cost: 52,
    risk: 46,
    firstMw: "Partial at grid energization, firmed by storage",
    notes: [
      "Storage smooths congestion and curtailment exposure",
      "Improves deliverability profile in constrained zones",
      "Augmentation schedule becomes a secondary dependency",
    ],
  },
  {
    id: "phased",
    name: "Phased energization",
    summary:
      "Energize in tranches as upgrades complete, ramping load with available capacity. First power sooner; full capacity tracks the grid.",
    time: 66,
    cost: 44,
    risk: 42,
    firstMw: "First tranche 12–18 months sooner",
    notes: [
      "Aligns ramp with realistic upgrade completion",
      "Requires operations comfortable with staged capacity",
      "Strong fit for load that can grow into the site",
    ],
  },
  {
    id: "hybrid",
    name: "Hybrid",
    summary:
      "Combine phased grid energization with storage and limited on-site generation. Highest flexibility, higher complexity and cost.",
    time: 74,
    cost: 68,
    risk: 38,
    firstMw: "Early, blended across sources",
    notes: [
      "Maximizes optionality against queue slippage",
      "More moving parts to coordinate and permit",
      "Justified when the load date is non-negotiable",
    ],
  },
  {
    id: "off-grid-bridge",
    name: "Off-grid bridge",
    summary:
      "Stand up temporary on-site generation to power early load, then transition to the grid once energized. Fastest to first MW, highest interim cost.",
    time: 90,
    cost: 82,
    risk: 50,
    firstMw: "Months, independent of the queue",
    notes: [
      "Decouples initial ramp from interconnection timeline",
      "Higher fuel and emissions cost during the bridge",
      "Transition plan to grid power must be credible",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Queue congestion (Why Powerpath visualization)                             */
/* -------------------------------------------------------------------------- */
export interface CongestionDatum {
  region: Region;
  /** Active queue capacity in GW. */
  queueGw: number;
  /** Median historical wait to energization, years. */
  medianWaitYears: number;
  /** Share of projects historically withdrawn, 0–1. */
  withdrawalRate: number;
}

export const congestion: CongestionDatum[] = [
  { region: "PJM", queueGw: 286, medianWaitYears: 4.3, withdrawalRate: 0.72 },
  { region: "MISO", queueGw: 247, medianWaitYears: 3.9, withdrawalRate: 0.68 },
  { region: "CAISO", queueGw: 198, medianWaitYears: 3.6, withdrawalRate: 0.7 },
  { region: "ERCOT", queueGw: 164, medianWaitYears: 2.4, withdrawalRate: 0.55 },
  { region: "SPP", queueGw: 142, medianWaitYears: 3.2, withdrawalRate: 0.63 },
  { region: "WECC", queueGw: 121, medianWaitYears: 3.4, withdrawalRate: 0.61 },
  { region: "NYISO", queueGw: 88, medianWaitYears: 3.8, withdrawalRate: 0.66 },
  { region: "ISO-NE", queueGw: 64, medianWaitYears: 3.1, withdrawalRate: 0.6 },
];

/* -------------------------------------------------------------------------- */
/* Constraints map (Product page abstraction)                                 */
/* -------------------------------------------------------------------------- */
export interface MapNode {
  id: string;
  name: string;
  kind: "substation" | "site";
  x: number; // 0–100
  y: number; // 0–100
  /** Power readiness score, 0–100. */
  readiness: number;
  kv: number;
  note: string;
}

export interface MapLink {
  from: string;
  to: string;
  /** Loading 0–1 — used to color the transmission line. */
  load: number;
}

export const mapNodes: MapNode[] = [
  { id: "sub-a", name: "Harmon 500 kV", kind: "substation", x: 26, y: 30, readiness: 78, kv: 500, note: "High headroom, light upgrade scope." },
  { id: "sub-b", name: "Crestline 345 kV", kind: "substation", x: 58, y: 22, readiness: 54, kv: 345, note: "Moderate congestion in peak hours." },
  { id: "sub-c", name: "Delta 230 kV", kind: "substation", x: 72, y: 56, readiness: 41, kv: 230, note: "Constrained; upgrade allocation pending." },
  { id: "sub-d", name: "Marsh 345 kV", kind: "substation", x: 40, y: 64, readiness: 66, kv: 345, note: "Good headroom; radial exposure." },
  { id: "site-1", name: "Site Alpha", kind: "site", x: 34, y: 44, readiness: 71, kv: 0, note: "Near Harmon — strong readiness, short tie." },
  { id: "site-2", name: "Site Beta", kind: "site", x: 64, y: 40, readiness: 48, kv: 0, note: "Between Crestline and Delta — mixed." },
  { id: "site-3", name: "Site Gamma", kind: "site", x: 52, y: 74, readiness: 58, kv: 0, note: "Near Marsh — radial line is the risk." },
];

export const mapLinks: MapLink[] = [
  { from: "sub-a", to: "site-1", load: 0.32 },
  { from: "sub-a", to: "sub-b", load: 0.61 },
  { from: "sub-b", to: "site-2", load: 0.74 },
  { from: "sub-b", to: "sub-c", load: 0.83 },
  { from: "sub-c", to: "site-2", load: 0.69 },
  { from: "sub-d", to: "site-3", load: 0.47 },
  { from: "sub-d", to: "sub-a", load: 0.38 },
  { from: "sub-c", to: "site-3", load: 0.55 },
];

/* -------------------------------------------------------------------------- */
/* Site comparison (Product page interactive widget)                          */
/* -------------------------------------------------------------------------- */
export interface ComparableSite {
  id: string;
  name: string;
  region: Region;
  readiness: number; // 0–100
  congestion: number; // 0–100 (higher = worse)
  ttpYears: number;
  headroomMw: number;
}

export const comparableSites: ComparableSite[] = [
  { id: "alpha", name: "Site Alpha", region: "PJM", readiness: 82, congestion: 28, ttpYears: 2.4, headroomMw: 740 },
  { id: "beta", name: "Site Beta", region: "ERCOT", readiness: 74, congestion: 41, ttpYears: 1.9, headroomMw: 520 },
  { id: "gamma", name: "Site Gamma", region: "MISO", readiness: 61, congestion: 55, ttpYears: 3.3, headroomMw: 610 },
  { id: "delta", name: "Site Delta", region: "WECC", readiness: 49, congestion: 68, ttpYears: 4.1, headroomMw: 430 },
  { id: "epsilon", name: "Site Epsilon", region: "SPP", readiness: 68, congestion: 37, ttpYears: 2.7, headroomMw: 580 },
];

/* -------------------------------------------------------------------------- */
/* Helpers shared across widgets                                              */
/* -------------------------------------------------------------------------- */

/** Convert a fractional year (e.g. 2028.4) to a "Q2 2028" label. */
export function yearToQuarter(year: number): string {
  const y = Math.floor(year);
  const q = Math.min(4, Math.floor((year - y) * 4) + 1);
  return `Q${q} ${y}`;
}

/** Derive per-project strategy outcomes from the generic archetypes. */
export function strategiesForProject(p: Project): Strategy[] {
  // The riskier the base project, the more the bridge strategies help — we
  // nudge the archetype scores by the project's own risk so the engine feels
  // responsive rather than static.
  const k = (p.riskScore - 50) / 100; // -0.5 .. +0.5
  return strategies.map((s) => ({
    ...s,
    risk: Math.round(Math.min(95, Math.max(8, s.risk + k * 20))),
    time: Math.round(Math.min(98, Math.max(10, s.time - k * 10))),
  }));
}
