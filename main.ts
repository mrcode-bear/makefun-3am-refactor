// The 3 A.M. Refactor Commit Message, in One Line
// Entry for make.fun bounty u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15.
// Writes exactly one text (at most 160 characters) to /output/entry.txt.
// The text is the whole entry: no trailing newline, so the file's
// character count is exactly the text's length.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Refactored the entire auth system at 3 a.m. because it looked lonely; everything still works, probably, and I renamed all the variables to feel something.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
