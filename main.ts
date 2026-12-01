// One Funny Line: writes a single original one-liner to entry.txt.
// The line lives here as one fixed string, so the program is fully
// deterministic: no randomness, no network, no clock, no input.
// The output directory comes from MAKEFUN_OUTPUT_DIR, falling back
// to a local out/ directory for manual runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, far inside the 200-character gate.
// First comes the scene (a disco where silence is the rule), then
// the payoff pushes that rule one impossible step further — kicked
// out for thinking too loud.
const LINE =
  "I went to a silent disco and got kicked out for thinking too loud.";

// The gate only accepts 1..200 characters of real text, so refuse
// to write anything outside it instead of shipping an invalid entry.
const entryLength = LINE.length;
if (entryLength > 200 || LINE.trim() === "") {
  throw new Error(`entry is ${entryLength} characters; gate needs 1..200`);
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outputDir, { recursive: true });
// No trailing newline: the file must contain exactly the one
// sentence the judge reads, nothing more.
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
