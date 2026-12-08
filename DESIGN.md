# Design foundations

## Visual direction

The system favors a warm, calm, editorial character over glossy or overly rounded UI. Keep contrast clear, accent color deliberate, decoration quiet, and hierarchy legible. Use generous whitespace around important content; compact mono metadata can create useful structure without competing with headings.

## Color

Primitive palette values live in `src/tokens.css`; semantic roles are aliased from them so themes can remap roles without changing component selectors.

| Role | Default | Token |
| --- | --- | --- |
| Page background | `#f3f0e8` | `--qb-background` |
| Surface | `#faf8f2` | `--qb-surface` |
| Muted surface | `#ede9df` | `--qb-surface-muted` |
| Primary text | `#17233c` | `--qb-text` |
| Secondary text | `#626879` | `--qb-text-muted` |
| Border | `#cbc5b8` | `--qb-border` |
| Wine accent | `#7a3045` | `--qb-accent` |
| Accent tint | `#e7d8dc` | `--qb-accent-soft` |

Use semantic status colors for success, warning, and error states; do not rely on color alone to communicate status. Add an icon, label, or other textual cue.

### Themes and backgrounds

The default and `[data-qb-theme="light"]` selectors use the warm light palette. Apply `data-qb-theme="dark"` to the document or a subtree to switch semantic colors:

```html
<main data-qb-theme="dark">...</main>
```

`data-qb-background="paper|surface|muted|wine"` sets a surface treatment. Theme tokens are scoped, so nested themed sections are supported. Verify text and control contrast when introducing custom theme values.

## Typography

- **Display and headings:** Newsreader, with Georgia fallback.
- **Interface and body:** Space Grotesk, with Arial fallback.
- **Metadata and code:** system monospace stack.

Use the provided `--qb-text-*` scale; `--qb-text-3xl` scales with viewport width. Font loading uses Google Fonts when online; system fallbacks keep the interface readable offline. Self-host the fonts if a product requires a fully offline font source.

## Spacing, shape, and motion

Spacing uses a consistent quarter-rem rhythm (`--qb-space-1` through `--qb-space-20`). Prefer spacing tokens over arbitrary values. Default radius is zero; small radius tokens are available for cases where a slight softening is needed. Borders are thin and warm rather than high-contrast dividers.

Motion is limited to short color, border, and slight position changes. The system honors `prefers-reduced-motion` by removing transitions and animations and disabling smooth scrolling.

## Accessibility

Use semantic landmarks and native controls. Keep the provided visible `:focus-visible` outline; do not remove it. Pair required-field and validation messages with their controls using labels and `aria-describedby`, and use `aria-invalid="true"` for invalid inputs. Ensure focus remains visible on custom surfaces and maintain sufficient contrast when overriding semantic tokens.
