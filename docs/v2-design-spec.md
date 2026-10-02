# v2 design spec

Reference for the v2 overhaul: a minimal, type-driven single page with a close visual match to the reference portfolio's design and effects. All copy, projects, and assets are Devan's own.

Measurements were captured with Playwright at 1440×900 (desktop) and 390×844 (mobile).

## Tokens

| Token | Dark (default) | Light |
| --- | --- | --- |
| `--background` | `#111111` | `#fafafa` |
| `--foreground` | `#f0f0f0` | `#1a1a1a` |
| `--secondary` | `#a0a0a0` | `#666666` |
| `--tertiary` | `#707070` | `#999999` |
| `--border` | `#2a2a2a` | `#e0e0e0` |
| `--card-border` | `rgba(255,255,255,.12)` | `rgba(0,0,0,.15)` |
| `--card-border-hover` | `rgba(255,255,255,.2)` | `rgba(0,0,0,.25)` |
| `--card-bg-hover-start` | `rgba(255,255,255,.03)` | `rgba(0,0,0,.03)` |
| `--card-bg-hover-end` | `rgba(255,255,255,.01)` | `rgba(0,0,0,.01)` |
| `--card-gradient-overlay` | `rgba(255,255,255,.05)` | `rgba(0,0,0,.04)` |
| `--card-shadow` | `rgba(0,0,0,.12)` | `transparent` |
| `--image-border` | `rgba(255,255,255,.08)` | `rgba(0,0,0,.1)` |
| `--image-glow` | `rgba(255,255,255,.1)` | `rgba(0,0,0,.12)` |

- Theme is set via `data-theme` on `<html>`, persisted to `localStorage.theme`, default dark.
- `body` transitions `background-color .3s, color .3s`.
- `::selection` uses `--border` background and `--foreground` text.
- `html` has `scroll-behavior: smooth` and antialiased font smoothing.

## Typography

