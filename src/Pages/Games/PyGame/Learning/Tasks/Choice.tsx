import { useState } from "react";
import { useGame } from "../../State/GameContext";
import type { ChoiceTask } from "../../types";
import RichText from "../../UI/RichText";
import { playSound } from "../../UI/sound";
import CodeView from "../CodeView";

type Props = { task: ChoiceTask; onSolved: () => void };

export default function Choice({ task, onSolved }: Props) {
  const { say } = useGame();
  const [picked, setPicked] = useState<number | null>(null);
  const solved = picked !== null && Boolean(task.options[picked].correct);

  return (
    <>
      {task.code && (
        <pre className="code-block">
          <CodeView code={say(task.code)} />
        </pre>
      )}
      <ul className="options">
        {task.options.map((option, index) => (
          <li key={option.text.en}>
            <button
              type="button"
              className={picked === index ? (option.correct ? "option option-right" : "option option-wrong") : "option"}
              aria-pressed={picked === index}
              disabled={solved && picked !== index}
              onClick={() => {
                setPicked(index);
                if (option.correct) onSolved();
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
