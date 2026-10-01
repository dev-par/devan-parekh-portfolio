# AGENTS.md

Instructions for coding agents working in this repository.

## Project overview

- Personal portfolio site for Devan Parekh.
- v2 overhaul: a minimal, type-driven single page (big name, typewriter tagline, experience list, live clock, about/projects tabs). Design spec: `docs/v2-design-spec.md`.
- The v1 site is preserved on the `archive/v1-portfolio` branch.
- Main route is `/`; unknown routes render a lightweight 404 page.

## Tech stack

- Vite
- React 18 + TypeScript
- Tailwind CSS
- shadcn/ui
- Framer Motion
- TanStack Query

## Setup commands

- Install deps: `npm install`
- Start dev server: `npm run dev`
- Production build: `npm run build`
- Preview build: `npm run preview`
- Lint: `npm run lint`

## Repository map

- App shell and routes: `src/App.tsx`
- Page composition: `src/pages/Index.tsx`
- All copy and data (profile, phrases, roles, projects, about): `src/content.ts`
- Components: `src/components/{Tagline,LiveClock,ExperienceList,ProjectGrid,AboutPanel,ThemeToggle,ThemeProvider}.tsx`
- Hooks: `src/hooks/use-typewriter.ts`, `src/hooks/use-hover-toggle.ts`
- Shared motion helpers: `src/lib/motion.ts`
- Global styles/tokens: `src/index.css` (hex tokens, `data-theme` dark/light)
- Tailwind theme config: `tailwind.config.ts`
- Static assets (resume, project screenshots, icons): `public/`

## Coding conventions

- Keep TypeScript strict and explicit for component props/interfaces.
- Preserve import alias usage with `@/` for `src/*`.
- Follow existing functional component patterns.
- Content lives in `src/content.ts`; change copy there rather than in components.
- Copy uses normal capitalization (sentence case, proper nouns, "I"). The tagline phrases stay lowercase because they complete a sentence.

## Motion and interaction rules

- Reuse shared motion primitives from `src/lib/motion.ts`.
- For immediate entrance animations, prefer `getFadeInProps(...)`; use `getStaggerDelay(...)` for sequencing instead of ad-hoc delay math.
- Respect reduced motion via `useReducedMotion()` when adding/changing animation behavior.
- Avoid introducing new easing curves unless there is a specific design requirement (`revealEase` for framer-motion, `cubic-bezier(0.4, 0, 0.2, 1)` for CSS card transitions).
- Hover interactions use `useHoverToggle` (hover on mouse, tap-to-toggle on touch).

## Styling guidance

- Colors come from the CSS variable tokens in `src/index.css`, exposed in Tailwind as `background`, `foreground`, `secondary`, `tertiary`, `border`. Do not hardcode color literals.
- Font stack is Iowan Old Style (system, macOS/iOS) then self-hosted Newsreader (`@fontsource-variable/newsreader`) as the cross-platform fallback; mono is the system stack via `font-mono`.
- Keep the spacing rhythm and sizes documented in `docs/v2-design-spec.md`.

## Data/content update guidance

- Project screenshots live in `public/projects/` and are referenced by absolute public paths (e.g. `/projects/editai.jpg`).
- Keep copy edits concise and consistent with the current understated tone.

## Validation workflow

- Always run `npm run build` after code changes.
- Run `npm run lint` when feasible, but note this repo currently has pre-existing lint issues in some shared UI/config files unrelated to most feature work.
- If lint fails, report whether failures are pre-existing or introduced by your changes.

## Tooling expectations

- Use Context7 first when the task depends on library/framework/SDK/API/CLI documentation (syntax, config, migration, version-specific behavior).
- Use Vercel tools for deployment, runtime/build logs, environment variable management, and project/deployment state checks.
- Use GitHub tools for PR/issue context, review comment triage, CI/check status, and branch/commit metadata.
- For frontend design/UI tasks, consult frontend design skills before implementation:
- Use the Anthropic-style `frontend-design` skill for layout, visual direction, typography, motion, and polish decisions.
- Use relevant Vercel frontend skills (for example `vercel:react-best-practices`, `vercel:agent-browser-verify`, and `web-design-guidelines`) to validate quality, accessibility, and UX behavior.
- Prefer local repository inspection before external calls when the answer exists in code.
- If a requested tool is unavailable in the current runtime, state that briefly and use the best available fallback.
- If tool guidance conflicts with explicit user instructions, follow the user instructions.

## Scope and safety

- Do not rewrite large generated `src/components/ui/*` files unless task-specific.
- Keep fixes targeted; avoid broad refactors unless explicitly requested.
- Do not commit secrets or environment-specific values.
