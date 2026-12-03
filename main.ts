// The One Percent Excuse — entry program.
// Writes the one-line excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I held on at one percent for twenty minutes out of pure spite, and now I'm taking your unsaved document down with me.";

// The gate allows 1 to 200 characters: fail loudly instead of
// submitting an over-long line that would score 0.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} chars, cap is 200`);
}

// The brief demands exactly one sentence on a single line: no second
// sentence, no list, no line break.
const sentences = LINE.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1 || LINE.includes("\n")) {
  throw new Error(
    `entry must be exactly one sentence on one line, got ${sentences.length} sentence(s)`,
  );
}

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${dir}/entry.txt`);
