import { useState } from "react";
import { useGame } from "../../State/GameContext";
import type { BugTask } from "../../types";
import RichText from "../../UI/RichText";
import { playSound } from "../../UI/sound";
import CodeView from "../CodeView";

type Props = { task: BugTask; onSolved: () => void };

export default function Bug({ task, onSolved }: Props) {
  const { ui, say } = useGame();
  const [picked, setPicked] = useState<number | null>(null);
  const solved = picked === task.wrong;

  return (
    <>
      <ol className="bug" aria-label={ui("bugLabel")}>
        {task.lines.map((line, index) => (
          <li key={index}>
            <button
              type="button"
              className={picked !== index ? "" : solved ? "option-right" : "option-wrong"}
              aria-pressed={picked === index}
              disabled={solved && picked !== index}
              onClick={() => {
                setPicked(index);
                if (index === task.wrong) onSolved();
                else playSound("wrong");
              }}
            >
              <b>{index + 1}</b>
              <span>
                <CodeView code={say(line.code)} />
              </span>
            </button>
          </li>
        ))}
      </ol>
      <p className="feedback" role="status">
        {picked !== null && !solved && <RichText value={say(task.lines[picked].reply)} />}
      </p>
    </>
  );
}
