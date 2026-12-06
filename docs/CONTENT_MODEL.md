# Content model (v2)

## Approval semantics
| Status | Meaning | Public build | Preview label |
|---|---|---|---|
| `DRAFT` | Editorial draft: written for the site, not yet matched to a source or reviewed by the owner | Hidden | Editorial draft |
| `VERIFIED` | Source verified: matches an owner document (CV v4, LinkedIn, a public repository) | Hidden | Source verified |
| `REVIEWED` | Owner reviewed: the owner has read it; publication not yet approved | Hidden | Owner reviewed |
| `APPROVED` | Explicitly approved by the owner **for website publication** | Shown | — |
| `PUBLISHED` | Approved and live | Shown | — |
| `ARCHIVED` | Withdrawn | Never | — |

Builds: **public** (APPROVED and PUBLISHED only), **review** preview (`PREVIEW=review`: everything except ARCHIVED, with
status labels, open questions and sources) and **clean** preview (`PREVIEW=clean`: the same content as the visitor would
see it, no review notes; entries marked `placeholder: true` are left out). Both previews are private and never deployed;
review notes are not rendered in clean or public builds (not hidden with CSS).

A statement taken from the CV or LinkedIn is `VERIFIED`, not `APPROVED`. Only the owner's explicit approval, recorded in
the pull request that changes the status, makes content public. The site identity (`identityStatus` in
`src/data/site.ts`) is approved separately: until it is, the public build is a neutral holding page without the name.

## Provenance
Every entry has `status`, `source` (where the fact comes from) and `gaps` (open questions:
`need`, `evidence`, `missing`, `owner`). `npm run inventory` turns them into `docs/CONTENT_INVENTORY.md`.
The preview build shows each gap in an "Owner input needed" box next to the content.

## Collections (`src/content.config.ts`)
| Collection | Where | Holds |
|---|---|---|
| `hero` (`hero.yaml`) | Home | Executive identity, focus, credentials line, statement |
| `metrics` (`metrics.yaml`) | Home, Profile | Executive metrics, each with its exact scope |
| `achievements` (`achievements.yaml`) | Home, Profile, career cases | Leadership achievements tied to a career entry and scope |
| `profile` | Home, Executive Profile, Work With Me | Narrative sections (biography, identity, philosophy, international career, banking, IP, education, publications) |
| `career` | Career & Impact, `/career/<id>/` | Career entries and transformation cases: organization, industry, verified role, dates, location, context, mandate, scale, complexity, responsibilities, initiatives, operating model, domains, technology, governance, leadership, frameworks, confidentiality, narrative body |
| `banking` | AI-Native Banking | Sections typed as `experience`, `implemented`, `research`, `proposed`, `future` |
| `frameworks` | Frameworks | Executive problem, strategic relevance, business value, users, operating model, architecture, governance, capabilities, evidence, maturity, applications, public edition, proprietary edition, enquiry |
| `journey` | My Journey | Personal chapters; `sensitive` chapters need explicit approval |
| `books` | Books | Title, description, author statement, cover, status, essays, links. No manuscripts in git |
| `insights` | Insights | Publications: articles, videos, posts, talks |
| `resources`, `academy` | Resources, Academy | As in Phase 1, plus provenance |

Adding a career story, publication, programme or book is a new content file; no component changes.
