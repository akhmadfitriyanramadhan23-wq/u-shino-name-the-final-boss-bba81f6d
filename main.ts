import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "The Gravechoir";
const MAX_CHARS = 60;

const words = NAME.trim().split(/\s+/);
if (words.length < 1 || words.length > 3) {
  throw new Error(`entry must be 1-3 words, got ${words.length}`);
}

if (NAME.length === 0 || NAME.length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${NAME.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), NAME, "utf8");
