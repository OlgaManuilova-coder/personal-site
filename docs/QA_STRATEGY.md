# QA strategy

| Layer | Tool | What it proves |
|---|---|---|
| Types and schemas | `astro check`, zod | Content matches its model; build fails otherwise |
| Content leakage | `scripts/check-dist.mjs` | All text files (HTML, JS, CSS, maps, XML, JSON): no e-mail, phone, private names or repos (from `.denylist.local` or the `PRIVATE_DENYLIST` secret), unfinished markers or draft labels in the public build; no unapproved media |
| Links | `check-dist.mjs` + crawl test | Every internal link and asset resolves |
| Routes | `tests/functional/routes.spec.ts` | Public routes 200 with one `h1`, title, description, canonical; hidden routes 404 |
| Journeys A–G | `journeys.spec.ts` | Recruiter, executive, framework, practitioner, contact, navigation, keyboard |
| Responsive | `responsive.spec.ts` | No horizontal overflow at 320, 375, 390, 768, 1024, 1440, 1920 px; mobile menu; 44px targets |
| Accessibility | `@axe-core/playwright` | WCAG 2.0/2.1/2.2 A and AA rules on every public page, light and dark |
| Publication | `tests/content/publication.spec.ts` | Approved copy shown, drafts and unapproved videos absent |
| Preview | `tests/preview.spec.ts` | Drafts appear labelled and `noindex` in the preview build |
| Visual | `tests/visual` | Full-page baselines (desktop and mobile). Recorded on Linux Chrome; CI compares only with `VISUAL=1` (known gap: CI Chromium renders fonts differently; pin a browser before enabling) |
| Performance | Lighthouse 12 (manual) | Scores recorded in `RELEASE_REPORT.md` |

Two Playwright projects: desktop 1440×900 and Pixel 7. Automated accessibility checks do not replace a manual
screen-reader pass, which is recommended before the first public release.
