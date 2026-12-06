# Content model

## Lifecycle
`DRAFT` (being written) → `REVIEW` (written, waiting for the owner) → `APPROVED` (the owner agreed to it, or the
owner has already published it herself: LinkedIn profile, CV v4, her public repositories; the `source` field says which) → `PUBLISHED`
(approved and live; treated like APPROVED) → `ARCHIVED` (never shown). Public build: APPROVED and PUBLISHED.
Preview build: also DRAFT and REVIEW, with a visible label and `noindex`.

## Collections (`src/content.config.ts`)
- **frameworks**: title, order, status, tagline, summary, problem, audience[], publication, principles[],
  capabilities[], facts[{value,label}], editions[{name, access Public|Private|Not published, description, url?}],
  video?, related[], version?, updated?, source.
- **resources**: title, status, summary, category, targetAudience[], difficulty?, format, accessType
  (Free|Paid|Preview|Enquiry|Coming Soon), price?/currency? (never rendered in Phase 1), version?, dates?, author,
  downloadUrl?, externalUrl?, relatedFrameworks[], featured, source.
- **academy**: title, status, summary, programType?, targetAudience[], topics[], enrollmentStatus, relatedFrameworks[], source.
- **insights**: title, status, summary, contentType, author, publishedDate, category, tags[], video?, externalUrl?,
  featured, relatedFrameworks[], source.

## Profile data (`src/data/site.ts`)
Hero variants, metrics, expertise, problems, principle, achievements, career, education, story. Each with status
and source. `features.portrait` and `features.cvDownload` switch the photo and CV on once approved.

## Rule
`source` is mandatory: it says where a fact comes from, so the owner can check it. No source, no fact.

## Phase 1 approval basis
No item was approved in chat for the website. Items marked APPROVED repeat what the owner has already published
herself (sources in each `source` field). The owner confirms them as a whole before the first public release
(`CONTENT_BACKLOG.md`, item 0).
