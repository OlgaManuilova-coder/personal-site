# Release report: Phase 1

**Date:** 6 Dec 2026 · **Branch:** `phase-1` · **Status:** ready for owner review. **Not published.**

## Quality gates
| Gate | Check | Result |
|---|---|---|
| 1 Build | `astro check` + `astro build` | 0 errors; 9 public pages, 15 preview pages |
| 2 Content safety | `check-dist` public and preview | No e-mail, phone, private names, drafts or unapproved media in the public build |
| 3 Links | `check-dist` + crawl test | All internal links resolve |
| 4 Functional | Routes, journeys A–G, publication rules | Pass (desktop and mobile projects) |
| 5 Responsive | 320–1920 px, mobile menu, tap targets | No horizontal overflow |
| 6 Accessibility | axe, WCAG 2.2 AA rules, light and dark | 0 violations |
| 7 Independent verification | Fresh reviewer agent, no build context | See below |

Playwright (after fixes): 88 passed, 10 skipped by design (overflow widths and keyboard journey run on desktop only, preview test
runs against the preview build: 2 passed there).

## Lighthouse 12 (local, desktop default, public build)
| Page | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Home | 100 | 100 | 100 | 100 |
| About | 100 | 100 | 100 | 100 |
| Assured Autonomy | 100 | 100 | 100 | 100 |
Home: LCP 1.2 s, CLS 0, TBT 0 ms. Local measurement; repeat on the live address after deploy.

## What the public build contains
Home, About, Frameworks and the three framework pages, Resources (two open Learn editions), Work With Me, 404.
Hidden until approved: Academy, Insights, Privacy, Terms, both videos, the Assured Autonomy PDF, provisional hero copy.

## Independent verification
A fresh agent with no build context re-ran every check (88 passed, 0 failed; preview 2 passed), mutation-tested the
leakage guards (they fail closed), compared facts with CV v4, the public Learn repositories and the owner's public deck,
and reviewed the deploy workflow. Verdict: **SHIP WITH FIXES**.

| ID | Finding | Action |
|---|---|---|
| F1 | APPROVED items not confirmed by the owner in chat | Approval basis documented (owner's own published materials); backlog item 0 asks for one confirmation before release |
| F2 | Name "Assured Autonomy" differs from the spec | Open, owner decision D-002; blocks public release |
| F3 | Private names stored in the deny-list in git | Fixed: deny-list moved to a git-ignored file and the `PRIVATE_DENYLIST` secret (D-013); single commit, no history |
| F4 | Visual tests skipped in CI | Documented as a known gap |
| F5 | 404 had a canonical and no noindex | Fixed |
| F6 | robots.txt without Sitemap | Fixed; subpath limitation documented |
| F7 | "Built QA functions from scratch twice" not supported by CV v4 | Fixed: OCRV only; "75" removed from body text |
| F8 | About lacked results; footer gap | Fixed |
| F9 | "AI-" / "native" line break | Fixed with a non-breaking hyphen |
| F10 | JS/CSS/maps not scanned | Fixed: all text files scanned |
| F11 | No privacy note while Pages logs IPs | Open, owner approval (backlog item 9) |

After the fixes: `npm run verify` green (88 passed), preview tests 2 passed, deny-list mutation caught.

## Known limits
- No photograph; monogram placeholder.
- Visual baselines recorded on Linux Chrome; CI compares them only with `VISUAL=1`.
- No manual screen-reader pass yet.
- Repository not yet created on GitHub (this session cannot create repositories); code is ready to push.

## Owner decisions needed before publishing
See `CONTENT_BACKLOG.md` (16 items) and `DEPLOYMENT.md` (release steps).
