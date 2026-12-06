# Release report: v3.1 (visual identity and editorial refinement)

**v3.1 correction:** v3.0 used an invented palette (graphite, stone) and a serif font. Both are replaced by the owner's
brand guide: deep navy #082B59, executive blue #174D86, steel #6E94C3, pale blue #E8F0F8, off-white #F8FAFC, white,
gold #D6A24A as a small accent; sans-serif only.


**Date:** 6 Dec 2026 · **Branch:** `phase-3` · **Status:** for owner review. **Not published.**

## Changes
- Light-first tokens from the brand guide; no solid navy bands; gold only in short rules and connectors; automatic dark
  mode disabled; Inter only.
- Photographic hero implemented and configured (separate desktop and mobile crops and focal points; light scrim on the
  text side only; on mobile the photo sits above the text). No photograph is shown until an authorised one is supplied;
  meanwhile a two-column typographic hero, with no empty frame or OM placeholder. Fictional skyline removed.
- Hero copy exactly per brief §6; positioning "VP-Level Quality Engineering & AI Transformation Executive" everywhere.
- Personal mark proposal (fine-line O + M) for header, footer, favicon, bylines; social image redrawn to match.
- Home order per brief §10; "Four pillars" replaced by "Areas of work"; ruled lists instead of card grids.
- Two private previews: review (labels, open questions) and clean (visitor view, placeholders excluded).
- Editorial pass: first person in personal statements; source notes ("per CV v4") removed from visitor text.

## Verification
| Gate | Result |
|---|---|
| `astro check` | 0 errors |
| Public build | Holding page only; no name, media or unapproved text |
| Review preview | 28 pages, no leaks or broken links |
| Clean preview | 26 pages; no review labels or notes in HTML |
| Playwright | 165 passed (public, clean, desktop, mobile projects), 10 skipped by design |
| Visual baselines | 18 refreshed (9 pages × desktop, mobile) |
| Independent review | SHIP WITH FIXES: R1 social image, R2 source notes in visitor text, R3 "twenty years in banking" overstated, R4–R9 layout and wording; all fixed |

## Remaining image requirements
1. Hero photograph: the original background of the LinkedIn banner (Sheikh Zayed Road, DIFC, Emirates Towers), at
   least 2400×1350 px, plus confirmation that it may be used (own photo or licence). A separate mobile crop is optional.
2. Approved professional portrait (at least 900×1125 px).
3. Owner's brand references (LinkedIn banner) to settle the palette.

## Known limitations
- Palette and mark are proposals, not approved.
- The "Visual Precision QA & Layout Alignment" skill named in the brief is not available in this environment; its
  checklist (§13) was applied manually and by the independent reviewer.
- The hero composition with a real photograph has only been checked with a labelled test image, not the final photo.

---

# Release report: v2.0 (executive repositioning)

**Date:** 6 Dec 2026 · **Branch:** `phase-2` (on top of `phase-1`) · **Status:** for owner review. **Not published.**

## Outcome
- Executive positioning, four pillars, Career & Impact (9 organizations), AI-Native Banking, richer framework pages,
  My Journey and Books templates, grouped navigation, identity component, v2 approval semantics, content inventory.
- **Nothing is approved for the website.** Everything from CV v4 / LinkedIn / public repositories is `VERIFIED`; written
  copy is `DRAFT`. The public build is therefore a neutral holding page without the name (D-015). The full site is the
  preview build (28 pages).

## Quality gates
| Gate | Result |
|---|---|
| Type and schema check (`astro check`) | 0 errors |
| Public build integrity (`check-dist`) | 2 pages; no name, no unapproved text, no media, no private terms |
| Preview build checks | 28 pages, 43 files; no e-mail, private terms or broken links |
| Playwright | 167 passed, 10 skipped by design (mobile duplicates of desktop-only checks) |
| Accessibility (axe, WCAG 2.2 AA) | 0 violations on 27 templates; dark mode on key pages |
| Responsive | No overflow at 320–1920 px on 27 templates |
| Visual | 18 baselines (9 pages × desktop, mobile) |
| Content inventory | 77 entries, 50 open gaps → `CONTENT_INVENTORY.md` |
| Guard scenario | Identity + Freedom case approved → only those publish; an injected unapproved sentence is caught |

## Independent verification
A fresh agent without build context re-ran the checks, fact-checked every content file against CV v4 and tested the
publication guard. Verdict: **SHIP WITH FIXES**. No invented employers, titles, dates or certifications; every number
attached to the right employer.

| ID | Finding | Action |
|---|---|---|
| F1 | Factual page text hard-coded in components, outside approval | Fixed: moved to content entries (`career-intro`, `home-banking`, `home-cta`, `home-ip`); the framework map shows only when all three frameworks are visible |
| F2 | Integrity check compared only a few fields | Fixed: every string and body sentence of unapproved entries is checked against visible text |
| F3 | Freedom scope inflated to "the group" | Fixed: Freedom Broker Global Markets |
| F4 | Two CV bullets merged (45–60% vs 20 min → seconds) | Fixed: two initiatives |
| F5 | Virto items not in the CV | Removed; added as owner gaps |
| F6 | Editorial overstatements (DB "years", IFC "stopped shipping", "first management role", "three countries", Arkadium "first month") | Fixed to CV wording |
| F7 | Empty "Outcomes" heading | Fixed |
| F8 | Employer wording in hero (Freedom Holding / Deutsche Bank) | Open, owner decision (backlog A2, B1, B4); meta description made neutral |
| F9 | Media partner and client names | Arkadium partners removed; Virto client adoption moved to a gap |
| F10 | Inventory lacked "proposed content structure" | Fixed |
| F11 | Leadership principle needs owner confirmation | Gap added |

## Known limitations
- No portrait; monogram placeholder. No personal story, book details or publications yet.
- Undated 2005–2016 roles are shown as "dates to be confirmed"; their order is not asserted.
- Visual baselines recorded on Linux Chrome; CI compares them only with `VISUAL=1`.
- No manual screen-reader pass yet. Lighthouse not re-run for v2 (public build is a holding page).
- GitHub repository still to be created by the owner; code is committed locally on `phase-1` and `phase-2`.

## Owner decisions
See `CONTENT_BACKLOG.md` (A1–A5 before any release, B1–B12 facts, C1–C11 content).
