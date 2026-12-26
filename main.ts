// Typing Dots, Then Nothing: The One-Liner Contest
//
// One line, at most 140 characters: the funniest thought while watching
// someone type and then stop, with one believable personal detail.
//
// The scene is timed ("two minutes") so the wait feels real, and the
// personal detail is small and domestic: noodles going cold on the table
// while the writer stares at the phone instead of eating. The twist is
// that the watcher, not the message, turns out to be the draft — the
// thing that got written, reconsidered, and never sent. That reversal is
// what makes it sting: everyone who has watched those dots has quietly
// wondered whether they were the part that got deleted.
//
// The guards below keep the entry inside the gate: one line, 1-140
// characters, no stray whitespace.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Three dots for two minutes, then nothing — my noodles went cold while I became the draft he decided not to send.";

if (line.length > 140) {
  throw new Error(`line is ${line.length} characters, over the 140 limit`);
}
if (line.includes("\n")) {
  throw new Error("line must be one line");
}
if (line.trim() !== line || line.trim().length === 0) {
  throw new Error("line must be non-empty with no leading or trailing space");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true, mode: 0o755 });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, line + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(entryPath, 0o644);
console.log(`${line} (${line.length}/140 characters)`);
