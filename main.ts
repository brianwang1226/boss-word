// One Word for the Boss — make.fun entry.
// Writes exactly one word describing the boss to /output/entry.txt
// (1-30 characters, no explanation). The word: meetingfluencer —
// a boss whose whole job is calling meetings and influencing nothing.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "meetingfluencer";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
