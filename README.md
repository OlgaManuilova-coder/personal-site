# Olga Manuilova: personal professional platform

A static website for Olga Manuilova, Quality Engineering and AI transformation leader, and the home of her three
frameworks: Agentic QA, Agentic SDLC and Assured Autonomy. Built with Astro, deployed to GitHub Pages, ready to move
to a custom domain.

**Status:** v2 executive platform. Not published. Nothing is approved for the website yet, so the public build is a
holding page; the full site is in the preview build. See `docs/CONTENT_BACKLOG.md` and `docs/DEPLOYMENT.md`.

## Commands
| Command | What it does |
|---|---|
| `npm ci` | Install exact dependencies |
| `npm run dev` | Local development server |
| `npm run build` | Type check, public build into `dist/`, copy approved media only |
| `npm run build:preview` | Private **editorial review** preview into `dist-preview/`: unapproved items with status labels and open questions, `noindex`. Never deployed |
| `npm run build:clean` | Private **clean** preview into `dist-clean/`: the visitor experience without review notes, `noindex`. Never deployed |
| `npm run check:content` / `check:preview` | Leakage scan (e-mail, phone, private names, unfinished markers) and internal link check on the built site |
| `npm test` | Playwright: routes, journeys, responsive, accessibility (axe), publication rules, visual |
| `npm run inventory` | Regenerate `docs/CONTENT_INVENTORY.md` (every entry and open gap) |
| `npm run verify` | Everything above in order |

Locally with a system Chrome: `PW_CHROME=/usr/bin/google-chrome npm test`. Otherwise `npx playwright install chromium` first.

## Where things are
- Content: `src/content/` (profile, career, achievements, metrics, hero, banking, frameworks, journey, books, insights, resources, academy). Settings and identity: `src/data/site.ts`. Media list: `src/data/media.ts`, files in `media/`.
- Design tokens: `src/styles/tokens.css`. Layout and components: `src/layouts`, `src/components`.
- Every item has a status: `DRAFT`, `VERIFIED`, `REVIEWED`, `APPROVED`, `PUBLISHED`, `ARCHIVED`, a `source` and its open `gaps`. The public build shows only `APPROVED` and `PUBLISHED`.
- Documentation: `docs/`.

## Adding content
Add a Markdown file to the right folder under `src/content/`, with the front matter that collection requires
(see `docs/CONTENT_MODEL.md`). Set `status: DRAFT` or `VERIFIED`, check it in the preview build, and change it to `APPROVED` only once the
owner approves it for the website. A section with no visible items is hidden from navigation automatically.
