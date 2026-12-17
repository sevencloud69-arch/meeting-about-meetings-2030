// MEETING ABOUT MEETINGS — 2030 prediction. Mock-judge winner D, tightened:
// dropped "so" so the punchline lands as a second flat statement.
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "By 2030, my calendar AI cancels meetings that could've been emails. My boss now schedules meetings to discuss the cancellations.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} chars to entry.txt`);
