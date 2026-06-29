# Eagle Cafe Bar

A single-page conversion website for Eagle Cafe Bar — a bar, grill, and café at Bonanza Square, Benalmádena Costa, Spain. Goal: get tourists and locals to walk in, book a table, or call.

## Run & Operate

- `pnpm --filter @workspace/eagle-cafe-bar run dev` — run the website (port assigned by workflow)
- `pnpm --filter @workspace/eagle-cafe-bar run typecheck` — typecheck the frontend

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS v4
- Animation: Framer Motion
- Icons: Lucide React
- Fonts: Fraunces (display), Inter (body), Cormorant (accent) via Google Fonts

## Where things live

- `artifacts/eagle-cafe-bar/src/pages/Home.tsx` — single-page entry point
- `artifacts/eagle-cafe-bar/src/components/` — section components (Hero, VibeSection, MenuSection, ReviewsSection, VisitSection, Footer, Navbar, EagleLogo)
- `artifacts/eagle-cafe-bar/src/index.css` — design tokens and global styles
- `attached_assets/` — real photo assets used via `@assets` Vite alias

## Design Identity

- Palette: #0D1B2A (navy), #F4A822 (gold), #FDFAF3 (limestone), #2E6B3E (olive), #7B3F1E (terracotta)
- Eagle SVG watermark appears once (hero only) at ~8% opacity
- Sticky navbar fades in on scroll

## Architecture decisions

- Frontend-only (no backend, no API) — all content is static
- `@assets` Vite alias maps to `../../attached_assets/` for photo imports
- framer-motion Variants are typed with `import { type Variants }` to avoid TS inference errors on `ease`
- EagleLogo decorative instances carry `aria-hidden="true"`

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- `ease` string values in framer-motion variant objects must be typed using `Variants` from framer-motion to avoid TS errors
- Real menu data from attached photo assets is hardcoded in MenuSection.tsx
