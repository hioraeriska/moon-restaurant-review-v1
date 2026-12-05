// Moon Restaurant Review — one sentence, served as entry.txt.
//
// The review itself lives in this file. The program's whole job is
// to carry it, untouched, into the grader's output folder.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Five stars for the Earthrise through the window, one for the regolith in the risotto, and the waiter — who moonwalks away mid-order — still expects a tip.";

function destination(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function serve(): void {
  const folder = destination();
  const filePath = join(folder, "entry.txt");
  mkdirSync(folder, { recursive: true });
  writeFileSync(filePath, sentence, "utf8");
  const plated = readFileSync(filePath, "utf8");
  if (plated !== sentence) {
    throw new Error("review changed on the way to the table");
  }
  console.log(`served ${filePath} (${sentence.length} characters)`);
}

serve();
