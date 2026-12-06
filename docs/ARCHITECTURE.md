# Architecture (v2)

- **Astro 5, static output**, TypeScript strict, no client-side JavaScript (menus are native `<details>`).
- **Content**: twelve collections with zod schemas (`src/content.config.ts`, see `CONTENT_MODEL.md`). Markdown for
  narrative, YAML for lists (`hero.yaml`, `metrics.yaml`, `achievements.yaml`). Components hold layout only.
- **Settings**: `src/data/site.ts` (identity, contact, navigation groups), `media.ts`, `legal.ts`.
- **Publication gate**: `src/utilities/publish.ts` (`isVisible`). Public: APPROVED and PUBLISHED. `PREVIEW=1`: all but
  ARCHIVED, labelled. Section visibility: `src/utilities/sections.ts`; page gating: `src/utilities/gate.ts`. Every section
  page is a `[...slug].astro` route that returns no paths when its content is not visible.
- **Holding mode**: if `identityStatus` is not approved, the public build has only a neutral holding page and the 404.
- **Markdown links**: a rehype plugin in `astro.config.mjs` adds the base path to internal links written in content.
- **Base path / domain**: `BASE_PATH`, `SITE_URL`; every link through `u()`.
- **Media**: `media/` outside `public/`; `scripts/copy-media.mjs` copies only visible files (videos, social image).
- **Checks in code**: `astro check`; `scripts/check-dist.mjs` (leakage, private terms, links, unapproved media, and
  content integrity: no text of an unapproved entry and no unapproved identity in the public build);
  `scripts/inventory.mjs` (content inventory); Playwright (public and preview projects).

## Sitemap (preview build, 28 pages)
```
/                         Home (executive hero, metrics, four pillars, AI-Native Banking, Freedom case, IP, results, insights)
/about/                   Executive Profile
/career/                  Career & Impact (executive · building functions · engineering foundations; IP separately)
/career/freedom/ /career/virto/ /career/arkadium/ /career/ocrv/ /career/ifc-honest-word/
/career/deutsche-bank/ /career/ruru/ /career/grape-city/ /career/lime-trading/
/ai-native-banking/       AI-Native Banking
/frameworks/  /frameworks/agentic-qa/  /frameworks/agentic-sdlc/  /frameworks/assured-autonomy/
/my-journey/              My Journey (11 chapter templates)
/books/                   Books (template)
/insights/  /insights/<id>/   Publications
/resources/  /academy/  /work-with-me/  /privacy/  /terms/  /404
```
Public build today: `/` (holding page) and `/404`.
