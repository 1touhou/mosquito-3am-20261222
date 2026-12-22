import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3 a.m., from the laundry chair I bit your calf: the blanket filed for divorce at midnight.";

if (line.length < 1 || line.length > 100 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-100 chars, got ${line.length}`);
}
for (const required of ["3 a.m.", "laundry chair", "calf"]) {
  if (!line.includes(required)) throw new Error(`missing: ${required}`);
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
} catch {
  // Local run without a writable /output: fall back beside the script.
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", line, "utf8");
}
console.log(`${line} (${line.length} chars)`);
