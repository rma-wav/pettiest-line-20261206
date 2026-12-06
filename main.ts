// The Pettiest Line a Program Ever Delivered
// make.fun bounty u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c
//
// Writes exactly one line (max 140 characters) to /output/entry.txt:
// the pettiest thing a piece of software has ever done to a person.
//
// The line: my phone's alarm betrayed me exactly once, on the one morning
// it mattered most, then behaved perfectly ever after — petty not because
// it failed, but because it chose its moment and then pretended innocence.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My alarm snoozed itself exactly once: the morning of my job interview. " +
  "It has worked perfectly every day since, like it knew.";

// Gate: UTF-8 text of 1 to 140 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
  throw new Error(`Entry must be 1-140 characters, got ${chars}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back what was written: the file must hold exactly the line,
// byte for byte, with no trailing newline added by accident.
import { readFileSync } from "node:fs";
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the intended line.");
}
console.log(`Wrote ${chars} characters to /output/entry.txt`);
