import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const sourceFiles = [
  "src/tokens.css",
  "src/foundations.css",
  "src/themes.css",
  "src/components.css",
  "src/layouts.css",
];
const banner = "/* QB Design System | MIT License | https://github.com/qb-design-system */";
const css = [
  banner,
  ...await Promise.all(sourceFiles.map((file) => readFile(join(root, file), "utf8"))),
].join("\n\n");
const dist = join(root, "dist");

await mkdir(dist, { recursive: true });
await writeFile(join(dist, "qb-design-system.css"), css);

const minified = css
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\s+/g, " ")
  .replace(/\s*([{}:;,>])\s*/g, "$1")
  .trim();
await writeFile(join(dist, "qb-design-system.min.css"), `${minified}\n`);

console.log(`Built ${sourceFiles.length} CSS files into dist/.`);
