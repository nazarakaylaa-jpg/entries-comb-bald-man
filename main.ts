// Entry for the make.fun competition
// "Sell a Comb to a Bald Man in One Line"
// (slug: u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
//
// The program writes one sales line to <output>/entry.txt.
// The line sells something absurd to the person who needs it least:
// a megaphone to a mime. It is played dead straight — a real offer with
// a named product, a price and a nudge — and the laugh lands in the
// last few words, when the buyer who has nothing to say is promised
// an audience that can finally hear him say nothing, louder.
//
// The output and input directories come from the environment
// (MAKEFUN_OUTPUT_DIR / MAKEFUN_INPUT_DIR) and fall back to
// /output and /input, the paths the harness mounts.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. One line, no link, well inside the 199-character cap.
const ENTRY =
  "Mime, your silence deserves a bigger audience \u2014 the ShoutMaster 3000 megaphone, only $29.99, so the whole street can finally hear you say nothing, louder.";

// The input directory is part of the harness contract; this entry needs
// no input data, but the variable is resolved here to keep the contract
// explicit.
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

void inputDir;

// Guard the gate before writing: a single line, 1-199 characters.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-199 range`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outputDir, { recursive: true });
// No trailing newline: the file holds exactly the entry, one line.
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${join(outputDir, "entry.txt")}`);
