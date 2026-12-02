// The Alarm Clock's Funniest Excuse — make.fun entry
// Writes one line (<=100 chars) to /output/entry.txt: the excuse an alarm
// clock gives its owner for failing to wake them.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const line =
  "You hit snooze nine times. At some point I stopped being your alarm and became your accomplice.";

if ([...line].length > 100) throw new Error("entry exceeds the 100-character gate");

writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
