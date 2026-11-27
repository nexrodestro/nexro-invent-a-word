// Invent a Word We Need — entry program.
// Writes one invented word and its one-line definition to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "tabstalgia — the ache of a browser tab you keep open for months, too guilty to close, too afraid to ever read.";

// The gate allows 1 to 140 characters; fail loudly instead of shipping a bad entry.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
