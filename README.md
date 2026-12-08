# QB Design System

A lightweight, framework-independent CSS design system for warm editorial interfaces. It packages the visual language used in the QB portfolio and Silicon Roulette as reusable tokens, foundations, components, and responsive layouts.

## Principles

- Warm paper (`#f3f0e8`), near-navy ink (`#17233c`), muted slate, and a restrained wine accent (`#7a3045`).
- Newsreader display typography, Space Grotesk UI text, and mono labels.
- Square or low-radius surfaces, thin warm borders, and restrained transitions.
- Semantic HTML, visible keyboard focus, and reduced-motion support.
- No runtime framework or build dependencies.

## Quick start

Build the distributable CSS with Node.js 18 or newer:

```sh
npm run build
```

This writes `dist/qb-design-system.css` and a compact `dist/qb-design-system.min.css`. Use the stylesheet from a static site:

```html
<link rel="stylesheet" href="/vendor/qb-design-system.css">
```

Or import it into a bundler:

```css
@import "qb-design-system";
```

If using the source files directly, import `src/index.css`. The generated `dist/` files are self-contained and do not require access to this repository at runtime.

See [the showcase](showcase/index.html), [design foundations](DESIGN.md), [component reference](COMPONENTS.md), and [integration guide](INTEGRATION.md).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run build` | Concatenate the CSS sources and write readable and compact distributions. |
| `npm run check` | Verify distributables, key tokens/components, and showcase files. |
| `npm test` | Build and run the checks. |

## License

MIT. See [LICENSE](LICENSE).
