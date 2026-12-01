// Placard from 3026 — variant A: television remote control.
// A deadpan museum card, written as if catalogued by future archaeologists.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLACARD =
  "Television remote control, 2026: a handheld plastic slab covered in coloured buttons that let its owner change channels from the sofa without standing, a convenience its users defended as essential to civilisation.";

// Gate: exactly one line, one sentence, 1-280 characters, no newline.
// The card must also name the year it describes, 2026.
if (PLACARD.length === 0) throw new Error("placard is empty");
if (!PLACARD.includes("2026")) throw new Error("placard must name 2026");
if (PLACARD.length > 280) {
  throw new Error(`placard too long: ${PLACARD.length} chars (max 280)`);
}
if (PLACARD.includes("\n") || PLACARD.includes("\r")) {
  throw new Error("placard must be a single line");
}
if (!PLACARD.endsWith(".")) throw new Error("placard must end with a period");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, PLACARD, "utf8");

// Read back and confirm the file holds exactly what we wrote.
const roundTrip = readFileSync(target, "utf8");
if (roundTrip !== PLACARD) throw new Error("entry.txt mismatch after write");
console.log(`wrote ${target} (${PLACARD.length} characters)`);
