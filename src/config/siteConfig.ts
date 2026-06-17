/**
 * Powerpath — central content & IA configuration.
 *
 * Every page reads its copy, navigation, features, personas and pricing from
 * here so the marketing surface can be updated without touching components.
 * Keep prose credible and concrete: this reads like infra-tech, not SaaS hype.
 */

export interface NavLink {
  label: string;
  href: string;
}

export const brand = {
  name: "Powerpath",
  wordmark: "Powerpath",
  tagline: "Time-to-power intelligence for data centers and infrastructure.",
  email: "demo@powerpath.io",
} as const;

export const navLinks: NavLink[] = [
  { label: "Product", href: "/product" },
  { label: "Solutions", href: "/solutions" },
  { label: "Why Powerpath", href: "/why" },
  { label: "Demo", href: "/demo" },
  { label: "Pricing", href: "/pricing" },
  { label: "Company", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/* -------------------------------------------------------------------------- */
/* Hero                                                                       */
/* -------------------------------------------------------------------------- */
export const hero = {
  eyebrow: "Interconnection intelligence",
  headline: "Know where the grid can power you — and when.",
  sub: "Powerpath helps developers, investors, and operators see where grid power is realistically available, how long it will take to energize, and which strategies minimize time, cost, and interconnection risk.",
  primaryCta: { label: "Request demo", href: "/contact" },
  secondaryCta: { label: "Explore a sample site screen", href: "/demo" },
  stats: [
    { value: "2,600+", label: "queue positions normalized" },
    { value: "9", label: "ISO / RTO markets covered" },
    { value: "P70", label: "probabilistic energization windows" },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Features / capabilities                                                    */
/* -------------------------------------------------------------------------- */
export interface Feature {
  id: string;
  /** Short name used in cards and nav. */
  name: string;
  /** One-line value statement. */
  tagline: string;
  /** Card-length description. */
  short: string;
  /** Deep-dive paragraph for the Product page. */
  long: string;
  /** Three concrete capabilities for the deep-dive bullets. */
  points: string[];
  /** lucide-free inline icon key (rendered by the Icon component). */
  icon: IconKey;
}

export type IconKey =
  | "queue"
  | "forecast"
  | "site"
  | "strategy"
  | "workspace"
  | "data"
  | "score"
  | "compare"
  | "decision";

export const features: Feature[] = [
  {
    id: "queue",
    name: "Queue Intelligence",
    tagline: "Every interconnection queue, normalized and queryable.",
    short:
      "Aggregate, clean, deduplicate and geocode interconnection queue data across ISOs, RTOs and utilities into one structured, searchable model.",
    long: "Interconnection queues are published as inconsistent spreadsheets, PDFs and portals — different schemas, naming, units and refresh cadences in every market. Powerpath ingests them continuously, resolves duplicates and withdrawn projects, geocodes points of interconnection, and normalizes capacity, technology and status into a single schema you can actually query.",
    points: [
      "Continuous ingestion across ISO/RTO/TSO and utility queues",
      "Deduplication, withdrawal tracking and entity resolution",
      "Geocoded points of interconnection with substation linkage",
    ],
    icon: "queue",
  },
  {
    id: "forecast",
    name: "Time-to-Power Forecasting",
    tagline: "Probabilistic energization windows, not nominal dates.",
    short:
      "Translate historical queue behavior and regional context into realistic, probability-adjusted energization timelines.",
    long: "A nominal commercial-operation date tells you what a project filed — not when power actually arrives. Powerpath models how comparable projects have actually progressed through each queue, weighting cluster study cadence, withdrawal rates, upgrade exposure and regional throughput, to produce probabilistic time-to-power windows (P50 / P70 / P90) you can underwrite against.",
    points: [
      "P50 / P70 / P90 energization windows per project and site",
      "Driver attribution: study phase, upgrades, withdrawals, congestion",
      "Backtested against realized energization across markets",
    ],
    icon: "forecast",
  },
  {
    id: "site",
    name: "Site Selection & Constraints",
    tagline: "Compare sites on power readiness, not just real estate.",
    short:
      "Score and compare candidate sites by power availability, congestion and network constraints, with substation and transmission context.",
    long: "Land, fiber and water are necessary but not sufficient — power readiness decides the timeline. Powerpath layers substations, transmission, headroom estimates and congestion onto your candidate sites so site selection, real estate and power teams compare locations on the constraint that actually gates the project.",
    points: [
      "Side-by-side site scoring on readiness, congestion and headroom",
      "Substation, transmission and constraint overlays",
      "Shareable shortlists for real estate and power teams",
    ],
    icon: "site",
  },
  {
    id: "strategy",
    name: "Strategic Alternatives Engine",
    tagline: "Grid-only, grid+storage, phased, hybrid, off-grid bridge.",
    short:
      "Evaluate procurement strategies against each other on time, cost and risk — and see which path de-risks the schedule.",
    long: "Waiting on a single grid interconnection is rarely the only option. Powerpath frames the realistic alternatives — grid-only, grid plus storage, phased energization, hybrid, and off-grid bridge generation — and quantifies the tradeoff between time-to-first-megawatt, total cost, and execution risk so teams can choose deliberately.",
    points: [
      "Five strategy archetypes scored on time, cost and risk",
      "Time-to-first-MW vs. full-capacity tradeoff curves",
      "Sensitivity to queue delays and upgrade cost overruns",
    ],
    icon: "strategy",
  },
  {
    id: "workspace",
    name: "Investment Workspace",
    tagline: "Underwrite siting and time-to-power with discipline.",
    short:
      "Create, save and share siting and time-to-power memos for investment committees, boards and development teams.",
    long: "Decisions get made in memos, not dashboards. Powerpath turns the underlying analysis into structured siting and time-to-power memos — assumptions, risk factors, alternatives and a recommendation — that development, investment committee and board stakeholders can review, comment on and version together.",
    points: [
      "Structured memos: assumptions, risks, alternatives, recommendation",
      "Versioning and comments for IC and board review",
      "Export to PDF and share with controlled access",
    ],
    icon: "workspace",
  },
];

/* -------------------------------------------------------------------------- */
/* How it works                                                               */
/* -------------------------------------------------------------------------- */
export interface WorkStep {
  id: string;
  index: string;
  title: string;
  body: string;
  detail: string[];
  icon: IconKey;
}

export const workSteps: WorkStep[] = [
  {
    id: "ingest",
    index: "01",
    title: "Data ingestion & normalization",
    body: "Raw queue filings, generation interconnection agreements and utility data are ingested continuously and resolved into one consistent model.",
    detail: [
      "Multi-source ingestion across markets",
      "Schema, unit and status normalization",
      "Geocoding and duplicate resolution",
    ],
    icon: "data",
  },
  {
    id: "score",
    index: "02",
    title: "Intelligence & scoring",
    body: "Historical queue behavior and regional context drive probabilistic time-to-power windows and a risk score for each project and site.",
    detail: [
      "Probabilistic energization windows",
      "Risk scoring with driver attribution",
      "Continuously backtested models",
    ],
    icon: "score",
  },
  {
    id: "compare",
    index: "03",
    title: "Site comparison & scenarios",
    body: "Candidate sites are compared on power readiness, and procurement strategies are modeled against time, cost and risk.",
    detail: [
      "Readiness and congestion comparison",
      "Strategy scenarios and tradeoffs",
      "Shareable shortlists",
    ],
    icon: "compare",
  },
  {
    id: "decide",
    index: "04",
    title: "Decision & underwriting",
    body: "The analysis becomes a structured memo your committee can review, comment on and stand behind.",
    detail: [
      "Siting & time-to-power memos",
      "IC / board collaboration",
      "Auditable assumptions",
    ],
    icon: "decision",
  },
];

/* -------------------------------------------------------------------------- */
/* Personas / audiences                                                       */
/* -------------------------------------------------------------------------- */
export interface Persona {
  id: string;
  name: string;
  /** Card blurb on the homepage. */
  blurb: string;
  /** Problem statement for the Solutions page. */
  problem: string;
  /** How Powerpath fits their workflow. */
  fit: string;
  /** Impacted KPIs. */
  kpis: { label: string; value: string; note: string }[];
}

export const personas: Persona[] = [
  {
    id: "data-centers",
    name: "Data Centers",
    blurb:
      "Hyperscale and colocation developers racing to secure large loads on a credible timeline.",
    problem:
      "Power, not land, is now the binding constraint. A site can look perfect and still be years from energization once you account for cluster studies and network upgrades — and a wrong call strands tens of millions in development spend.",
    fit: "Powerpath ranks candidate sites by realistic time-to-power, flags interconnection risk before you commit capital, and frames bridge strategies (grid+storage, phased, off-grid) so you can hit a load date instead of hoping for one.",
    kpis: [
      { label: "Time-to-power", value: "−14 mo", note: "median planning swing avoided" },
      { label: "Stranded dev spend", value: "$24M", note: "avoided on a single deprioritized site" },
      { label: "Sites screened", value: "5×", note: "more candidates evaluated per analyst" },
    ],
  },
  {
    id: "renewables",
    name: "Renewables & Storage Developers",
    blurb:
      "Solar, wind and storage developers managing large, uncertain interconnection pipelines.",
    problem:
      "Pipelines are full of projects whose queue dates will never hold. Without a clear read on which positions are real, teams pour interconnection deposits and dev capital into projects that should have been triaged out.",
    fit: "Powerpath scores every position on probability-adjusted time-to-power and upgrade exposure, so you concentrate capital on the projects most likely to energize and let the rest go early — before the next deposit milestone.",
    kpis: [
      { label: "Pipeline quality", value: "+38%", note: "share of pipeline above P70 confidence" },
      { label: "Deposits at risk", value: "−$9M", note: "reallocated from low-probability positions" },
      { label: "Triage speed", value: "days", note: "not quarters, to re-rank a portfolio" },
    ],
  },
  {
    id: "investors",
    name: "Investors & Lenders",
    blurb:
      "Infrastructure funds, lenders and IPPs underwriting power-dependent assets.",
    problem:
      "Time-to-power assumptions are buried in management decks and rarely stress-tested. When energization slips two years, the model breaks — but the diligence rarely catches it up front.",
    fit: "Powerpath gives diligence teams an independent, probabilistic view of energization risk and the strategic alternatives, turning time-to-power from a hopeful assumption into an underwritten, auditable line item.",
    kpis: [
      { label: "Diligence cycle", value: "−40%", note: "time to an independent TTP read" },
      { label: "Downside cases", value: "P90", note: "modeled, not hand-waved" },
      { label: "IC confidence", value: "Higher", note: "decisions backed by evidence" },
    ],
  },
  {
    id: "industrial",
    name: "Large Industrial Loads",
    blurb:
      "Manufacturing, hydrogen, and electrification projects with step-change power demand.",
    problem:
      "New industrial loads increasingly behave like data centers: large, fast, and gated by interconnection. Siting decisions are made on incentives and logistics, then collide with a multi-year power timeline.",
    fit: "Powerpath brings power readiness into the siting conversation early, comparing locations on realistic energization and surfacing bridge strategies so the plant can ramp on schedule.",
    kpis: [
      { label: "Schedule risk", value: "Surfaced", note: "before site commitment" },
      { label: "Bridge options", value: "Quantified", note: "to hit ramp dates" },
      { label: "Power readiness", value: "Ranked", note: "across the location shortlist" },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Pricing                                                                    */
/* -------------------------------------------------------------------------- */
export interface PricingTier {
  id: string;
  name: string;
  price: string;
  cadence: string;
  positioning: string;
  highlighted?: boolean;
  cta: { label: string; href: string };
  bullets: string[];
}

export const pricingTiers: PricingTier[] = [
  {
    id: "analyst",
    name: "Analyst",
    price: "Custom",
    cadence: "single-seat",
    positioning: "For individual analysts standing up a time-to-power practice.",
    cta: { label: "Talk to sales", href: "/contact" },
    bullets: [
      "One market region",
      "Queue Intelligence + Time-to-Power",
      "Demo sandbox & exports",
      "Email support",
    ],
  },
  {
    id: "team",
    name: "Team",
    price: "Custom",
    cadence: "per workspace",
    positioning: "For development and diligence teams collaborating on pipelines.",
    highlighted: true,
    cta: { label: "Request demo", href: "/contact" },
    bullets: [
      "Up to 3 market regions",
      "Site Selection + Strategy Engine",
      "Investment Workspace & memos",
      "Shared shortlists and comments",
      "Priority support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    cadence: "organization-wide",
    positioning: "For platforms underwriting power-dependent assets at scale.",
    cta: { label: "Contact sales", href: "/contact" },
    bullets: [
      "All markets, full coverage",
      "API access & data feeds",
      "Custom models & calibration",
      "SSO, audit log, role controls",
      "Named solutions engineer & SLA",
    ],
  },
];

export interface PricingFeatureRow {
  label: string;
  values: [string, string, string]; // [Analyst, Team, Enterprise]
}

export const pricingMatrix: PricingFeatureRow[] = [
  { label: "Market regions", values: ["1", "Up to 3", "All markets"] },
  { label: "Seats", values: ["1", "Up to 10", "Unlimited"] },
  { label: "Queue Intelligence", values: ["Included", "Included", "Included"] },
  { label: "Time-to-Power forecasts", values: ["Included", "Included", "Included"] },
  { label: "Site Selection & Constraints", values: ["—", "Included", "Included"] },
  { label: "Strategic Alternatives Engine", values: ["—", "Included", "Included"] },
  { label: "Investment Workspace", values: ["—", "Included", "Included"] },
  { label: "API access & data feeds", values: ["—", "—", "Included"] },
  { label: "Custom models & calibration", values: ["—", "—", "Included"] },
  { label: "SSO & audit log", values: ["—", "—", "Included"] },
  { label: "Support", values: ["Email", "Priority", "SLA + named SE"] },
];

/* -------------------------------------------------------------------------- */
/* Company                                                                    */
/* -------------------------------------------------------------------------- */
export const companyValues = [
  {
    title: "Rigor over hype",
    body: "We publish probabilistic windows with confidence bands and backtests — not optimistic point estimates. If a model is uncertain, we say so.",
  },
  {
    title: "Transparency",
    body: "Every score is explainable. You can always see the drivers behind a time-to-power estimate and the assumptions behind a memo.",
  },
  {
    title: "Deep infrastructure understanding",
    body: "We model how queues, cluster studies and network upgrades actually behave market by market — because the details are where timelines live or die.",
  },
];

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export const team: TeamMember[] = [
  {
    name: "Dana Okafor",
    role: "Co-founder & CEO",
    bio: "Former head of grid strategy at a hyperscale developer; led siting for multi-GW load growth across three ISOs.",
  },
  {
    name: "Marcus Vance",
    role: "Co-founder & CTO",
    bio: "Built data platforms for energy markets; previously engineering lead on a power-trading analytics product.",
  },
  {
    name: "Priya Raman",
    role: "Head of Grid Research",
    bio: "Transmission planner turned researcher; specializes in interconnection queue dynamics and cluster study behavior.",
  },
  {
    name: "Elliot Shaw",
    role: "Head of Product",
    bio: "Product lead for infrastructure investment tooling; focused on decision workflows for development and IC teams.",
  },
];

/* -------------------------------------------------------------------------- */
/* Resources (lightweight placeholders, linked from footer/insight)           */
/* -------------------------------------------------------------------------- */
export const resources = [
  {
    title: "Why nominal COD is the wrong planning date",
    kicker: "Methodology",
    excerpt:
      "Nominal commercial-operation dates describe an application, not an outcome. Here's how we model realized energization instead.",
  },
  {
    title: "Reading interconnection queue congestion by market",
    kicker: "Markets",
    excerpt:
      "A field guide to how queue depth, cluster cadence and upgrade exposure differ across the major ISOs and RTOs.",
  },
  {
    title: "Bridge strategies for load that can't wait",
    kicker: "Strategy",
    excerpt:
      "When grid-only timelines miss the load date, grid+storage, phased and off-grid bridges change the math. We frame the tradeoffs.",
  },
];

export const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Overview", href: "/product" },
      { label: "Demo sandbox", href: "/demo" },
      { label: "Pricing", href: "/pricing" },
      { label: "API & docs", href: "/product#api" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Data centers", href: "/solutions" },
      { label: "Renewables & storage", href: "/solutions" },
      { label: "Investors & lenders", href: "/solutions" },
      { label: "Industrial loads", href: "/solutions" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Why Powerpath", href: "/why" },
      { label: "Contact", href: "/contact" },
      { label: "Request demo", href: "/contact" },
    ],
  },
];
