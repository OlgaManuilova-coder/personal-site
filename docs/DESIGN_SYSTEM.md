# Design system (v3, PROVISIONAL)

Light-first editorial direction (brief v3 §8). **Not an approved brand palette**: to be reviewed against the owner's
LinkedIn banner and photography. Automatic dark mode is disabled. Gold is no longer a default accent.

## Tokens (`src/styles/tokens.css`)
| Token | Value | Use |
|---|---|---|
| `--c-paper` | #FAF8F5 | Page background (warm off-white) |
| `--c-white` | #FFFFFF | Cards, raised surfaces |
| `--c-stone` | #F1EEE8 | Quiet feature band (replaces solid navy bands) |
| `--c-line` | #E2DDD5 | Hairlines |
| `--c-ink` | #1D2126 | Headings, primary button, section rules |
| `--c-body` | #474C54 | Body text |
| `--c-mute` | #5D626A | Labels, meta (AA on paper and stone) |
| `--c-blue` | #2B4766 | Restrained structural accent (links, specialization line) |
Legacy names (`--c-navy`, `--c-gold`, `--c-mist` …) are remapped to these values so components did not need rewriting.

## Typography
- Headings and the name: **Source Serif 4** (variable, self-hosted via `@fontsource-variable/source-serif-4`; added in v3
  for an editorial voice, no third-party requests).
- Body and interface: **Inter** (variable, self-hosted).
- Scale: 13 px labels (tracked uppercase), 17 px body, serif display up to 68 px for the name.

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
