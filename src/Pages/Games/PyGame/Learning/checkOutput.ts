import type { text } from "../Data/interface";

type Verdict = { correct: boolean; message?: keyof typeof text };

const tidy = (value: string) =>
  value
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .trim();
const sorted = (value: string) => value.toLowerCase().split("\n").sort().join("\n");
const lettersOnly = (value: string) => value.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

export function checkOutput(output: string, expected?: string): Verdict {
  const actual = tidy(output);
  if (!actual) return { correct: false, message: "nothingPrinted" };
  if (expected === undefined || actual === tidy(expected)) return { correct: true };
  if (sorted(actual) === sorted(tidy(expected)) && actual.toLowerCase() !== tidy(expected).toLowerCase())
    return { correct: false, message: "wrongOrder" };
  if (actual.toLowerCase() === tidy(expected).toLowerCase()) return { correct: false, message: "wrongCase" };
  if (lettersOnly(actual) === lettersOnly(expected)) return { correct: false, message: "wrongMarks" };
  return { correct: false, message: "wrongOutput" };
}

export function meetsNeed(code: string, need: "comment" | "newline" | "variable") {
  if (need === "newline") return /\\n/.test(code);
  const bare = code.replace(/"[^"\n]*"|'[^'\n]*'/g, "");
  if (need === "comment") return /#[ \t]*\S/.test(bare);
  const names = [...bare.matchAll(/^([\p{L}_][\p{L}\p{N}_]*)[ \t]*=(?!=)/gmu)].map((match) => match[1]);
  const shown = [...bare.matchAll(/^print[ \t]*\(([^#\n]*)\)/gm)].flatMap((match) => match[1].match(/[\p{L}_][\p{L}\p{N}_]*/gu) ?? []);
  return names.some((name) => shown.includes(name));
}
