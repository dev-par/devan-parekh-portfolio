# AGENTS.md

Instructions for coding agents working in this repository.

## Project overview

- Personal portfolio site for Devan Parekh.
- Single-page React app with a short intro animation and scroll-based content sections.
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
- Main page composition: `src/pages/Index.tsx`
- Portfolio sections: `src/components/{Hero,About,Experience,Projects,Contact,Footer}.tsx`
- Intro sequence: `src/components/IntroAnimation.tsx`
- Shared motion helpers: `src/lib/motion.ts`
- Global styles/tokens: `src/index.css`
- Tailwind theme config: `tailwind.config.ts`
- Static assets (logos, resume, icons): `public/`

## Coding conventions

- Keep TypeScript strict and explicit for component props/interfaces.
- Preserve import alias usage with `@/` for `src/*`.
- Follow existing functional component patterns.
- Prefer editing section components for content changes rather than introducing new data layers unless requested.
- Keep section IDs (`about`, `experience`, `projects`, `contact`) stable because header navigation depends on them.

## Motion and interaction rules

- Reuse shared motion primitives from `src/lib/motion.ts`.
- For immediate entrance animations, prefer `getFadeInProps(...)`.
- For scroll-reveal animations, prefer `getRevealProps(...)` with `sectionRevealViewport`.
- Use `getStaggerDelay(...)` for reveal sequencing instead of ad-hoc delay math.
- Respect reduced motion via `useReducedMotion()` when adding/changing animation behavior.
- Avoid introducing new easing curves unless there is a specific design requirement.

## Styling guidance

- Use existing utility patterns and spacing rhythm from current sections.
- Reuse existing semantic utility classes (`text-body`, `text-heading`, `text-caption`, etc.).
- Prefer design-token-driven colors from the theme instead of hardcoded color literals.

## Data/content update guidance

- Experience and projects are currently hardcoded in their component files.
- When updating company logos or similar assets, place files under `public/` and reference absolute public paths (e.g. `/logos/...`).
- Keep copy edits concise and consistent with current tone.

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
