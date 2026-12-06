# Architecture

- **Astro 5, static output**, TypeScript strict. No server, no database and no client-side JavaScript
  (the mobile menu is a native `<details>` element).
- **Content layer**: four collections with zod schemas (`src/content.config.ts`). A schema error fails the build.
- **Profile data**: `src/data/site.ts` (facts with status and source), `src/data/media.ts`, `src/data/legal.ts`.
- **Publication gate**: `isVisible(status)` in `src/utilities/publish.ts`. `PREVIEW=1` at build time also shows DRAFT
  and REVIEW. `pick()` chooses the first visible variant, so provisional copy falls back to approved copy.
- **Empty sections disappear**: section pages are `[...slug].astro` routes whose `getStaticPaths` returns nothing when
  no item is visible; navigation uses `enabledSections()`.
- **Media**: kept in `media/`, outside `public/`. `scripts/copy-media.mjs` copies only visible files into the build.
- **Base path**: `BASE_PATH` (default `/olga-manuilova`) and `SITE_URL`; every link goes through `u()`.
  For a custom domain: `BASE_PATH=` (empty), `SITE_URL=https://<domain>`, add `public/CNAME`.
- **Fonts**: Inter, self-hosted through `@fontsource-variable/inter`. No third-party requests.
- **Quality gates in code**: `astro check`, `scripts/check-dist.mjs` (leakage, links, media), Playwright suites.

```
src/
  content/           Markdown content by collection
  content.config.ts  schemas
  data/              site facts, media, legal status
  utilities/         publish gate, url helper, section visibility
  styles/            tokens.css, global.css
  layouts/ components/ pages/
media/               videos and posters (copied only when approved)
scripts/             copy-media, check-dist, serve (tests)
tests/               functional, accessibility, content, visual, preview
```
