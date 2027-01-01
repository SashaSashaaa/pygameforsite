import { useState } from "react";
import { useGame } from "../../State/GameContext";
import type { ChoiceTask } from "../../types";
import RichText from "../../UI/RichText";
import { playSound } from "../../UI/sound";
import CodeView from "../CodeView";
import { useDevice } from "../DeviceFrame";
import { linesOf } from "../useProgram";

type Props = { task: ChoiceTask; onSolved: () => void };

export default function Choice({ task, onSolved }: Props) {
  const { say } = useGame();
  const show = useDevice();
  const [picked, setPicked] = useState<number | null>(null);
  const solved = picked !== null && Boolean(task.options[picked].correct);

  return (
    <>
      {task.code && (
        <pre className="code-block">
          <CodeView code={say(task.code)} />
        </pre>
      )}
      <ul className={task.screens ? "options options-screens" : "options"}>
        {task.options.map((option, index) => (
          <li key={option.text.en}>
            <button
              type="button"
              className={picked === index ? (option.correct ? "option option-right" : "option option-wrong") : "option"}
              aria-pressed={picked === index}
              disabled={solved && picked !== index}
              onClick={() => {
                setPicked(index);
                if (option.correct) {
                  if (task.screens) show?.({ lines: linesOf(say(option.text)), failed: false });
                  onSolved();
                }
                else playSound("wrong");
              }}
            >
              {say(option.text)}
            </button>
          </li>
        ))}
      </ul>
      <p className="feedback" role="status">
        {picked !== null && !solved && <RichText value={say(task.options[picked].reply)} />}
      </p>
    </>
  );
}
