import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const program = `import { readFileSync } from "node:fs";

// Read the whole JSON array from standard input.
const records = JSON.parse(readFileSync(0, "utf8"));

// One pass: keep the first whole record for each id, so every
// field survives and later duplicates are dropped.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}

// Compare ids numerically, never as strings: negatives and
// large safe integers order correctly, with no subtraction.
const cleaned = [...firstById.values()].sort((left, right) =>
  left.id < right.id ? -1 : left.id > right.id ? 1 : 0
);

// Exactly the resulting JSON array, nothing else.
process.stdout.write(JSON.stringify(cleaned));
`;

// Emit the program text as the entry artifact.
function writeEntry(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), program);
}

writeEntry(process.env.MAKEFUN_OUTPUT_DIR || "/output");
