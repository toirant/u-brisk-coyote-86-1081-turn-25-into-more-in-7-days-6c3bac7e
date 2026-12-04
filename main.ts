// Turn $25 Into More in 7 Days: One Line
// Entry program for make.fun competition
// u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e
//
// The program writes a single one-line money plan to /output/entry.txt.
// The plan must be 1-240 UTF-8 characters, not only whitespace, or the
// sealed gate scorer marks the entry invalid and it never reaches the judge.
//
// The plan (199 chars):
//   Spend $20 on five thrift-store jeans at $4 each and $5 on detergent:
//   wash, photograph and list them at $12 each on Facebook Marketplace
//   today, cut unsold pairs to $8 on day 4 — target $60 by day 7.
//
// Why this line, against the judge's brief (most important first):
//   1. Real route: the $25 is spent on stock and cleaning, then resold.
//   2. Concrete: names what is bought (five thrift jeans at $4), what is
//      sold (each pair at $12), and how the $25 splits ($20 stock, $5 wash).
//   3. Plausible numbers: 5 x $12 = $60 if all sell; a $8 cut still
//      returns $40 on a $25 outlay, and thrift jeans at $4 are a real
//      price. The $60 target is checkable arithmetic, not a promise.
//   4. Speed: listing happens today, and the day-4 price cut is the
//      stated fallback if the first attempt does not pay.
//   5. Compression: one sentence, no filler, every clause earns its place.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-line plan. Keep it a single line, 1-240 characters.
const ENTRY_LINE =
  "Spend $20 on five thrift-store jeans at $4 each and $5 on detergent: " +
  "wash, photograph and list them at $12 each on Facebook Marketplace " +
  "today, cut unsold pairs to $8 on day 4 — target $60 by day 7.";

// The grader mounts the output directory and runs this program as an
// unprivileged user, so never delete /output itself — only write into it.
// The output directory can be overridden with OUTPUT_DIR or a first
// positional argument, so the same program runs unchanged in a local test.
const OUTPUT_DIR =
  process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  // Gate check, mirroring the sealed scorer: UTF-8 text, 1-240 chars,
  // not only whitespace. Fail loudly here rather than ship an invalid line.
  const length = [...ENTRY_LINE].length;
  if (length < 1 || length > 240) {
    throw new Error(`entry line is ${length} characters, must be 1-240`);
  }
  if (ENTRY_LINE.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (ENTRY_LINE.includes("\n")) {
    throw new Error("entry line must be a single line");
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, ENTRY_LINE, "utf8");
  const bytes = Buffer.byteLength(ENTRY_LINE, "utf8");
  console.log(`wrote ${length} characters (${bytes} bytes) to ${OUTPUT_FILE}`);
}

main();
