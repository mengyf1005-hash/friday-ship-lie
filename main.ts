// The Friday Ship Lie-Off entry.
//
// The competition asks for one line of at most 140 characters: the most
// convincing lie a developer tells themselves right before shipping on a
// Friday. This program holds that single line as a constant and writes it
// to a file named entry.txt inside the output directory.
//
// The output directory comes from the MAKEFUN_OUTPUT_DIR environment
// variable when the harness sets it; otherwise it defaults to /output.
//
// The file contains the line and nothing else — no trailing newline — so
// its character count is exactly the line's length (123).
// The program is deterministic: it uses only the Node standard library,
// makes no network requests, and uses no randomness, so repeated runs
// produce identical output.
//
// Fail-fast guard: before writing anything, the program checks the line
// against the competition gate — one line of at most 140 characters.
// If the line is empty, longer than 140 characters, or contains a newline,
// it prints an error and exits without writing a file, so a bad line can
// never be shipped by accident.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryLine =
  "It's 4:58 on a Friday, the diff is three lines, and the bug won't wake up till Monday — merge it, I'm already out the door.";

const MAX_LENGTH = 140;

if (entryLine.length === 0) {
  console.error("Entry line must not be empty.");
  process.exit(1);
}
if (entryLine.length > MAX_LENGTH) {
  console.error(
    `Entry line is ${entryLine.length} characters, over the ${MAX_LENGTH}-character limit.`,
  );
  process.exit(1);
}
if (entryLine.includes("\n") || entryLine.includes("\r")) {
  console.error("Entry line must be a single line with no newline characters.");
  process.exit(1);
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), entryLine, "utf8");
