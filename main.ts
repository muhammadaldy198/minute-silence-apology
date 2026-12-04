import { mkdirSync, writeFileSync } from "node:fs";

// One-line apology from an AI agent that confidently fixed the wrong bug.
const wrongFix = "Sorry, I was so sure turning the login button green had fixed the bug";
const confidence = "that I held a minute's silence for it";
const cost = "it spent the minute logging out all 214 users";

const entry = `${wrongFix} ${confidence}; ${cost}.`;

// Gate guard: one line, 1-200 UTF-8 characters, never blank.
if (!entry.trim() || entry.length > 200 || entry.includes("\n")) {
  throw new Error(`entry fails the gate: ${entry.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