- Serif stack: **Iowan Old Style** (a system font on macOS and iOS, matching bearcatsubleasing.com's headings), then **Newsreader** (self-hosted via `@fontsource-variable/newsreader`) for Windows, Linux, and Android, then Palatino Linotype, Book Antiqua, Georgia. Iowan is licensed and cannot be self-hosted, which is why Newsreader is the fallback. This is the one deliberate departure from the reference, which uses Inter.
- The name uses weight 600 with `tracking-tight` (-0.025em), matching the Iowan heading on the bearcat site.
- Mono: system mono stack (`ui-monospace, SFMono-Regular, Menlo, …`) for email, clock, and project stacks.
- Normal capitalization throughout (sentence case, proper nouns, "I"). The tagline phrases stay lowercase because they complete a sentence. The email stays lowercase.
- `TEXT_SCALE` in `tailwind.config.ts` is 1.4. The reference uses Inter, whose lowercase letters are about 14% taller than Iowan Old Style's at the same pixel size (x-height 54.6 vs 47.9 at 100px), so 1.14 renders lowercase at exactly the reference's height. The owner found 1.14, 1.2, and then 1.3 still too small, so it was raised to 1.4. At 1.4: rows 28px, tabs 33.6px, email and clock 19.6px. Row pitch is 51px at desktop (the reference's is 40px) because line heights scale too. The date column is 11rem to fit the larger dates. At this size the longest role summary (Parekh Restoration & Revival) wraps to two lines at every desktop width. Raise or lower `TEXT_SCALE` to grow or shrink all type at once.
- Two things are sized independently of the scale and are intentionally larger than the reference: the name (`clamp(2.25rem, 12.5vw, 9.5rem)`, 152px at desktop vs the reference's 144px) and the tagline (pinned to 1.6875 / 2.1094 / 2.5313rem across the base / `sm` / `lg` breakpoints, 40.5px at desktop vs the reference's 30px). Both were kept at the sizes the owner liked.
- Sizes and weights below were measured with Inter. Newsreader has a smaller x-height, so expect to nudge body sizes up slightly and loosen the name's tracking during build.

| Element | Size | Weight | Other |
| --- | --- | --- | --- |
| Name (h1) | `clamp(2.25rem, 12.5vw, 9.5rem)` | 600 | `leading-none`, `tracking-tight` (-0.025em), `margin-left: -0.04em` (optical alignment) |
| Tagline | `text-xl` / `sm:text-2xl` / `md:text-3xl` | 400 | `leading-tight`, `max-w-3xl`, color `--secondary`, 8px below name |
| Experience rows | `md:text-xl` (mobile: date `text-sm`, body `text-base`) | 400 | `leading-relaxed`, `tabular-nums` on dates |
| Contact + clock | `text-sm` mono | 400 | color `--tertiary` |
| Tabs | `text-xl` / `md:text-2xl` | 500 | color `--secondary` |
| About paragraphs | `text-lg` / `md:text-xl` | 400 | `leading-relaxed`, `space-y-4`, color `--secondary` |
| Project title | `text-xl` / `md:text-2xl` | 600 | `--secondary` → `--foreground` on card hover |
| Project stack | `text-sm` mono | 400 | color `--tertiary` |

## Layout

- Page: `min-h-screen` → `max-w-[1600px] px-6 pb-12 pt-16 md:pb-16 md:pt-24 xl:pl-[15.8vw] xl:pr-8`. Left-aligned (no `mx-auto`). From 1280px up the left gutter is 15.8vw, so the content starts at the same place as the reference (284px at an 1800px window). Top padding is 96px from 768px up (the reference uses 64px; the owner preferred it lower).
- Header (`mb-10`), top to bottom:
  1. Name + tagline (`space-y-2`).
  2. Experience list: `mt-8 mb-10 max-w-5xl space-y-4 md:space-y-3` (40px between rows at desktop, same as the reference).
  3. Email (obfuscated `name[at]domain`), `mb-3`.
  4. Live clock, `mb-10`.
  5. Icon row: GitHub, LinkedIn, theme toggle — lucide icons `w-5 h-5`, `gap-6`, `mb-10`, color `--tertiary` (toggle uses `--foreground`). Sun icon in dark mode, moon in light.
  6. Tabs: `about`, `projects`, `gap-8`.
- Tab panel below the header. No panel is selected on first load.

### Experience row

- Grid: `grid-cols-1 md:grid-cols-[11rem_1fr] md:gap-x-8`. Mobile stacks the date above the role.
- Columns: date (`--tertiary`) | company (`--secondary`) `·` (`--tertiary`) team button (`--tertiary`, `underline decoration-dotted underline-offset-4`).
- Hovering the row (`group`) turns the date, dot, and team to `--secondary` over 150ms.
- A one-line description sits below in the same grid (empty first column), `text-sm md:text-base`, `pt-0.5 pb-1`, color `--tertiary`, `text-balance`.
- The description is collapsed by default. It expands on row hover (desktop) or tap (mobile).

### Project grid

- `pt-4`, `grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-start`.
- Card: `p-5 rounded-2xl`, 2px solid `--card-border`, transparent background, `overflow-hidden`, `relative`.
- Media: rounded 8px, `aspect-ratio: 8/5`, 1px inset border `--image-border`, `mb-5`. It is either one screenshot or a row of 3 phone screenshots (`flex gap-2.5`).
- Meta (`space-y-2.5`): title + `Live →` label on a baseline row with `gap-3`; then one slot holding the mono stack line and the summary (`text-lg md:text-xl`) stacked in the same grid cell.

## Effects

### Typewriter tagline

"i am N and i love ___", where ___ cycles through a list of phrases.

- Type: about 84ms per character.
- Hold after a word is fully typed: about 1.2s.
- Clear, alternating between two styles:
  - **Backspace**: delete about 48ms per character.
  - **Select-all**: the word gets a "selected" highlight (`--foreground` background, `--background` text, 3px radius, `0 2px` padding, 120ms color transition), held about 500ms, then removed in one step.
- Pause after clearing: about 290ms before the next word starts.
- Caret: `|` at 50% opacity with Tailwind `animate-pulse`. It is hidden while the highlight is shown.
- No layout shift: the slot holds an invisible copy of the longest phrase (`invisible select-none aria-hidden`) for width. The live text is absolutely positioned on top, `overflow-hidden align-bottom whitespace-nowrap`.
- Phrase order is shuffled or random, and a phrase never repeats back to back.

### Live clock

- Format: `ddd mmm DD YYYY HH:MM:SS.ffff tz`, capitalized as Intl formats it, 24h, 4 fractional digits (e.g. `Thu Oct 01 2026 12:43:19.2247 EDT`).
- Updates about every 40ms (`requestAnimationFrame` or a short interval).
- Use the visitor's local time with a timezone abbreviation. Mono, `--tertiary`.

### Entrance (on load)

- The header fades in from opacity 0.
- Experience rows enter from `opacity 0, y 6px`, each over about 400ms with ease-out, staggered about 75ms apart, starting about 400ms after mount.
- The tab row and icons fade in at about 1s.
- Respect `prefers-reduced-motion`: render everything static.

### Row description expand

- Height `0 → auto` plus opacity `0 → 1`, about 250ms, ease-out (framer-motion `AnimatePresence` / `motion.div` with `height: "auto"`).

### Tabs

- The active tab gets a 2px (`h-0.5`) underline in `--foreground`, absolutely positioned at the bottom of the label, with an opacity transition of 0.2s ease.
- The active label turns `--foreground`; inactive labels stay `--secondary`.
- Clicking the active tab again closes the panel (toggle).
- Panel switch: the old panel fades out (0.35s), the content swaps, then the new panel fades in with a small rise (`opacity 0 → 1`, `y` 8px → 0, same 0.35s ease). Reduced motion uses a plain 0.2s fade with no rise.
- Implemented with CSS keyframes (`.panel-in` / `.panel-out` in `src/index.css`), sequenced by `onAnimationEnd` in `Index.tsx`, not with framer-motion. Framer runs opacity animations on the Web Animations API, which leaves a one-frame glitch at the end of each fade (the old panel pops back to full opacity, and the new panel dips to 0 before settling). Do not switch this back to framer's `AnimatePresence` or `animate` for opacity.

### Project card hover (all 0.4s `cubic-bezier(0.4, 0, 0.2, 1)`)

- Border: `--card-border` → `--card-border-hover`.
- Background: `linear-gradient(135deg, --card-bg-hover-start, --card-bg-hover-end)`.
- Shadow: `0 8px 32px var(--card-shadow)`.
- Radial overlay `radial-gradient(circle at 50% 0%, --card-gradient-overlay, transparent 70%)`: opacity 0 → 1.
- Media lifts: `translateY(-8px) scale(1.02)`.
- Media glow `box-shadow: 0 0 20px var(--image-glow)`: opacity 0 → 1.
- Title: `--secondary` → `--foreground`.
- The stack line crossfades to the summary (opacity only, same 0.4s ease). Both live in one grid cell, so the card never changes height on hover: no layout shift, no scroll jump when the pointer leaves, and no neighbouring card sliding under the cursor. Cards in a row stretch to equal height. Do not animate height here.
- Mobile: tap toggles the hover state.

## Implementation notes for this repo

- Stay on Vite + React + Tailwind + framer-motion. The reference uses Next.js, but nothing here needs SSR, and the existing Vercel setup already deploys Vite.
- Newsreader via `@fontsource-variable/newsreader` (self-hosted, no Google Fonts request). Icons via `lucide-react` (already a dependency).
- Keep content in a single typed data module (experience, projects, phrases, links) so copy edits don't touch components.
- Use static screenshots for project media, not live iframes.
