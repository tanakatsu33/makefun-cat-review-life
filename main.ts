import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The cat's review, in three beats. Joined with single spaces, these parts
// form the exact entry text.
const PARTS = [
  // The charge sheet: the human's life choices.
  "Answers email at 3 a.m. for people who'd replace him by lunch, paid $2,300 for a chair his spine hates, calls it ambition —",
  // The cat's rebuttal.
  "I nap 16 hours a day and I'm the lazy one?",
  // The verdict.
  "Two stars. The food saves him.",
];
const ENTRY = PARTS.join(" ");

// program/v1 spec: one non-empty line, at most 199 characters (code points).
const MAX_CHARS = 199;

if (ENTRY.trim().length === 0) {
  throw new Error("entry is empty");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
const charCount = Array.from(ENTRY).length;
if (charCount > MAX_CHARS) {
  throw new Error(`entry is ${charCount} characters; max is ${MAX_CHARS}`);
}

// MAKEFUN_OUTPUT_DIR allows local runs; the judge reads /output/entry.txt.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
