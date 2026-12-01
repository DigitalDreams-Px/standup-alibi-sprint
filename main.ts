import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse for missing the morning standup.
const LINE =
  "Sorry I missed standup \u2014 I got locked in a staring contest with my cat, and she doesn't blink, negotiate, or respect sprint planning.";

// The gate allows 1 to 180 characters; refuse to write anything outside it.
if ([...LINE].length < 1 || [...LINE].length > 180) {
  throw new Error(`entry is ${[...LINE].length} characters, outside the 1-180 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
