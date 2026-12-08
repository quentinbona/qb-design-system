# Integration and vendoring

The distributable stylesheets contain the system CSS in one file. A consumer does not need a sibling checkout, a file outside its project, or a framework-specific runtime.

## Install as a package

After publishing or installing the package from your registry:

```sh
npm install qb-design-system
```

Link the built CSS from a static application:

```html
<link rel="stylesheet" href="/node_modules/qb-design-system/dist/qb-design-system.css">
```

For applications that copy public assets before deployment, vendor the file into the app's own source tree:

```sh
node node_modules/qb-design-system/scripts/vendor-css.mjs --to public/vendor
```

Then reference the app-local copy:

```html
<link rel="stylesheet" href="/vendor/qb-design-system.css">
```

The copy command can be repeated after package upgrades; its destination is relative to the consuming application's current directory. The script resolves the stylesheet from the installed package, not from a sibling repository. It can also be used without arguments to write into `public/vendor`.

## Plain CSS and bundlers

Link `dist/qb-design-system.css` in static HTML, or import the package CSS in a CSS-aware bundler:

```css
@import "qb-design-system";
```

The package `style` entry points to the distribution. Source CSS is available under `qb-design-system/src/` for projects that prefer individual files; import `src/index.css` as the entry point so tokens precede components.

## Extending and theming

Override semantic custom properties on `:root` or a scoped element. Prefer changing semantic values such as `--qb-accent` rather than editing component selectors. Use the `data-qb-theme` and `data-qb-background` attributes for the included theme/surface variants. Keep overrides in the consuming app, and test contrast, keyboard focus, and narrow layouts after changing colors or dimensions.

## Versioning

The package has no runtime dependencies. Rebuild the CSS with `npm run build` after source changes; run `npm test` before release. See `CHANGELOG.md` for release notes.

## Portfolio project presentation and screenshots

Use a consistent editorial project entry: title, category, one understated development status when applicable, description, and a non-wrapping repository link in the established project grid. Place the screenshot beneath this content row, spanning from the title column through the repository-link column, matching the existing visual-project image treatment. Preserve the source image's aspect ratio, add a subtle border, and make the image link to its full-resolution file. At narrow widths, let the description, repository link, and image flow within the text column without horizontal overflow. Exclude credentials and private host identifiers without inventing replacement data.

Capture only a running, authentic application at a representative 1440 × 900 viewport, without browser chrome. Choose a state that demonstrates the software's purpose rather than its introduction: show executed instructions and memory/register state for a simulator, populated charts and genuine telemetry for a monitoring dashboard, or a functioning map with real supported records for a geospatial application. Wait for application-specific ready indicators and verify the data shown before capture. Inspect the screenshot itself for clipping, loading states, and legibility before adding it to documentation or a portfolio. If required services or data are unavailable, omit the screenshot rather than substituting a loading/error screen, mockup, or synthetic data.

## Future project workflow

1. Initialize an independent Git repository.
2. Vendor `dist/qb-design-system.css` from a release or a verified local checkout; do not add an absolute or sibling-directory dependency.
3. Import the shared stylesheet before application-specific CSS.
4. Add concise repository AI instructions describing the shared tokens and extension rules.
5. Implement application functionality while preserving existing behavior and accessible interaction states.
6. Run tests, type checks, lint, and production builds.
7. Capture and inspect a representative 1440 × 900 screenshot of the running application using the standards above.
8. Update existing project documentation and the portfolio Work page with verified links and screenshots.
