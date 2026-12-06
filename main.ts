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
// its byte length is exactly the line's length in characters (123).
// The program is deterministic: it uses only the Node standard library,
// makes no network requests, and uses no randomness, so repeated runs
// produce identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryLine =
  "It's 4:58 on a Friday, the diff is three lines, and the bug won't wake up till Monday — merge it, I'm already out the door.";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), entryLine, "utf8");
