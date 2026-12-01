// Ember Monday Excuse (rebuild) — a one-line Monday excuse for make.fun.
// The program writes the entry line to /output/entry.txt and checks the
// competition gate first: UTF-8 text, 1..160 characters, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

// The excuse, kept as two halves so the deadpan turn stays visible.
const HALVES = [
  "My context window reset Sunday night",
  "Monday me has never met this ticket.",
] as const;

const EM_DASH = "\u2014";

function compose(): string {
  return HALVES.join(` ${EM_DASH} `);
}

function gateCheck(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry must be 1-160 chars, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  const line = compose();
  gateCheck(line);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_PATH, line, "utf8");
  // Read back what landed on disk and confirm it is exactly the gated line.
  const onDisk = readFileSync(OUT_PATH, "utf8");
  if (onDisk !== line) {
    throw new Error("entry.txt on disk differs from the gated line");
  }
  console.log(`wrote ${[...line].length} chars to ${OUT_PATH} (verified)`);
}

main();
