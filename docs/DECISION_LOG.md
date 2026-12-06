# Decision log

| ID | Decision | Why | Owner approval |
|---|---|---|---|
| D-001 | Astro static site on GitHub Pages | Free hosting, no server, fast, content in Markdown | Brief v1 |
| D-002 | Framework named **Assured Autonomy** | Owner decision, 6 Dec 2026 | Owner, in chat |
| D-003 | Name on the site: Olga Manuilova | Briefs v1 and v2 | Identity approval needed (A1) |
| D-005 | Media outside `public/`, copied only when visible | Unapproved videos cannot leak into a build | — |
| D-006 | Sections with no visible content are not built and not linked | No empty pages; nothing unapproved in public | — |
| D-007 | No e-mail, phone or form; contact routes need approval | No personal data without approval | Needed (A4) |
| D-008 | Repository private; deploy manual, `main` only, typed confirmation | Publishing is the owner's decision | Brief |
| D-009 | No analytics, cookies, payments or third-party scripts | Each needs owner approval | Brief |
| D-010 | Monogram until a portrait is approved | No unapproved personal images | — |
| D-011 | Private editions described by capability only | Protect proprietary IP | Brief |
| D-012 | Unapproved media files are not committed to git | The repository may become public | — |
| D-013 | Private names checked from a git-ignored list or CI secret | The repository may become public | — |
| D-014 | v2 approval semantics: DRAFT, VERIFIED, REVIEWED, APPROVED, PUBLISHED, ARCHIVED; everything from the CV is VERIFIED, nothing APPROVED | Brief v2 §19: a CV or LinkedIn source is not website approval | — |
| D-015 | Until the identity is approved, the public build is a neutral holding page with no name | Brief v2 §19: no unapproved personal content in public | — |
| D-016 | "Founder, Agentic Quality Frameworks" removed from employment; frameworks shown as independent IP ("Author & Architect") | Brief v2 §3: no unconfirmed company or founder role | — |
| D-017 | Deutsche Bank, Grape City, RURU and Lime Trading are separate entries; undated roles say "dates to be confirmed" rather than guessing an order | Brief v2 §9, §11; CV gives no per-role dates | — |
| D-018 | Navigation grouped: Profile ▾, AI-Native Banking, Frameworks, Knowledge ▾, Work With Me | Ten sections without crowding | — |
| D-019 | JSON-LD uses `hasOccupation` and no `jobTitle` / `worksFor` | No implied current employment | — |
| D-020 | AI-Native Banking sections are typed (experience, implemented, research, proposed, future) and labelled | Brief v2 §12: keep claims distinct | — |
| D-021 | Virto agent counts are labelled as engagement-specific | Not to be confused with the framework portfolio | — |
| D-022 | Content gaps live with the content (`gaps`) and are shown in preview; inventory generated | One source of truth for missing information | — |
| D-023 | Small gold text on light backgrounds uses `--c-gold-ink` | WCAG AA contrast | — |
| D-024 | Positioning line is **VP-Level Quality Engineering & AI Transformation**; "technology executive" removed everywhere | Owner decision, 6 Dec 2026 | Owner, in chat |
| D-025 | Employer in the hero: **Freedom Broker** (Freedom Holding Corp., Nasdaq) | Owner decision, 6 Dec 2026 | Owner, in chat |
| D-026 | ~~Dubai skyline line art in the hero~~ Withdrawn in v3: brief forbids fictional buildings; real photograph only | Brief v3 §3 | — |
| D-027 | ~~Invented light palette (graphite, stone)~~ Replaced in v3.1: tokens taken from the owner's brand guide, light-first, gold only as small accent, dark mode disabled | Brand guide; brief v3 §8 | Owner, in chat (6 Dec) |
| D-028 | Personal mark: fine-line O + M (proposal) | Brief v3 §9 | **Needed** |
| D-029 | ~~Source Serif 4~~ Removed in v3.1: brand guide requires sans-serif only | Brand guide | — |
| D-030 | Photographic hero driven by configuration; nothing shown until an authorised photograph is supplied | Brief v3 §3 | Photo needed |
| D-031 | Positioning: "VP-Level Quality Engineering & AI Transformation Executive"; hero copy per brief v3 §6 | Brief v3 §5–6 | Copy approval needed |
| D-032 | Two private previews: `review` (labels, open questions) and `clean` (visitor experience). Review notes are not rendered in clean or public builds; placeholder templates appear only in review | Brief v3 §12 | — |
| D-033 | Home order per brief v3 §10; "Four pillars" replaced by "Areas of work" as a ruled list | Brief v3 §7, §10 | — |
| D-034 | Owner rejected the v3.0 look (beige, stone, serif). No further global redesign without owner material | Owner, 6 Dec 2026 | Owner, in chat |
| D-035 | No decorative gold anywhere (former gold accents use steel blue) | Owner, 6 Dec 2026 | Owner, in chat |
| D-036 | Home hero: **Concept A**, continuity with the LinkedIn banner (Dubai photo on the left fading into white, name in uppercase, blue rule with a dot, dotted pattern, navy corner) | Owner chose A from three concepts, 6 Dec 2026 | Owner, in chat |
| D-037 | Headings in Poppins (matched to the banner lettering), body in Inter; cool white and pale-blue backgrounds from the brand guide | Brand guide; banner | Provisional until the full page is reviewed |
| D-038 | No portrait in the home hero; the banner keeps the Dubai photograph only | Owner, 6 Dec 2026 | Owner, in chat |
| D-039 | Employer shown as **Deutsche Bank** (engagement through Luxoft is not mentioned) | Owner, 6 Dec 2026 | Owner, in chat |
| D-040 | Roles without per-role dates (2005–2016) show no dates to visitors; the review build flags them | No per-role dates in CV v3/v4 | — |
| D-041 | Repository is `personal-site`; base path `/personal-site` | Owner created the repository, 6 Dec 2026 | Owner |
| D-042 | Online preview on GitHub Pages: the clean build (unapproved content, noindex, no review notes) may be deployed for the owner's own reading; link not shared | Owner, 6 Dec 2026 | Owner, in chat |
| D-043 | Hero images (owner-generated, rights confirmed) are committed; videos and portrait stay out of git | Repository is public | — |
