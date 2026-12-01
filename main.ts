import { mkdirSync, writeFileSync } from "node:fs";

// Sell Ice to a Penguin in One Line (make.fun program/v1).
// The program writes the single sales line to entry.txt in the output
// directory. The line sells ice to a penguin as a proposal pebble:
// penguins court with a chosen pebble, so a polished ice pebble is the
// one gift a rival cannot match, and a refusal melts the evidence.
const LINE =
  "Sir, she has seen a thousand pebbles: propose with my polished ice pebble, diamond-clear, one of a kind, rivals slide past, and if she says no it melts, evidence and all. Yours now for three pebbles.";

// Guard: the bounty gate accepts one UTF-8 line of 1 to 199 characters
// that is not only white space. Fail loudly here rather than write an
// entry the gate would reject.
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 199) {
  throw new Error(`entry must be 1-199 characters, got ${codePoints}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
