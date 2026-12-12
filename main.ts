// A commit message written at 3 a.m., after a refactor nobody requested.
// Bounty: u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15
// The message is the whole entry: it goes to /output/entry.txt exactly,
// with no trailing newline for a character counter to trip over.
import { mkdirSync, writeFileSync } from "node:fs";

const MESSAGE =
  "Refactored the entire auth system at 3 a.m. because it looked lonely; everything still works, probably, and I renamed all the variables to feel something.";

const LIMIT = 160;

function validateMessage(text: string): void {
  const size = [...text].length;
  if (size < 1 || size > LIMIT) {
    throw new Error(`commit message must be 1-${LIMIT} characters, got ${size}`);
  }
  if (text.trim() !== text) {
    throw new Error("commit message must not carry outer whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("commit message must stay on one line");
  }
}

validateMessage(MESSAGE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", MESSAGE, "utf8");
