# QA strategy (v2)

Two builds, two purposes. The **preview** build has every template and is where layout, journeys and accessibility are
tested. The **public** build has only approved content and is tested for publication safety.

| Layer | Tool | What it proves |
|---|---|---|
| Types and schemas | `astro check`, zod | Content matches its model |
| Content integrity | `check-dist.mjs` (public) | No text of an unapproved entry; no name while the identity is unapproved |
| Leakage | `check-dist.mjs` | No e-mail, phone, private terms (`.denylist.local` / `PRIVATE_DENYLIST`), unfinished markers, labels, unapproved media |
| Links | `check-dist.mjs` + crawl | Every internal link resolves; Markdown links carry the base path |
| Public safety | `tests/public` | Holding page without the name, no JSON-LD or social image; every other route 404; no videos |
| Templates | `tests/functional/routes` | 27 preview routes: one `h1`, title, description, canonical, `noindex`; JSON-LD without job title |
| Journeys A–I | `journeys.spec.ts` | Hero copy per brief v3 §6, title prominence, no empty frame, executive record before frameworks; Profile → Career → Freedom; Deutsche Bank separate; no founder role; banking labels; framework structure; journey and books templates; keyboard; grouped navigation |
| Responsive | `responsive.spec.ts` | No overflow at 320–1920 px on all 27 templates; mobile menu; 44px targets |
| Accessibility | axe, WCAG 2.2 AA | All 27 templates; dark system preference does not switch the design |
| Clean preview | `tests/clean` | No review labels or notes in HTML, placeholders absent, `noindex` |
| Visual | `tests/visual` | 9 key pages, desktop and mobile baselines (Linux Chrome; CI only with `VISUAL=1`) |
| Inventory | `npm run inventory` | Every entry and gap listed |

Automated accessibility checks do not replace a manual screen-reader pass before the first public release.
