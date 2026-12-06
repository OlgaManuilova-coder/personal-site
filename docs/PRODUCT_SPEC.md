# Product specification (summary)

Source: owner's "Personal Professional Platform, Product Specification & Implementation Assignment v1.0" (Dec 2026).
This file records how Phase 1 implements it; the original stays with the owner.

## Purpose
A long-term professional platform, not a CV page: executive positioning, the three frameworks, open resources,
future Academy and Insights, and a route to working together.

## Audiences
Recruiters and hiring executives (journey A), executives and buyers (B, C), practitioners (D), prospective clients (E).

## Phase 1 scope (this release)
| Area | Delivered | Notes |
|---|---|---|
| Home, About, Frameworks + 3 pages, Resources, Work With Me, 404 | Yes | Public build |
| Academy, Insights, Privacy, Terms | Built, hidden | Shown only in preview until approved |
| Content lifecycle DRAFT→ARCHIVED | Yes | `src/utilities/publish.ts` |
| Design tokens, responsive, accessibility | Yes | WCAG 2.2 AA by axe on every public page |
| GitHub Pages, base path, custom-domain ready | Yes | Deploy is manual, owner only |
| Tests, CI, Lighthouse | Yes | See `QA_STRATEGY.md`, `RELEASE_REPORT.md` |
| Payments, analytics, forms, newsletter, CMS | No | Out of scope; need owner decisions |

## Not in Phase 1
Photograph, personal story, playbooks, CV download, e-mail contact, paid products, analytics. Each needs owner input
(see `CONTENT_BACKLOG.md`).

## v2.0: Executive repositioning (Dec 2026)
Source: owner brief "Executive Repositioning & Content Architecture Upgrade v2.0".
- Positioning (owner decision 6 Dec): VP-Level Quality Engineering & AI Transformation; Banking & FinTech, AI-native
  engineering, agentic transformation, AI assurance; Dubai · Global. No implied current employment.
- Four pillars: Executive Leadership & Transformation; AI-Native Banking & Regulated Technology; Engineering Frameworks &
  Intellectual Property; Research, Thought Leadership & Education.
- New: Career & Impact with a case per organization (Freedom, Virto, Arkadium, OCRV, IFC Honest Word, Deutsche Bank,
  RURU, Grape City, Lime Trading); AI-Native Banking; My Journey; Books; grouped navigation; identity component.
- Founder role removed from employment; frameworks presented as independent IP.
- Approval semantics tightened (see `CONTENT_MODEL.md`): nothing is approved for the website yet.
