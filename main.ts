// The Solana One-Liner Open: one line of copy pitching Solana to a
// reader who has never used the network. The program only enforces the
// gate (1-200 chars, one line, not blank) and writes it to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join as joinPath } from "node:path";

const PITCH =
  "Send a dollar across the world on Solana for less than a penny, in about a second.";

function validate(text: string): string[] {
  const problems: string[] = [];
  if (text.trim().length === 0) problems.push("pitch must not be blank");
  if (text.includes("\n") || text.includes("\r"))
    problems.push("pitch must be a single line");
  if (text.length < 1 || text.length > 200)
    problems.push(`pitch is ${text.length} chars, gate needs 1-200`);
  if (!/solana/i.test(text))
    problems.push("pitch must name Solana, the network it pitches");
  return problems;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const problems = validate(PITCH);
if (problems.length > 0) {
  throw new Error(`gate: ${problems.join("; ")}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(joinPath(outDir, "entry.txt"), PITCH, "utf8");
console.log(
  `pitch written (${PITCH.length} chars) -> ${joinPath(outDir, "entry.txt")}`,
);
