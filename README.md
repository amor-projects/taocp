# The Art of Computer Programming: A Playful Companion

A Next.js study site for Knuth's _The Art of Computer Programming, Volume 1_ (Third Edition).
Installments are written in MDX; the site turns them into fast, static pages with server-rendered
math (Concrete + Euler fonts), highlighted MMIX and C++, step-through traces, exercises with folded
solutions, flashcards, a glossary, light and dark themes, and tactile button sounds.

This repository contains the **infrastructure and design system**. Chapter content is written
afterwards, one installment at a time (see `src/lib/roadmap.ts` for the 31 planned installments).

## Quick start

```bash
pnpm install        # Node 22+, pnpm 12+ (see .nvmrc / package.json "packageManager")
pnpm dev            # http://localhost:3000
```

Open `/style-guide` first: it renders every building block live, in both themes.

| Command                                       | What it does                                                                |
| --------------------------------------------- | --------------------------------------------------------------------------- |
| `pnpm dev`                                    | Dev server with hot reload                                                  |
| `pnpm build` / `pnpm start`                   | Production build (this is where math and code are rendered) / serve it      |
| `pnpm check`                                  | Biome lint + TypeScript + Vitest, the same gate the hooks and CI should run |
| `pnpm lint` / `pnpm lint:fix` / `pnpm format` | Biome                                                                       |
| `pnpm typecheck`                              | `tsc --noEmit`                                                              |
| `pnpm test` / `pnpm test:watch`               | Vitest                                                                      |

## Stack

