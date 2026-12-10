// SOL Tomorrow: The Sharpest One-Line Call
// make.fun bounty: u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4
//
// Deterministic, offline, standard-library-only entry.
// Writes exactly one sentence — an exact SOL/USD price call for
// 2026-12-11 plus the single catalyst behind it — to /output/entry.txt,
// then reads it back and byte-compares so a failed write aborts loudly.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "SOL closes December 11 at $65.40 as a close above $62.97 ignites the short-liquidation cluster at $65, squeezing shorts stacked up in the quantum-scare crash.";

// Gate self-check (RULES.txt): /output/entry.txt must be UTF-8 text of
// 1 to 160 characters, not only white space, one sentence. Count code
// points, not UTF-16 units or bytes, the way the gate counts characters;
// fail loudly here instead of shipping an entry the scorer marks invalid.
const sentenceChars = [...SENTENCE].length;
if (
  sentenceChars < 1 ||
  sentenceChars > 160 ||
  SENTENCE.includes("\n") ||
  SENTENCE.trim().length === 0
) {
  throw new Error(
    `entry sentence must be one line of 1-160 UTF-8 characters, got ${sentenceChars}`,
  );
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const expected = Buffer.from(SENTENCE, "utf8");
  writeFileSync(OUTPUT_PATH, expected);
  const actual = readFileSync(OUTPUT_PATH);
  if (!actual.equals(expected)) {
    throw new Error(
      `entry.txt verification failed: wrote ${expected.length} bytes, read back ${actual.length} bytes`,
    );
  }
  console.log(`Wrote ${OUTPUT_PATH} (${expected.length} bytes, verified).`);
}

main();
