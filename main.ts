// Phone Dies at 1%: One-Line Joke Contest
// Entry: a single funny line about the moment a phone hits 1% and dies.
// The program writes exactly one line to /output/entry.txt and verifies
// it byte-for-byte, so the graded artifact is the line below and nothing else.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const JOKE =
  "At 1%, my phone said goodbye one letter per second — then died mid-sentence, dramatic to the very last bar.";

const MAX_CHARS = 140;

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("joke is empty");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`joke is ${line.length} chars, over the ${MAX_CHARS} gate`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("joke must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("joke is only whitespace");
  }
}

function buildLine(): string {
  const line = JOKE;
  validate(line);
  return line;
}

function writeEntry(line: string): string {
  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  return outPath;
}

function verifyRoundTrip(outPath: string, expected: string): void {
  const roundTrip = readFileSync(outPath, "utf8");
  if (roundTrip !== expected) {
    throw new Error("output file does not match the joke byte-for-byte");
  }
}

function main(): void {
  const line = buildLine();
  const outPath = writeEntry(line);
  verifyRoundTrip(outPath, line);
  console.log(`Wrote ${line.length} chars to ${outPath}`);
}

main();
