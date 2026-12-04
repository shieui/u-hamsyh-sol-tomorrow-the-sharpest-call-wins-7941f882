// SOL Tomorrow: The Sharpest Call Wins — entry program.
//
// Writes one deterministic Solana (SOL) price call for tomorrow
// (Dec 6, 2026) to /output/entry.txt.
//
// Grounded in the market on Dec 5, 2026: SOL was trading near $64 after a
// ~6% daily drop, with the Dec 3-4 flush bottoming at $62.35 on heavy
// volume, well below its 50-day average — an oversold tape set up for a
// relief bounce back toward the Dec 4 open near $68.
//
// The output is a fixed string: no network, no randomness, no external
// binaries, no date-dependent behaviour — every run writes byte-identical
// output.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "SOL closes tomorrow at $67–$69, a relief bounce toward the Dec 4 open: the flush to $62.35 on heavy volume left it oversold well below its 50-day average. The call is wrong on a daily close below $62 — that confirms the breakdown and opens $58.";

// Self-check: the sealed gate requires 1–300 chars of non-blank UTF-8 text.
if (ENTRY.length < 1 || ENTRY.length > 300 || ENTRY.trim().length === 0) {
  console.error(`entry invalid: ${ENTRY.length} chars (gate needs 1–300)`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
