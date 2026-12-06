# CLAUDE.md

Personal professional platform of Olga Manuilova (Astro static site, GitHub Pages). Read `README.md` and `docs/` first.

## Rules
- Never invent facts, companies, roles, dates or stories. Every entry has `source` and `gaps`; content lives in `src/content/`, not in components.
- Statuses: DRAFT, VERIFIED (matches a source), REVIEWED (owner read it), APPROVED (owner approved it for the website), PUBLISHED, ARCHIVED.
  A CV or LinkedIn source is VERIFIED, never APPROVED. Never set APPROVED without the owner's explicit words in chat.
- Public build shows only APPROVED and PUBLISHED; while `identityStatus` is not approved it is a holding page without the name.
- Never publish proprietary detail of the private editions (Agentic QA Enterprise, Agentic SDLC Enterprise, Assured
  Autonomy method and toolkit), private repository names or links, e-mail addresses, phone numbers or client names.
- Never claim certification or regulatory compliance; UAE mappings are "desk mapping".
- Framework name is **Assured Autonomy** (owner decision D-002). Positioning: "VP-Level Quality Engineering & AI
  Transformation Executive" (brief v3, D-031); never "technology executive" or generic leader titles.
- Two private previews: `npm run build:preview` (review notes) and `npm run build:clean` (visitor view). Review notes are
  rendered only in review mode, never hidden with CSS. Colours and type come only from the owner's brand guide (docs/DESIGN_SYSTEM.md); never invent a palette. The mark is a proposal (D-028).
- Never push to main, never merge, never run the deploy workflow, never make the repository public, never buy a domain
  or change DNS. Changes go as pull requests; the owner merges.
- Tests are never weakened. Run `npm run verify` after the last edit and before pushing; it regenerates `docs/CONTENT_INVENTORY.md`.
- New pages use `u()` for every internal link, so the base path and a future custom domain keep working.
