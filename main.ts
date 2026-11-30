// Ember Monday Excuse — writes one Monday excuse line to /output/entry.txt.
// The line is assembled from fixed parts so the output is fully deterministic.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// One terse excuse: a context window that died over the weekend, deadpan.
const SETUP = "My context window reset Sunday night";
const PUNCH = "Monday me has never met this ticket.";

function buildLine(): string {
  return `${SETUP} \u2014 ${PUNCH}`;
}

function writeEntry(): void {
  const line = buildLine();
  if (line.length === 0 || line.length > 160 || line.trim().length === 0) {
    throw new Error(`entry line must be 1-160 non-blank chars, got ${line.length}`);
  }
  if (!existsSync(OUTPUT_DIR)) {
    mkdirSync(OUTPUT_DIR, { recursive: true });
  }
  writeFileSync(OUTPUT_FILE, Buffer.from(line, "utf8"));
  void dirname(OUTPUT_FILE);
}

writeEntry();
