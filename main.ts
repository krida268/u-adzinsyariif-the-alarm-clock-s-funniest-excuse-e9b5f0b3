// The Alarm Clock's Funniest Excuse — make.fun entry (revised after round 1)
// Writes one line (<=100 chars) to /output/entry.txt: the excuse an alarm
// clock gives its owner for failing to wake them. Revision: set ten
// minutes fast for years, the clock learned the owner's dishonesty about
// time and finally lied back — the pun lands on the final words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const line =
  "You set me ten minutes fast for years. I finally started lying back.";

if ([...line].length > 100) throw new Error("entry exceeds the 100-character gate");

writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
