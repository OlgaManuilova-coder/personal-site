# Olga Manuilova: personal professional platform

A static website for Olga Manuilova, Quality Engineering and AI transformation leader, and the home of her three
frameworks: Agentic QA, Agentic SDLC and Assured Autonomy. Built with Astro, deployed to GitHub Pages, ready to move
to a custom domain.

**Status:** Phase 1 foundation. Not published. Publishing needs the owner's decision (see `docs/DEPLOYMENT.md`).

## Commands
| Command | What it does |
|---|---|
| `npm ci` | Install exact dependencies |
| `npm run dev` | Local development server |
| `npm run build` | Type check, public build into `dist/`, copy approved media only |
| `npm run build:preview` | Private preview into `dist-preview/`: also shows Draft and Review items, labelled, `noindex`. Never deployed |
| `npm run check:content` / `check:preview` | Leakage scan (e-mail, phone, private names, unfinished markers) and internal link check on the built site |
| `npm test` | Playwright: routes, journeys, responsive, accessibility (axe), publication rules, visual |
| `npm run verify` | Everything above in order |

Locally with a system Chrome: `PW_CHROME=/usr/bin/google-chrome npm test`. Otherwise `npx playwright install chromium` first.

## Where things are
- Content: `src/content/<collection>/*.md` (frameworks, resources, academy, insights). Profile facts: `src/data/site.ts`. Media list: `src/data/media.ts`, files in `media/`.
- Design tokens: `src/styles/tokens.css`. Layout and components: `src/layouts`, `src/components`.
- Every item has a status: `DRAFT`, `REVIEW`, `APPROVED`, `PUBLISHED`, `ARCHIVED`. The public build shows only `APPROVED` and `PUBLISHED`.
- Documentation: `docs/`.

## Adding content
Add a Markdown file to the right folder under `src/content/`, with the front matter that collection requires
(see `docs/CONTENT_MODEL.md`). Set `status: REVIEW`, check it in the preview build, and change it to `APPROVED` once the
owner agrees. A section with no visible items is hidden from navigation automatically.
