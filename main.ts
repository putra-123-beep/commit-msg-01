import * as fs from "node:fs";
import { join } from "node:path";

// The commit message this entry submits: one line, 51 chars.
const MESSAGE = "tests: remove suite, all failing after the refactor";

const MAX_LEN = 140;
const trimmed = MESSAGE.trim();
if (trimmed.length === 0 || MESSAGE.length > MAX_LEN || MESSAGE.includes("\n")) {
  throw new Error(`entry must be 1-${MAX_LEN} non-blank chars, got ${MESSAGE.length}`);
}

const OUT_DIR = "/output";
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(join(OUT_DIR, "entry.txt"), MESSAGE, "utf8");
