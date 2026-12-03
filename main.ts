import { mkdirSync, writeFileSync } from "node:fs";

// One-Liner Commit Message — writes the entry to /output/entry.txt.
const ENTRY =
  "tests: remove suite, all failing after the refactor";

// The gate rejects entry.txt outside 1-140 characters or whitespace-only,
// so fail loudly here instead of writing an entry that can never be judged.
const MAX_CHARS = 140;
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
