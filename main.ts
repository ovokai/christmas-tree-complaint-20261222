// The Christmas Tree's Complaint on Christmas Morning
// One line, spoken by the tree itself, written to entry.txt in the output dir.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Three weeks I've held a crooked star, an empty water bowl and the cat's favorite nap branch — and at 6 a.m. I'm still the only one in this house who doesn't get a present.";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

// The gate accepts 1..200 characters of non-blank text; fail loudly rather
// than ever writing an entry that would score 0.
if (line.trim().length < 1 || line.length > 200) {
  throw new Error(`entry line must be 1-200 chars, got ${line.length}`);
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(`wrote entry.txt (${line.length} chars) to ${outDir}`);
