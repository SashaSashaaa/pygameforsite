import { useState } from "react";
import { useGame } from "../../State/GameContext";
import type { RepairTask } from "../../types";
import RichText from "../../UI/RichText";
import { playSound } from "../../UI/sound";
import CodeView from "../CodeView";
import ProblemNote from "../ProblemNote";
import type { PythonResult } from "../pythonRunner";
import RunButton from "../RunButton";
import { useProgram } from "../useProgram";
import Code from "./Code";

type Props = { task: RepairTask; onSolved: () => void };

const bubbles = [8, 22, 35, 51, 66, 82, 93];

export default function Repair({ task, onSolved }: Props) {
  const { ui, say } = useGame();
  const { running, run, at, onHurry } = useProgram();
  const [broken, setBroken] = useState<PythonResult | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const code = task.lines.map((line) => say(line.code)).join("\n");

  if (picked === task.wrong)
    return (
      <>
        <p className="repair-found">
          <RichText value={say(task.lines[task.wrong].reply)} />
        </p>
        <Code
          task={{ kind: "code", prompt: task.prompt, explanation: task.explanation, starter: { ua: code, en: code }, solution: task.fixed, expected: task.expected }}
          onSolved={onSolved}
        />
      </>
    );

  return (
    <>
      <ol className="bug" aria-label={ui("bugLabel")}>
        {task.lines.map((line, index) => (
          <li key={index} className={at?.line === index ? "bug-now" : picked !== null && index === task.wrong ? "leak" : undefined}>
            <button
              type="button"
              className={picked === index ? "option-wrong" : ""}
              disabled={!broken}
              onClick={() => {
                setPicked(index);
                playSound(index === task.wrong ? "fit" : "wrong");
              }}
            >
              <b>{index + 1}</b>
              <span>
                <CodeView code={say(line.code)} />
              </span>
            </button>
            {picked !== null && index === task.wrong && bubbles.map((left) => <i key={left} style={{ left: `${left}%`, animationDelay: `${(left * 37) % 900}ms` }} />)}
          </li>
        ))}
      </ol>
      {!broken && <RunButton running={running} onHurry={onHurry} onRun={() => void run(code, (result) => { setBroken(result); playSound("wrong"); })} />}
      {broken && (
        <>
          <p className="repair-ask">{ui("repairAsk")}</p>
          <div className="console-output" role="status">
            <ProblemNote result={broken} />
          </div>
        </>
      )}
      <p className="feedback" role="status">{picked !== null && <RichText value={say(task.lines[picked].reply)} />}</p>
    </>
  );
}
