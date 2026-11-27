// One Word for the Boss — make.fun entry.
// Writes exactly one word describing the boss to /output/entry.txt
// (1-30 characters, no explanation). The word: meetingfluencer —
// a boss whose whole job is calling meetings and influencing nothing.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "meetingfluencer";

// The judge only accepts exactly one word of 1-30 characters: fail loudly
// instead of handing in an out-of-range entry.
if (WORD.length < 1 || WORD.length > 30 || /\s/.test(WORD)) {
  throw new Error(`entry must be one word of 1-30 characters, got ${JSON.stringify(WORD)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
