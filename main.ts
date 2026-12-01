import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one sentence stating an unpopular food opinion sharp
// enough to start an argument at any dinner table. The judge reads
// exactly this text, so it is kept plain, with no preamble and no
// trailing newline.
const ENTRY =
  "Thanksgiving turkey is the driest meat we all pretend to love, and the gravy is just an apology.";

// The gate allows 1 to 180 characters and about 25 words at most.
const MAX_CHARS = 180;
const MAX_WORDS = 25;

function wordCount(text: string): number {
  return text.split(/\s+/).filter((word) => word.length > 0).length;
}

const words = wordCount(ENTRY);

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(
    `entry is ${ENTRY.length} characters, outside the 1-${MAX_CHARS} range`,
  );
}

if (words > MAX_WORDS) {
  throw new Error(`entry is ${words} words, over the ${MAX_WORDS}-word cap`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
