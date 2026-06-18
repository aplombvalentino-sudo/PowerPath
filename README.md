# Powerpath

A flagship marketing + light‑app website for **Powerpath**, a *time‑to‑power and interconnection intelligence platform* for data center developers, renewable/storage developers, infrastructure investors, and large industrial loads.

Powerpath answers one question that increasingly gates capital decisions: **where can we realistically get grid power, on what timeline, and with which strategies (grid‑only, grid+storage, phased, hybrid, off‑grid bridge)?**

This repository is a production‑grade, fully navigable, 3D‑oriented front end. All data is illustrative and front‑end only, but the architecture is structured so a real backend/API can be wired in without touching components.

---

## Quick start

```bash
npm install
npm run dev
# open http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint       # next lint
npm run typecheck  # tsc --noEmit
```

Requires Node ≥ 18.17.

---

## Tech stack

| Concern        | Choice                                             |
| -------------- | -------------------------------------------------- |
| Framework      | Next.js 14 (App Router) + React 18 + TypeScript    |
| Styling        | Tailwind CSS, heavily customized (token‑driven)    |
| Motion         | Framer Motion (transitions + micro‑interactions)   |
| 3D background  | React Three Fiber + three.js                       |
| Fonts          | Inter (sans) + IBM Plex Mono (data/labels)         |

---

## Routes

Every nav link maps to a real, implemented route:

| Path         | Page                                                            |
| ------------ | --------------------------------------------------------------- |
| `/`          | Home / landing — hero, capabilities, how it works, personas     |
| `/product`   | Product / features — 5 deep dives with interactive mock dashboards |
| `/solutions` | Solutions — persona tabs + a data‑center journey timeline       |
| `/why`       | Why Powerpath — macro context, queue congestion + risk map      |
| `/demo`      | Demo sandbox — filterable project table + detail panel          |
| `/pricing`   | Pricing — tiers + feature comparison matrix                     |
| `/about`     | Company — story, values, team, vision                           |
| `/contact`   | Request demo — validated, multi‑state form                      |

---

## Project structure

```
src/
  app/
    layout.tsx          # persistent shell: fonts, navbar, footer, single 3D scene
    template.tsx        # cinematic per‑route enter transition
    globals.css         # design tokens + reusable component classes
    not-found.tsx       # styled 404
    page.tsx            # home
    <route>/page.tsx    # one folder per route
  components/
    layout/             # Navbar, MobileNav, Footer, PageHeader
    three/              # BackgroundScene → SceneCanvas → GridScene (R3F)
    ui/                 # design‑system primitives (Button, Panel, TiltCard, …)
    sections/home/      # home page sections
    widgets/<page>/     # page‑specific interactive widgets
  config/
    siteConfig.ts       # all copy + IA (nav, features, personas, pricing, team)
    mockData.ts         # interconnection projects, strategies, congestion, map
  lib/
    utils.ts            # cn, clamp, lerp, formatPower, …
    motion.ts           # shared Framer Motion variants
    hooks.ts            # useReducedMotion, useTilt, useMediaQuery, …
    scales.ts           # status/score → tone mapping (consistent data coloring)
    pointerStore.ts     # render‑free pointer + scroll store read by the 3D scene
```

### Design system

Colors, shadows, glows, and animations live as CSS custom properties in
`globals.css` and are surfaced through `tailwind.config.ts`, so the palette can
be retuned in one place. Reusable classes (`.pp-panel`, `.pp-btn-*`,
`.pp-input`, `.pp-gridlines`, perspective utilities, …) keep the "control‑room"
aesthetic consistent across pages.

### The 3D background

A **single** R3F scene (`components/three`) is mounted once in the root layout
and persists across navigation, so its camera/animation carry between pages —
reinforcing the "same control room" feel. It is a layered lattice of nodes and
energy lines that:

- flies the camera **through the grid** as you scroll,
- adds a restrained **pointer‑parallax** tilt and a cursor‑following light,
- ripples a slow brightness wave through the nodes to suggest energy flow.

It degrades gracefully: a static CSS atmosphere sits behind it as a permanent
fallback, WebGL failures are caught by an error boundary, and
`prefers-reduced-motion` renders a single still frame.

---

## Wiring in real data later

- **Content/IA** is config‑driven (`config/siteConfig.ts`). Edit copy there.
- **Interconnection data** lives in `config/mockData.ts` shaped like a
  normalized feed. Swap the exported arrays for a fetched source and the Demo
  sandbox, Product table, forecasts, map, and strategy engine keep working.
- **Contact form / "Request demo"** delivers submissions to your inbox via
  [Web3Forms](https://web3forms.com) (no backend required). Create a free access
  key with the email you want requests sent to, then set
  `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in `.env.local` (and in your host's env vars
  for production). See `.env.example`. The send logic lives in
  `submitDemoRequest()` in `components/widgets/contact/ContactForm.tsx`.

---

## Accessibility & performance

- Semantic landmarks, labelled inputs, visible focus rings, a skip link, and
  keyboard‑operable tabs/toggles/dialogs.
- High‑contrast text on a deep background.
- `prefers-reduced-motion` honored globally (CSS) and in the 3D scene (JS).
- Bounded 3D geometry, clamped device‑pixel‑ratio, and a render‑free pointer
  store to avoid re‑render storms on scroll/pointer move.

> All numbers, projects, and logos are **illustrative** and for demonstration only.
