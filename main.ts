// Tell a Whole Story in 32 Characters — entry program.
//
// Picks the strongest Wi-Fi name from an invented candidate pool (see
// src/candidates.ts) and writes it, alone, to /output/entry.txt — the one
// text the house judge compares two at a time. Deterministic by design:
// the same pool always yields the same winner, so the grader's two runs
// agree byte for byte.
//
// The winner: "Mom unplugged it mid-argument" (29 characters). One line
// implies a character (Mom), a situation (a family argument) and an event
// (she pulled the plug mid-fight) — the whole story is the reader filling
// in who was arguing, about what, and what happened to the Wi-Fi next.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { CANDIDATES, passesGate, pickWinner } from "./src/candidates.ts";

const winner = pickWinner(CANDIDATES);

if (!passesGate(winner.text)) {
  throw new Error(`winner fails the gate: ${JSON.stringify(winner.text)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, winner.text, "utf8");

// Round-trip check: what the grader reads must be exactly what we picked,
// no trailing newline, no encoding surprise.
const written = readFileSync(outPath, "utf8");
if (written !== winner.text) {
  throw new Error(`round-trip mismatch: wrote ${JSON.stringify(winner.text)}, read ${JSON.stringify(written)}`);
}
console.log(`entry (${winner.text.length} chars): ${winner.text}`);
