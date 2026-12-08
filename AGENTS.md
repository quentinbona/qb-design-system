# Contributor guidance

- Keep this repository independent. Do not add runtime references to sibling application or portfolio repositories.
- Treat `src/` as the source of truth. Update the generated `dist/` files with `npm run build`; never hand-edit generated CSS.
- Keep the package framework independent and dependency-free. The build, check, and vendor scripts use Node.js built-ins only.
- Preserve the warm editorial palette, Newsreader/Space Grotesk/mono typography roles, low-radius surfaces, thin borders, measured motion, and accessible focus states.
- Prefer semantic HTML, native controls, and reusable CSS custom properties. New states need non-color cues and keyboard support.
- Update relevant documentation and `CHANGELOG.md` when changing public tokens, components, build behavior, or integration.
- Validate changes with `npm test`. Inspect the showcase in a browser when visual behavior changes; do not add fabricated screenshots.
- Do not commit generated work or unrelated files without explicit direction.
