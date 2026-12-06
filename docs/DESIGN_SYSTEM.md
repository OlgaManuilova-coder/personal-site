# Design system

From the owner's personal brand: executive, calm, navy-led, with a restrained gold accent.

| Token | Value | Use |
|---|---|---|
| `--c-navy` | #082B59 | Hero and dark bands, monogram |
| `--c-blue` | #174D86 | Links, accents |
| `--c-steel` | #6E94C3 | Secondary accents |
| `--c-pale` | #E8F0F8 | Soft panels |
| `--c-paper` | #F8FAFC | Alternate section background |
| `--c-gold` | #D6A24A | Primary button, rules, focus ring, list markers. Accent only |
| `--c-mist` | #B9CCE3 | Body text on navy |

- **Type**: Inter variable; scale `--fs-xs` 13px to `--fs-2xl` clamp(32–52px); body 17px, line height 1.6.
- **Spacing**: `--space-1`…`--space-9` (4px to 96px). Container 1200px; side gutter `max(5vw, 16px)`.
- **Components**: header with native disclosure menu below 960px; footer; card; button (primary gold, ghost);
  tag; framework map (HTML, not an image, so text reflows); framework card; video with poster; portrait or monogram
  placeholder; draft flag (preview only).
- **Accessibility**: focus ring in gold, skip link, one `h1` per page, 44px tap targets, `prefers-reduced-motion`
  respected, dark colour scheme supported and checked by axe.
- Change the brand in `src/styles/tokens.css`; components use only tokens.
