import { access, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const requiredFiles = [
  "dist/qb-design-system.css",
  "dist/qb-design-system.min.css",
  "showcase/index.html",
  "src/index.css",
];

for (const file of requiredFiles) {
  await access(join(root, file));
}

const css = await readFile(join(root, "dist/qb-design-system.css"), "utf8");
for (const token of ["--qb-background", "--qb-text", "--qb-accent", ".qb-button", ".qb-card", ".qb-app"]) {
  if (!css.includes(token)) {
    throw new Error(`Build output is missing expected selector or token: ${token}`);
  }
}

console.log("Design system build and showcase files are present.");
