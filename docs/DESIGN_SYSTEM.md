# Design system (v3.1)

Source: the owner's brand guide **"Olga Personal Brand Visual System"** (palette, typography, visual language).
Light-first: off-white and pale-blue backgrounds, large deep-navy headings, steel and pale blue for structure, warm gold
only as a small accent. Sans-serif only. No automatic dark mode.

## Tokens (`src/styles/tokens.css`)
| Token | Value | Brand guide role |
|---|---|---|
| `--c-navy` | #082B59 | Deep navy: titles, primary messages, strong structure, primary button |
| `--c-blue` | #174D86 | Executive blue: professional title, links |
| `--c-steel` | #6E94C3 | Steel blue: thin rules, separators, focus ring |
| `--c-pale` | #E8F0F8 | Pale blue: feature bands, grouping |
| `--c-paper` | #F8FAFC | Off-white: page background |
| `--c-white` | #FFFFFF | Cards |
| `--c-gold` | #D6A24A | Warm gold: short rules and connectors only |
| `--c-body` | #34495F | Dark blue-grey body text (guide: "dark navy or dark blue-grey"); derived |
| `--c-mute` | #4A5D75 | Labels and meta; derived, AA on off-white and pale blue |
| `--c-line` | #D3DEEB | Hairlines; derived from pale and steel blue |

## Typography
Inter (variable, self-hosted) for everything: bold deep-navy headlines, regular body in dark blue-grey. No serif or
decorative fonts (brand guide). The serif tried in v3.0 was removed.

## Personal mark (PROPOSAL, D-028)
A fine-line **O** and **M** on one baseline (`src/components/Mark.astro`, `public/favicon.svg`). No QA, AI, employer or
landmark symbols; works at favicon size and on covers. Used in header, footer, framework and publication bylines and
book pages through `Identity.astro`. Not final until the owner approves it.

## Photographic hero (`src/components/Hero.astro`)
- Configured in `site.heroImage` (desktop and mobile crops, `object-position`); files in `media/hero/`, listed in
  `src/data/media.ts` with their own status, copied only when visible. Not committed until approved.
- Desktop: photograph full-bleed; a light scrim covers only the text side (≈ 0–60 %), the architecture stays visible.
- Mobile: the photograph sits above the text in its own crop; no text is placed over the image.
- Without a photograph or portrait: a two-column typographic composition; no frame, no placeholder.
- Portrait (when approved): right column, bottom-aligned, no card or frame.

## Editorial layouts
Section heads with a fine ink rule and a right-aligned link; metrics with hairline tops; ruled lists instead of card
grids (areas of work, frameworks, publications, resources); one stone band for AI-Native Banking and one for
engagement; career case pages and banking pages keep the v2 structure on the new tokens.
