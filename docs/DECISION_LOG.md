# Decision log

| ID | Decision | Why | Owner approval |
|---|---|---|---|
| D-001 | Astro static site on GitHub Pages | Free hosting, no server, fast, content in Markdown | Spec |
| D-002 | Framework named **Assured Autonomy**, not "Assurance Autonomy" | The owner's published name (LinkedIn, deck, video) | Needed |
| D-003 | Name on the site: **Olga Manuilova** | Spec title; public materials use Manuilova | Spec |
| D-004 | Provisional spec copy kept in REVIEW; approved LinkedIn copy shown meanwhile | No unapproved claims in public | Needed for item 1 of the backlog |
| D-005 | Media outside `public/`, copied only when approved | Unapproved videos cannot leak into a build | — |
| D-006 | Sections with no approved content are not built and not linked | No empty "coming soon" pages | — |
| D-007 | Contact through LinkedIn only; no e-mail, phone or form | No personal data published without approval | Needed |
| D-008 | Repository private; deploy workflow manual, `main` only, typed confirmation | Publishing is the owner's decision | Spec |
| D-009 | No analytics, cookies, payments or third-party scripts | Spec requires approval for each | Spec |
| D-010 | Portrait replaced by an "OM" monogram until a photo is approved | No unapproved personal images | — |
| D-011 | Private editions described by capability only, never by internals or repository | Protect proprietary IP | Spec |
| D-012 | Unapproved media files are not committed to git | The repository may become public; files enter git in the PR that approves them | — |
| D-013 | Private names (client, private repositories, names not for the site) are checked from a git-ignored list or a CI secret, never stored in git | The repository may become public | — |