| Concern   | Choice                                                                                     |
| --------- | ------------------------------------------------------------------------------------------ |
| Framework | Next.js 16 (App Router, React 19), fully static pages                                      |
| Content   | MDX compiled with `@mdx-js/mdx` + frontmatter validated by Zod                             |
| Math      | MathJax 4 rendered **on the server** to SVG, with the CMU Concrete + Euler font (vendored) |
| Code      | Shiki at build time, custom light/dark themes, custom **MMIXAL** grammar                   |
| Styling   | Plain CSS: design tokens + CSS Modules, no Tailwind                                        |
| Motion    | [Motion](https://motion.dev) (respects `prefers-reduced-motion`)                           |
| Sound     | Josh Comeau's [Button Sounds](https://buttons.joshwcomeau.com), self-hosted                |
| Type      | Fredoka (text), Comic Shanns Mono (code)                                                   |
| Quality   | Biome (format + lint), Vitest, Lefthook git hooks                                          |

## Writing an installment

1. Find the entry in `src/lib/roadmap.ts` (it has the slug, the printed book pages and the wave).
2. Copy `content/installments/_template.mdx` to `content/installments/<slug>.mdx` and set
   `installment:` to the entry's number.
3. Write. Everything in the style guide works without imports. The template lists the components.
4. Add any new glossary terms to `src/content/glossary.ts` before using `<Term id="...">`.
5. `pnpm check`, then `pnpm dev` and read it. A published installment automatically appears as a
   link on the home page, in the roadmap drawer, and in previous/next navigation.

Rules the tests enforce (so mistakes fail loudly instead of shipping):

- **Invalid TeX fails the build**, including unknown macros such as a mistyped `\gcd`.
- **Code fences must be ASCII-only.** Comic Shanns Mono has no Greek letters or math symbols; put those in math.
- Frontmatter must validate; unknown `<Term id>`, callout types, page ranges and exercise ratings fail.
- No `import`/`export` in MDX; components come from the shared map.

Authoring gotchas:

- Plain `{` and `<` in prose are MDX syntax. Put them in `` `backticks` `` or in math.
- `\tag{n}` is not supported (labels would be placed off-screen). Write `\qquad (1)` instead.
- Inline math never wraps. Put long formulas in a `$$` display block.
- Display math needs `$$` on its own lines; `$$x$$` on one line is inline.
- Page numbers are **printed** page numbers. In the PDF used for the analysis, PDF page = printed page + 22.
  `<BookRef p="11-20" />` shows the PDF pages on hover.
- The `Beyond the book` callout marks anything that isn't Knuth's own content.

## Design system

- `src/styles/tokens.css` holds every color for both themes. **No purple anywhere.** `src/test/contrast.test.ts`
  parses this file and enforces WCAG AA for every text/background pairing, in both themes, plus the code palette.
- Theme = `light | dark | system`. A blocking inline script (`src/lib/theme.ts`) sets `data-theme` before first
  paint; a media query is the no-JavaScript fallback.
- Interactive controls share one language: the pressable "keycap" button (`.btn` in `utilities.css`).
- Diagrams: hand-written SVG with the `.dg-*` classes in `diagram.css` follows both themes automatically.
- Sounds: delegated press/release handlers play a sound for any button, link or tab. Opt a control out with
  `data-sound="off"` or pick a sound with `data-sound="flip"` (keys are in `src/lib/sounds.ts`). Quiet by default
  (30%) with a persistent mute toggle in the header.

## Math and fonts

The _Concrete Mathematics_ look comes from a community MathJax 4 font package
([dgleich/mathjax-fonts](https://github.com/dgleich/mathjax-fonts)), vendored in
`vendor/mathjax-concrete-euler-font`. Its `svg.js` was replaced with a small Node entry that registers
the font with MathJax (the upstream file is browser-only). If you edit anything under `vendor/`, run `pnpm install`
again so pnpm copies it into `node_modules`.

## Git hooks

Lefthook installs automatically on `pnpm install` inside a git checkout (`git init` first in a fresh unzip):

- **pre-commit**: Biome check + auto-fix on staged files, then `tsc`.
- **commit-msg**: Conventional Commits, with an extra `content` type, e.g. `content(installment-02): write induction`.
- **pre-push**: unit tests.

Skip once with `LEFTHOOK=0 git commit ...`.

## Deploying to Vercel

Import the repository; the defaults work (Next.js preset, pnpm detected from `packageManager`, Node 22).
The canonical production URL defaults to `https://taocp-companion.vercel.app`. Set
`NEXT_PUBLIC_SITE_URL` to override it so canonical links, the sitemap, robots.txt and social-card
metadata point to the public site. Vercel's `VERCEL_PROJECT_PRODUCTION_URL` is used when the explicit
setting is absent; local development defaults to `http://localhost:3000`.
Math and code are rendered during `next build`, so the deployed site needs no server-side runtime for them.

## Known limitations

- **MMIX programs are not yet verified by running them.** The sandbox used to build this had no MMIX assembler.
  The style guide's MMIX example is marked as a syntax demo. Verify MMIX with Knuth's `mmixal`/`mmix` before
  an installment ships.
- Reading progress and sound/theme choices live in `localStorage` (per browser, not synced).
- The browser `theme-color` meta follows the OS setting, not the manual toggle.
- Screen readers get MathML for every equation; the SVG is hidden from them. This has not been tested with
  real assistive technology.
- Tested in Chromium only (Playwright). Safari and Firefox have not been exercised.
- No site-wide search yet (the glossary has a filter).
- Comic Shanns Mono has one weight and no Greek/math symbols, so code avoids bold, italics and non-ASCII.

## Project layout

```
content/                 MDX: pages/ (style guide) and installments/ (the book), plus content.test.ts
public/fonts, sounds     self-hosted assets with their licenses
src/app/                 routes: /, /learn/[slug], /glossary, /style-guide
src/components/          shell, mascot (Bitsy), home page, and mdx/ (every authoring component)
src/content/glossary.ts  the cumulative glossary
src/lib/                 roadmap, math + code renderers, MDX plugins, stores, helpers (and their tests)
src/styles/              tokens, base, utilities, prose, diagrams, MathJax SVG styles
vendor/                  the vendored Concrete + Euler MathJax font package
```
