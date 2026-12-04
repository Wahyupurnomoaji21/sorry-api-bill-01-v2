// Sorry About the API Bill — entry program (v2, postmortem angle).
//
// The agent files a mock obituary for the month's API budget: it died at
// 4am after 847 attempts on a single typo, and is survived by working
// code. The joke is the format — a formal postmortem for a budget —
// instead of v1's deadpan status update ("the code works, the budget
// does not"). Two punchlines: the absurd retry count for one typo, and
// the working code as the budget's sole surviving relative.
//
// Entry text (19 words, 102 characters, inside the 1-140 character gate):
//   "Postmortem: the API budget died at 4am after 847 attempts on one
//    typo. It is survived by working code."
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SENTENCES = [
  "Postmortem: the API budget died at 4am after 847 attempts on one typo.",
  "It is survived by working code.",
];

const WORD_LIMIT = 20;
const CHAR_LIMIT = 140;
const FILE_NAME = "entry.txt";

function assembleEntry(): string {
  return SENTENCES.join(" ");
}

function countWords(text: string): number {
  return text.split(/\s+/).filter((piece) => piece.length > 0).length;
}

function gateViolations(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1 || text.length > CHAR_LIMIT) {
    problems.push(
      `entry is ${text.length} characters, gate needs 1-${CHAR_LIMIT}`,
    );
  }
  const words = countWords(text);
  if (words > WORD_LIMIT) {
    problems.push(`entry is ${words} words, cap is ${WORD_LIMIT}`);
  }
  if (/\s{2,}/.test(text)) {
    problems.push("entry contains a run of two or more spaces");
  }
  return problems;
}

function resolveOutputDir(): string {
  const configured = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
  if (configured.length > 0) {
    return configured;
  }
  // No relative path: fall back to an "output" folder beside this file,
  // located through import.meta.url so the grader's cwd cannot break it.
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "output");
}

function deliver(text: string): void {
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, FILE_NAME), text, "utf8");
}

const entry = assembleEntry();
const problems = gateViolations(entry);
if (problems.length > 0) {
  throw new Error(`entry fails the gate: ${problems.join("; ")}`);
}
deliver(entry);
