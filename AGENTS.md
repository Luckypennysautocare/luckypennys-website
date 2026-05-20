# AGENTS.md

## Project Overview

Lucky Penny's Signature Auto Care — a single-page marketing site for a premium mobile auto detailing business in Eagle, Idaho. Built on TanStack Start and deployed to Netlify.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
src/
  routes/
    __root.tsx         # HTML shell, page title, global CSS import
    index.tsx          # Entire Lucky Penny's site (single-page layout)
  styles.css           # Tailwind v4 import + global body reset
public/
  4246398C-06F3-430A-9E62-6363A765FF6F.jpeg  # Brand logo (referenced in navbar)
```

## Architecture Decisions

- **Single-page layout:** The entire site lives in `src/routes/index.tsx` as one component. There are no sub-routes — navigation is anchor-scroll only (`#services`, `#about`, `#contact`).
- **No shared Header/Footer components:** The Lucky Penny's design has its own self-contained header and footer inside the index route. The root layout (`__root.tsx`) is a minimal HTML shell only.
- **Client-side price calculator:** Package pricing and the quote modal are pure React state — no server calls needed. `detailPackages` and `vehicleTypes` are defined as module-level constants in `index.tsx`.
- **No database or persistence:** This is a brochure/marketing site. There is no backend data layer. If booking/contact form submissions are added, use Netlify Forms (see `.agents/skills/netlify-forms-tanstack/SKILL.md`).

## Key Concepts

### File-Based Routing (TanStack Router)

Routes are defined by files in `src/routes/`:

- `__root.tsx` - Root layout (HTML shell, head metadata)
- `index.tsx` - Route for `/` (full Lucky Penny's site)
- `api.*.ts` - Server API endpoints

## Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite plugins: TanStack Start, Netlify, Tailwind |
| `tsconfig.json` | TypeScript config with `@/*` path alias for `src/*` |
| `netlify.toml` | Build command, output directory, dev server settings |
| `styles.css` | Tailwind v4 import + global body reset |

## Development Commands

```bash
npm run dev      # Start dev server (port 3000)
netlify dev      # Start with Netlify feature emulation (port 8888)
npm run build    # Production build
```

## Coding Conventions

- Components: PascalCase
- Utilities/hooks: camelCase
- Routes: kebab-case files
- Tailwind CSS utility classes only; no CSS modules
- `@/` path alias maps to `src/`
- Type-only imports use the `type` keyword
- Strict TypeScript — no `any`

## Key Files to Edit for Common Tasks

| Task | File |
|------|------|
| Update pricing or packages | `src/routes/index.tsx` → `detailPackages` array |
| Change vehicle upcharge pricing | `src/routes/index.tsx` → `vehicleTypes` object |
| Update brand copy / hero text | `src/routes/index.tsx` → Hero section JSX |
| Update page `<title>` | `src/routes/__root.tsx` → `head()` meta title |
| Add a contact/booking form | Use `netlify-forms-tanstack` skill |
| Add new pages/routes | Use `tanstack-start-routes` skill |
