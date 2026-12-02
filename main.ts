// Sell Sunscreen to a Vampire — make.fun entry.
//
// Writes one selling line to $OUTPUT_DIR/entry.txt (default /output).
// The gate requires UTF-8 text of 1-199 characters, a single line, and
// more than whitespace, so the program checks the line against every
// part of the gate before writing it.
//
// The pitch itself: a vampire does not buy sunscreen for the SPF
// number. He buys it when the sun stops being a death sentence and
// becomes a scheduling problem — one coat, and daylight is his again:
// no flames, no sparkle, no curfew at dawn.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GATE = { minChars: 1, maxChars: 199 } as const;

const PITCH =
  "SPF so strong the sun files a restraining order — slip it on, step out, and stop scheduling your life around sunset.";

function countChars(text: string): number {
  // Count Unicode code points, not UTF-16 code units, so the em dash
  // counts the way a reader sees it.
  return [...text].length;
}

function gateErrors(line: string): string[] {
  const errors: string[] = [];
  const length = countChars(line);

  if (line.trim().length === 0) {
    errors.push("entry is only whitespace");
  }
  if (length < GATE.minChars || length > GATE.maxChars) {
    errors.push(
      `entry is ${length} characters, gate needs ${GATE.minChars}-${GATE.maxChars}`,
    );
  }
  if (/[\r\n]/.test(line)) {
    errors.push("entry must be one single line");
  }
  return errors;
}

function writeEntry(line: string): string {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, { encoding: "utf8" });
  return outPath;
}

function main(): void {
  const errors = gateErrors(PITCH);
  if (errors.length > 0) {
    for (const error of errors) {
      console.error(`gate failed: ${error}`);
    }
    process.exitCode = 1;
    return;
  }
  const outPath = writeEntry(PITCH);
  console.log(`wrote ${countChars(PITCH)} characters to ${outPath}`);
}

main();
