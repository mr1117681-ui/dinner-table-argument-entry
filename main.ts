// Dinner Table Argument Line — entry program.
//
// Writes a single sharp, funny sentence arguing an unpopular food opinion
// to <MAKEFUN_OUTPUT_DIR>/entry.txt. Fully deterministic: no network, no
// clock, no randomness, no external files. The line is a constant.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line (20 words, 99 characters, one sentence):
//   Cereal is soup for people who gave up, and milk is just the broth
//   they were too lazy to heat.
const LINE =
  "Cereal is soup for people who gave up, and milk is just the broth they were too lazy to heat.";

// Gate self-check: the sealed scorer requires UTF-8 text of 1 to 180
// characters, not only white space, a single line, and the brief asks for
// at most 25 words. Fail loudly instead of writing an invalid entry.
if (
  LINE.length < 1 ||
  LINE.length > 180 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n") ||
  LINE.trim().split(/\s+/).length > 25
) {
  throw new Error("entry line violates the gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
