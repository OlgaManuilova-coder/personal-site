# CLAUDE.md

Personal professional platform of Olga Manuilova (Astro static site, GitHub Pages). Read `README.md` and `docs/` first.

## Rules
- Never invent facts. Every profile fact has a source; provisional copy stays `REVIEW` until the owner approves it.
- Public build shows only `APPROVED` and `PUBLISHED`. Never change a status to `APPROVED` without the owner's words in chat.
- Never publish proprietary detail of the private editions (Agentic QA Enterprise, Agentic SDLC Enterprise, Assured
  Autonomy method and toolkit), private repository names or links, e-mail addresses, phone numbers or client names.
- Never claim certification or regulatory compliance; UAE mappings are "desk mapping".
- Framework name on the site is **Assured Autonomy**; the spec says "Assurance Autonomy". Decision D-002 waits for
  the owner and blocks the first public release.
- Never push to main, never merge, never run the deploy workflow, never make the repository public, never buy a domain
  or change DNS. Changes go as pull requests; the owner merges.
- Tests are never weakened. Run `npm run verify` after the last edit and before pushing.
- New pages use `u()` for every internal link, so the base path and a future custom domain keep working.
