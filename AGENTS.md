# AGENTS.md — Repository Instructions for AI Agents

This file defines mandatory engineering, design, and workflow standards for any agent working in `techneyo-portfolio`.

---

## 1. Tech Stack & Project Commands
- **Framework:** React 18 + TypeScript + Vite (`src/`)
- **Styling:** Tailwind CSS (`tailwind.config.ts`, `src/index.css`) + shadcn/ui (`src/components/ui/`)
- **Animation & Data Viz:** `framer-motion`, `recharts`, `lucide-react`
- **Routing & State:** `react-router-dom` v6, `@tanstack/react-query`, `next-themes`
- **Backend / Data:** Supabase (`src/lib/supabase.ts`) and Express/MySQL (`server/`)

### Essential Commands
- `npm run dev` — Start Vite dev server
- `npm run build` — Runs `prebuild` (`generate-sitemap.js`), `vite build`, and `postbuild` (`prerender-meta.js`)
- `npm run lint` — Run ESLint across the repository
- `npm test` — Run Vitest unit tests (`vitest run`)

---

## 2. Theme & Design System Rules (Strict)
1. **Light Theme is Default:**
   - `next-themes` `ThemeProvider` must use `defaultTheme="light"` and `enableSystem={false}` with `attribute="class"`.
   - First-time visitors must always land on the Light theme regardless of OS dark-mode settings.
   - Users can switch to Dark mode via the Header toggle (persisted in `localStorage`).
2. **No Hardcoded Dark-Only Overrides:**
   - Never hardcode `color-scheme: dark` or dark-only backgrounds (e.g. `#030711`, `bg-slate-950`, `text-white` on page surfaces) without `dark:` variants or semantic CSS variables.
   - Always use semantic tokens: `bg-background`, `text-foreground`, `bg-card`, `text-card-foreground`, `border-border`, `text-muted-foreground`.
3. **Brand Accents:**
   - Navy `#011B52` (`brand-navy`), Orange `#FE6F17` (`brand-orange`), Cyan `#00A0E0` (`brand-cyan`).
   - Typography: `Space Grotesk` (`font-display`) for headings, `Inter` (`font-sans`) for body/UI.
4. **Content & Service Hierarchy:**
   - Lead with **Design & Engineering First** (1. High-Converting Websites & UI/UX, 2. Custom Web Apps & Dashboards/CRM, 3. Mobile Apps, 4. AI & WhatsApp Growth Automation).
   - Group Paid Ads, Local SEO, and Social Reels under a secondary **Growth Add-On** tier so they never dilute core product/design credibility.
   - Avoid generic buzzwords (e.g. "Silicon Valley stack"); pair every claim with a concrete interactive visual, case study, or measurable outcome.

---

## 3. Motion, Infographics & Performance Standards
1. **GPU-Composited Animations Only:**
   - Animate `transform` (`x`, `y`, `scale`, `rotate`) and `opacity`. Avoid animating `width`, `height`, `top`, `left`, or heavy `backdrop-filter` blurs on large scrolling containers.
2. **Accessibility (`prefers-reduced-motion`):**
   - Wrap motion-heavy components or use Framer Motion's `useReducedMotion()` / `<MotionConfig reducedMotion="user">` so users with reduced-motion preferences get instant, clean transitions.
3. **Mobile Parity:**
   - Do not break mobile layout (`overflow-x: hidden`). Keep interactive infographics responsive (stack or simplify SVG layouts cleanly on `< 768px` without hiding core content).

---

## 4. Architecture & Code Organization
1. **Keep Pages Modular:**
   - Do not bloat `src/pages/Index.tsx` or other route files. Extract reusable sections into:
     - `src/components/infographics/` — Interactive SVG pipelines, Before/After ROI charts, metric visuals.
     - `src/components/portfolio/` — Bento grid cards, filters, and `CaseStudyDrawer`.
     - `src/components/sections/` — Modular homepage/landing sections.
2. **Preserve Existing Functionality:**
   - Do **not** break `/admin/*`, `/audit`, `/checkin`, `/tools`, `/solution-finder`, `/offers`, or SEO scripts (`scripts/generate-sitemap.js`, `scripts/prerender-meta.js`).
   - Keep `PageMeta` and JSON-LD schema (`src/lib/schema.ts`) intact on all public routes.

---

## 5. Verification Before Completing Any Task
Before reporting work as complete:
1. Run `npm run lint` and fix any TypeScript/ESLint errors introduced by your changes.
2. Run `npm test` to ensure existing tests pass.
3. Run `npm run build` to verify Vite bundling and `prerender-meta.js` succeed without errors.
4. Check both **Light** and **Dark** themes when modifying UI components.
5. Follow `.git` rules: commit verified changes with a clear conventional commit message; never `git push` unless explicitly requested.
6. **commit** with message on complex changes.
7. suggest improvements tips and tricks in the PR description about current changes or section.
