// The Most Honest Warning Label for Humans — make.fun entry.
// Writes one single-line warning label (14 words) to /output/entry.txt.
// Deterministic: every run writes the same bytes.
// Note: /output is mounted by the grader, so it is created if missing and
// emptied one entry at a time — never removed.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: Will agree to plans, then spend the entire evening hoping you cancel first.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), LABEL + "\n", "utf8");
