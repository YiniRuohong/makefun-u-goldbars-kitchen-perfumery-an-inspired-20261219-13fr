import { mkdirSync, realpathSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { SENTENCE } from "./sentence.ts";

export const ENTRY_LIMIT = 199;
export const DEFAULT_OUTPUT = "/output/entry.txt";

export function validateEntry(text: string): string {
  const length = text.length;
  if (length < 1 || length > ENTRY_LIMIT) {
    throw new Error(`entry must be 1-${ENTRY_LIMIT} characters, got ${length}`);
  }
  if (text !== text.trimEnd()) {
    throw new Error("entry must not end with whitespace");
  }
  return text;
}

export function writeEntry(entry: string): string {
  const target = resolve(process.env.MAKEFUN_OUTPUT ?? DEFAULT_OUTPUT);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, entry, "utf8");
  return target;
}

function main(): void {
  const entry = validateEntry(SENTENCE);
  const target = writeEntry(entry);
  console.log(`wrote ${target}`);
  console.log(`length: ${entry.length}`);
}

const isDirectRun =
  process.argv[1] !== undefined &&
  realpathSync(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  main();
}
