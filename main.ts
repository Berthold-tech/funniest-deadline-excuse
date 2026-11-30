// The Funniest Deadline Excuse — make.fun mini bounty
// The entry is a single line of text. This program writes that line to
// <output>/entry.txt, exactly as the grader reads it: one line, UTF-8,
// at most 120 characters, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I outsourced the deadline to my future self, and he has been ghosting me ever since.";

// Gate guard: the brief allows one line, 1-120 UTF-8 characters, not only
// whitespace. Refuse to write anything invalid instead of shipping it.
if (LINE.length < 1 || LINE.length > 120 || /\n/.test(LINE) || !/\S/.test(LINE)) {
  console.error(`invalid entry line (${LINE.length} chars)`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
