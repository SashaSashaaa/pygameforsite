import { useState } from "react";
import { useGame } from "../../State/GameContext";
import type { MatchTask } from "../../types";
import { playSound } from "../../UI/sound";

type Props = { task: MatchTask; onSolved: () => void };

export default function Match({ task, onSolved }: Props) {
  const { ui, say } = useGame();
  const [left, setLeft] = useState<number | null>(null);
  const [wrong, setWrong] = useState<number | null>(null);
  const [joined, setJoined] = useState<number[]>([]);

  function join(right: number) {
    if (left === null) return;
    if (left !== right) {
      setWrong(right);
      playSound("wrong");
      return;
    }
    const next = [...joined, right];
    setJoined(next);
    setLeft(null);
    setWrong(null);
    if (next.length === task.pairs.length) onSolved();
  }

  const look = (index: number, extra: string) => (joined.includes(index) ? `match-done match-${joined.indexOf(index) % 4}` : extra);

  return (
    <>
      <div className="match">
        <ul>
          {task.pairs.map((pair, index) => (
            <li key={pair.left.en}>
              <button
                type="button"
                className={`match-left ${look(index, left === index ? "match-picked" : "")}`}
                aria-pressed={left === index}
                disabled={joined.includes(index)}
                onClick={() => {
                  setLeft(index);
                  setWrong(null);
                }}
              >
                {say(pair.left)}
              </button>
            </li>
          ))}
        </ul>
        <ul>
          {task.start.map((index) => (
            <li key={index}>
              <button
                type="button"
                className={`match-right ${look(index, wrong === index ? "option-wrong" : "")}`}
                disabled={joined.includes(index) || left === null}
                onClick={() => join(index)}
              >
                {say(task.pairs[index].right)}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <p className={wrong === null ? "match-tip" : "feedback"} role="status">
        {wrong !== null ? ui("matchWrong") : joined.length < task.pairs.length && ui(left === null ? "matchLeft" : "matchRight")}
      </p>
    </>
  );
}
