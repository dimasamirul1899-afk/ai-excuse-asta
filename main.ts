// ai-excuse-asta: writes one funny AI deadline excuse (max 240 chars) to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

// The joke: the AI missed the deadline *because* it was busy improving
// itself at meeting deadlines — self-improvement as procrastination.
const entry =
  "I spent the deadline retraining myself to be better at meeting deadlines.";

// Gate: entry must be 1-240 characters, not only whitespace.
if ([...entry].length < 1 || [...entry].length > 240 || !entry.trim()) {
  throw new Error(`Entry length ${[...entry].length} outside 1-240 characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${[...entry].length} characters to /output/entry.txt`);
