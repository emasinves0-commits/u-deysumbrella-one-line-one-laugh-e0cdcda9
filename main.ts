import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one self-contained joke line. The gate in the RULES seals
// /output/entry.txt at 1-140 UTF-8 characters, so the program enforces the
// same bound locally and fails loudly instead of shipping an invalid entry.
const MAX_CHARS = 140;
const MIN_CHARS = 1;

const ENTRY =
  "I bought exactly 47 blueberries to see if the supermarket self-checkout scale would finally admit it has a serious gambling problem.";

const length = [...ENTRY].length;
if (length < MIN_CHARS || length > MAX_CHARS) {
  console.error(`Entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}.`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
