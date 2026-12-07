import { mkdirSync, writeFileSync } from "node:fs";

// Hot Take: one unhedged sentence, 1-199 chars, written to /output/entry.txt.
const line =
  "If your AI agent's pull requests sail through review without a single comment, your reviewers haven't gotten faster — they've quit.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
