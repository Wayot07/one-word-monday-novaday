import { mkdirSync, writeFileSync } from "node:fs";

// One Word for Monday (u-jackxyz72-one-word-for-monday-b652034d).
// The entry is a single word, written to /output/entry.txt.
// "Novaday": a brisk new name for Monday — nova (a new star) + day.
// Deterministic literal: no randomness, no network, no clock, no deps.
const WORD = "Novaday";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
