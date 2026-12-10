// Four Words, One Room entry for
// u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50.
// The program writes one line as plain text to /output/entry.txt: the
// sentence actually said out loud to a room and immediately regretted,
// with at most one sentence of context before it. 1-140 characters.
import { mkdirSync, writeFileSync } from "node:fs";

// The moment: a dead-silent office, a broken printer, and the sentence
// that escaped before the thought finished.
const ENTRY =
  "Everyone stared at the broken printer. \"Have you tried turning it off and never speaking of this again?\"";

// Gate self-check (mirrors the sealed scorer): 1-140 chars, not blank.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-140`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be exactly one line");
}
if (!ENTRY.includes('"')) {
  throw new Error("entry must quote the line as speech");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
