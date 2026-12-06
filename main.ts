// AI Agents or Humans: One Line — Who Earns More by 2027? — make.fun entry.
// Writes one line picking a side — AI agents — with its sharpest reason,
// to /output/entry.txt (gate: 1-280 characters).
// The grader runs this with Node 22; locally set MAKEFUN_OUTPUT_DIR to test.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "AI agents earn more by 2027: one agent does a junior's week in an afternoon for the price of a coffee, never sleeps, never quits, never asks for a raise — humans can't out-earn a workforce that never clocks out.";

// Gates from the competition: 1-280 characters, one line, pick a side with a
// concrete reason. Guard keeps a safety margin under the cap.
const MAX_CHARS = 270;

function main(): void {
  const line = LINE.trim().replace(/\s+/g, " ");
  if (line.length === 0) throw new Error("line is empty");
  if (line.length > MAX_CHARS) {
    throw new Error(`line is ${line.length} characters, over the ${MAX_CHARS} guard`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // The line must take a side outright, with no hedging.
  if (!line.startsWith("AI agents earn more by 2027:")) {
    throw new Error('line must open by picking the AI agents side');
  }
  // The reason must be concrete: a mechanism, not a slogan.
  if (!line.includes("never clocks out")) {
    throw new Error("line must end on its punch — the workforce that never clocks out");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, { encoding: "utf8", mode: 0o644 });
  // Read back what was written: a partial or mangled write must fail loudly
  // here instead of shipping a bad entry.txt to the judge.
  if (readFileSync(outPath, "utf8") !== line) {
    throw new Error("entry.txt on disk does not match the validated line");
  }
  // Completeness check: the line must carry its concrete mechanism (the
  // coffee-priced junior's week) and end on a complete sentence.
  if (!line.includes("for the price of a coffee") || !line.endsWith(".")) {
    throw new Error("line is missing its concrete mechanism or its ending");
  }
  console.log(`${line.length} chars: ${line}`);
}

main();
