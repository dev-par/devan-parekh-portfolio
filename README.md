# Devan Parekh Portfolio

Personal portfolio site for Devan Parekh, built as a single-page React application with animated sections for experience, projects, and contact information.

## Stack

- Vite
- React 18
- TypeScript
- Tailwind CSS
- shadcn/ui
- Framer Motion
- TanStack Query

## What is in this project

The site is a scroll-based landing page with these major sections:

- Intro animation
- Hero
- About
- Experience
- Projects
- Contact
- Footer

Routing is intentionally minimal. The app serves the portfolio at `/` and uses a simple catch-all 404 page for unknown routes.

## Project structure

```text
.
├── public/                 # Static assets such as logos, favicon, and resume PDF
├── src/
│   ├── components/         # Portfolio sections and shadcn/ui components
│   ├── hooks/              # Custom hooks, including weather fetching
│   ├── lib/                # Shared utilities
│   ├── pages/              # Route-level pages
│   ├── App.tsx             # App providers and router
│   ├── index.css           # Global styles and design tokens
│   └── main.tsx            # App bootstrap
├── components.json         # shadcn/ui configuration
├── tailwind.config.ts      # Tailwind theme extensions
├── vite.config.ts          # Vite config and path alias
└── package.json            # Scripts and dependencies
```

## Local development

Requirements:

- Node.js
- npm

Install dependencies and start the dev server:

```sh
npm install
npm run dev
```

The Vite dev server runs on port `8080`.

## Available scripts

```sh
npm run dev
npm run build
npm run build:dev
npm run lint
npm run preview
```

## Notes for future edits

- Main page composition lives in `src/pages/Index.tsx`.
- Portfolio content is currently stored directly in section components like `src/components/Experience.tsx` and `src/components/Projects.tsx`.
- Design tokens, spacing helpers, and shared global styles live in `src/index.css` and `tailwind.config.ts`.
- The weather display in the hero uses `src/hooks/use-weather.ts` and caches responses in `localStorage`.
- Static files like `resume.pdf` and company logos are served from `public/`.

## Deployment

This project is a standard Vite production build. To create the deployable output:

```sh
npm run build
```

The generated site will be output to `dist/`.
