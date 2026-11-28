// news-image-20261128 — entry program.
// It copies the day's front-page image (entry.png, drawn for
// Saturday 28 November 2026) to the grader's output directory.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const outFile = join(outDir, "entry.png");
const src = new URL("./entry.png", import.meta.url);

// PNG magic: 89 50 4E 47 0D 0A 1A 0A — refuse to ship anything else.
const bytes = readFileSync(src);
const magic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (bytes.length < 8 || !magic.every((b, i) => bytes[i] === b)) {
  throw new Error("entry.png is not a PNG file");
}
if (bytes.length > 1048576) {
  throw new Error("entry.png is larger than 1 MiB");
}
// The gate also caps the picture at 1024 by 1024 pixels (IHDR: bytes 16-23).
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 cap`);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(src, outFile);
console.log(`wrote ${outFile} (${bytes.length} bytes)`);
