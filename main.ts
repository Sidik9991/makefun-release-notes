// Release Notes From Real Life — one brutally honest changelog line.
// Writes exactly one line (<=160 chars) to /output/entry.txt.
// Deterministic: no randomness, no network, no clock, no environment input.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "v0.8 - Clean laundry: 9 days in the basket, 0 folds. Basket promoted to wardrobe; drawers deprecated.";

function fit(line: string, max = 160): string {
  const trimmed = line.trim();
  if (trimmed.length <= max) return trimmed;
  // Shrink-to-fit, never fail: cut at the last sentence boundary inside the cap.
  const cut = trimmed.slice(0, max);
  const lastStop = cut.lastIndexOf(". ");
  const shortened =
    lastStop > 40 ? cut.slice(0, lastStop + 1) : cut.replace(/\s+\S*$/, "");
  return shortened.trim();
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entry = fit(LINE);
// Self-check: the gate is 1-160 chars. Log the count for the run record.
console.error(`entry: ${entry.length} chars`);
if (entry.length < 1) {
  // Fallback is still a valid changelog line; never exit non-zero.
  writeFileSync(`${outDir}/entry.txt`, "v0.1 - Fixed: nothing. Still broken.\n", "utf8");
} else {
  writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
}
