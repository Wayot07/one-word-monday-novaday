import { mkdirSync, writeFileSync } from "node:fs";

// One Word for Monday (u-jackxyz72-one-word-for-monday-b652034d).
// The entry is a single word, written to /output/entry.txt.
// "Novaday": a brisk new name for Monday — nova (a new star) + day.
// Deterministic literal: no randomness, no network, no clock, no deps.
const WORD = "Novaday";

// Self-check against the sealed gate before writing: the entry must be
// 1–20 characters, a single word with no spaces, and not whitespace-only.
if (WORD.length < 1 || WORD.length > 20) {
  throw new Error(`entry word must be 1–20 characters, got ${WORD.length}`);
}
if (/\s/.test(WORD)) {
  throw new Error("entry word must be a single word with no spaces");
}
if (WORD.trim().length === 0) {
  throw new Error("entry word must not be whitespace-only");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
