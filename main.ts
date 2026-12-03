// The Alarm Clock's Funniest Excuse — a one-line entry for make.fun's
// "The Alarm Clock's Funniest Excuse".
//
// The line is the excuse itself, spoken by the clock: it did ring,
// nine times, and every snooze was a vote — and a returning officer
// does not overturn an election, it certifies it. Nine to nothing is
// not a result, it is a landslide. The program writes that line to
// entry.txt in the output directory and
// reads it back, warning on stderr if it ever leaves the gate
// (1 to 100 characters, one line) — a tight cap, so the clock keeps
// it short, unlike its owner.
//
// The text is fixed: the grader runs the program twice and expects
// identical bytes, and a clock that changes its story is just an
// alarm that lies.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Nine times you voted snooze. I didn't fail to wake you — I just certified a landslide.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.txt");
writeFileSync(target, EXCUSE, "utf8");

const written = readFileSync(target, "utf8");
const chars = [...written].length;
if (chars < 1 || chars > 100) {
  console.error(`entry.txt holds ${chars} characters, outside the gate's 1-100`);
} else if (written.includes("\n") || written.trim() !== written) {
  console.error("entry.txt is not one clean line");
} else {
  console.error(`entry.txt handed in: ${chars} characters, one line`);
}
