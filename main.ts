// The Microwave's Best Excuse — make.fun bounty entry.
// https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488
//
// The program writes one line (at most 280 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt):
// the excuse the microwave offers when the food comes out cold but
// the plate has been turning the whole time.
//
// Deterministic by design: no network, no randomness, no wall clock,
// no model calls. The same line is written on every run, so the two
// production runs grade byte for byte identically.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, in the microwave's own voice. The joke turns on one
// specific detail (the magnetron retired) and one deadpan twist
// (calling the empty spin "ambiance"): a straight face beats a
// generic complaint about being tired, and the line is short enough
// to repeat out loud in a kitchen.
const LINE =
  "My magnetron retired without notice, so now I just spin the plate and call it ambiance.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  console.error(`entry line must be 1-280 non-blank characters, got ${LINE.length}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${join(outputDir, "entry.txt")}`);
