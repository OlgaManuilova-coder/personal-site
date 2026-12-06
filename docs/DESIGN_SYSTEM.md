# Design system (provisional until the brand direction is approved)

## Tokens (`src/styles/tokens.css`)
| Token | Value | Use |
|---|---|---|
| `--c-navy` | #082B59 | Hero and dark bands, monogram |
| `--c-blue` | #174D86 | Links, accents |
| `--c-steel` | #6E94C3 | Secondary accents |
| `--c-pale` | #E8F0F8 | Soft panels, architecture blocks |
| `--c-paper` | #F8FAFC | Alternate sections |
| `--c-gold` | #D6A24A | Primary button, rules, accents on dark |
| `--c-gold-ink` | #8A5A0F | Small gold text on light backgrounds (AA) |
| `--c-mist` | #B9CCE3 | Text on navy |
Inter variable, self-hosted; type scale 13px to clamp(32–68px); spacing 4px to 96px; container 1200px.

## Identity component (`src/components/Identity.astro`)
One source for the personal identity: name, OM monogram (with a gold rule), "Dubai · Global", executive positioning,
portrait (or monogram placeholder) and author line. Variants: `header`, `hero`, `footer`, `byline` (frameworks,
publications, books). No employer name. The social preview image uses the same identity (`media/brand/og.png`).

## Editorial layouts
- **Split**: sticky section heading left, narrative right (profile, cases, banking).
- **Facts row**: executive metrics with gold top rule.
- **Pillars**: numbered columns.
- **Timeline**: period and place left, organization, role, industry, summary, scale chips right.
- **Case page**: dark header, scale strip, context, transformation narrative, numbered initiatives, operating model band,
  outcomes, domains and technology chips, confidentiality.
- **Evolution**: five-step sequence (horizontal on desktop, vertical on mobile).
- **Framework map**, **architecture blocks**, **chapters** (My Journey), **book** (cover and text).
- Preview-only: status labels (draft, verified, reviewed) and "Owner input needed" boxes.
