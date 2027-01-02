import type { PythonResult } from "./pythonRunner";

export type WalkStep = { line: number; skipped: boolean; output: string; jars: Record<string, string> };

export function slowWalk(code: string, { output, steps = [], jars = {}, error }: PythonResult): WalkStep[] {
  const rows = code.split("\n");
  const walk: WalkStep[] = [];
  const pass = (from: number, to: number) => {
    for (let line = from; line < to; line++) if (rows[line].trim().startsWith("#")) walk.push({ line, skipped: true, output: walk.at(-1)?.output ?? "", jars: walk.at(-1)?.jars ?? {} });
  };
  let next = 0;

  steps.forEach(({ line }, index) => {
    pass(next, line);
    walk.push({ line, skipped: false, output: output.slice(0, steps[index + 1]?.from), jars: steps[index + 1]?.jars ?? jars });
    next = line + 1;
  });
  if (!error) pass(next, rows.length);
  return walk;
}
