# Component reference

Components are opt-in classes; HTML remains semantic and framework independent. Prefixes use `qb-`. See `showcase/index.html` for a runnable visual reference.

## Buttons

Use a native `<button>` for actions and an `<a>` for navigation. Variants: `.qb-button--primary`, `.qb-button--quiet`, and `.qb-button--small`. Native `disabled` is styled. For a non-button element, `aria-disabled="true"` also communicates a disabled appearance, but the application must prevent activation.

```html
<button class="qb-button qb-button--primary" type="button">Save changes</button>
<a class="qb-button" href="/projects">Cancel</a>
```

## Cards, badges, statuses

`.qb-card` supplies a bordered surface; optional sub-elements are `.qb-card__header`, `.qb-card__title`, and `.qb-card__description`. `.qb-badge` is neutral. Add `.qb-status--success`, `--warning`, or `--danger` to `.qb-status` for a state indicator.

## Tables

Wrap `.qb-table` in `.qb-table-wrap` for horizontal overflow on narrow screens. Use `<caption>`, `<th scope="col">`, and meaningful row headers where appropriate.

## Forms

`.qb-field` groups a visible label, a native `.qb-input`, `.qb-select`, or `.qb-textarea`, and optional hint/error text. Use actual `<label>` elements or matching `for`/`id`; add `aria-describedby` to connect hint or error IDs. Set `aria-invalid="true"` when validation fails. `.qb-check` aligns a checkbox or radio control with its label.

## Navigation

`.qb-nav` lays out a brand and links. Place `.qb-nav__links` on a list, and mark the active link using `aria-current="page"`. Keep a meaningful accessible label on the navigation landmark.

## Alerts and utility states

`.qb-alert` can be combined with `--info`, `--success`, `--warning`, or `--danger`; provide appropriate semantics such as `role="status"` for a polite update or `role="alert"` for urgent content. `.qb-muted`, `.qb-eyebrow`, `.qb-label`, `.qb-mono`, `.qb-divider`, and `.qb-sr-only` provide common text and decorative utilities.

## States

Focus is visible, links and buttons have restrained hover feedback, and disabled buttons cannot be activated natively. Convey state in text or accessible names as well as color. Respect native keyboard behavior instead of replacing controls with non-semantic elements.
