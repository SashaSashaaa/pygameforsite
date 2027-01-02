import { useState } from "react";
import { useGame } from "../../State/GameContext";
import type { ChoiceTask } from "../../types";
import RichText from "../../UI/RichText";
import { playSound } from "../../UI/sound";
import CodeView from "../CodeView";
import CodeRows from "../CodeRows";
import { useDevice } from "../DeviceFrame";
import { linesOf, useProgram } from "../useProgram";

type Props = { task: ChoiceTask; onSolved: () => void };

export default function Choice({ task, onSolved }: Props) {
  const { ui, say } = useGame();
  const device = useDevice();
  const { status, running, run, at, onHurry } = useProgram();
  const [watched, setWatched] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const code = task.code && say(task.code);
  const solved = !running && picked !== null && Boolean(task.options[picked].correct);

  function judge(index: number) {
    const option = task.options[index];
    if (!option.correct) {
      playSound("wrong");
      return;
    }
    if (task.screens) device?.show({ lines: linesOf(say(option.text)), failed: false });
    onSolved();
  }

  function pick(index: number) {
    setPicked(index);
    const program = task.runs ? say(task.options[index].text) : watched ? undefined : code;
    if (!program || !device?.slow || status !== "ready") {
      judge(index);
      return;
    }
    void run(program, () => {
      setWatched(true);
      judge(index);
    });
  }

  return (
    <>
      {code && (
        <pre className="code-block">
          <CodeRows code={code} at={at} />
        </pre>
      )}
      <ul className={task.screens ? "options options-screens" : "options"}>
        {task.options.map((option, index) => (
          <li key={option.text.en}>
            <button
              type="button"
              className={picked === index ? (running ? "option option-guess" : option.correct ? "option option-right" : "option option-wrong") : "option"}
              aria-pressed={picked === index}
              disabled={running || (solved && picked !== index)}
              onClick={() => pick(index)}
            >
              {task.runs ? <CodeView code={say(option.text)} /> : say(option.text)}
            </button>
          </li>
        ))}
      </ul>
      {onHurry && (
        <button type="button" className="button button-quiet" onClick={onHurry}>
          {ui("showAll")}
        </button>
      )}
      <p className="feedback" role="status">
        {picked !== null && !running && !solved && <RichText value={say(task.options[picked].reply)} />}
      </p>
    </>
  );
}
