import { copyFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = dirname(dirname(fileURLToPath(import.meta.url)));
const outputFlag = process.argv.indexOf("--to");
const destination = outputFlag === -1 ? "public/vendor" : process.argv[outputFlag + 1];

if (!destination || destination.startsWith("--")) {
  throw new Error("Usage: node scripts/vendor-css.mjs [--to relative/output/directory]");
}

const destinationDirectory = resolve(process.cwd(), destination);
await mkdir(destinationDirectory, { recursive: true });
await copyFile(
  resolve(packageRoot, "dist/qb-design-system.css"),
  resolve(destinationDirectory, "qb-design-system.css"),
);
console.log(`Vendored stylesheet into ${destinationDirectory}`);
