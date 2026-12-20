// One-line alarm clock review for the make.fun bounty.
// Writes entry.txt to $MAKEFUN_OUTPUT_DIR (or /output). No network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★★★★★ Snooze button worn smooth: at 6:30 it evicts me from sleep, then rents it back nine minutes at a time.";

// Gate: UTF-8 text of 1 to 140 characters, not only white space.
// Count Unicode code points, so the five stars count once each.
const charCount = [...review].length;
if (charCount < 1 || charCount > 140 || review.trim().length === 0) {
  throw new Error(`review fails gate: ${charCount} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
