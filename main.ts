// Placard from 3026 — entry program.
//
// Writes the wall card, one sentence, to /output/entry.txt.
// The gate wants UTF-8 text of 1 to 280 characters, not only whitespace,
// so the file holds exactly the sentence and nothing else: no trailing
// newline, no decoration.
//
// The card, as a curator of 3026 would print it beside a robot vacuum:
// the machine described the way its owners actually treated it — a pet
// that ate dust, slept in its dock, and answered when called by name.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Domestic automaton ('robot vacuum', c. 2026), kept as a household pet: it roamed the floors eating dust, hair and crumbs, slept at night in its corner dock, and when it wedged itself under the furniture, its owners called it by name until it answered with a beep.";

// Two hundred and eighty characters is the whole wall. If the card ever
// grows past it, fail here with the count instead of letting the scorer
// quietly list the entry as invalid.
const MAX = 280;
if (LINE.length < 1 || LINE.length > MAX) {
  throw new Error(`placard is ${LINE.length} chars; the gate wants 1-${MAX}`);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
