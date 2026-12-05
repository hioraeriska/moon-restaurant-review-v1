// One-Sentence Moon Restaurant Review — the entry is a single sentence.
// This program writes that sentence to the output folder as entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Five stars for the Earthrise through the window, one for the regolith in the risotto, and the waiter — who moonwalks away mid-order — still expects a tip.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, review, "utf8");
console.log(`wrote ${outPath} (${review.length} characters)`);
