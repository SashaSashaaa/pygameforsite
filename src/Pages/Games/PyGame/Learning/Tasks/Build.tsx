import { useState } from "react";
import { useGame } from "../../State/GameContext";
import type { BuildTask } from "../../types";
import { playSound } from "../../UI/sound";
import CodeView from "../CodeView";

type Props = { task: BuildTask; onSolved: () => void };

export default function Build({ task, onSolved }: Props) {
  const { ui, say } = useGame();
  const [placed, setPlaced] = useState<number[]>([]);
  const [wrong, setWrong] = useState<number | null>(null);
  const [solved, setSolved] = useState(false);
  const all = [...task.pieces, ...task.extra].map(say);
  const built = placed.map((piece) => all[piece]);

  function change(next: number[]) {
    setPlaced(next);
    setWrong(null);
  }

  function check() {
    const mistake = built.findIndex((piece, index) => index >= task.pieces.length || piece !== all[index]);
    if (mistake < 0 && built.length === task.pieces.length) {
      setSolved(true);
      onSolved();
      return;
    }
    setWrong(mistake < 0 ? built.length : mistake);
    playSound("wrong");
  }

  return (
    <>
      <div className={solved ? "code-block build-line build-solved" : "code-block build-line"} role="group" aria-label={ui("buildLine")}>
        {placed.length === 0 && <span className="build-empty">{ui("buildEmpty")}</span>}
        {solved && <CodeView code={built.join("")} />}
        {!solved &&
          placed.map((piece, index) => (
            <button
              key={piece}
              type="button"
              className={wrong === index ? "piece piece-wrong" : "piece"}
              aria-label={`${ui("buildRemove")}: ${all[piece]}`}
              onClick={() => change(placed.filter((item) => item !== piece))}
            >
              {all[piece]}
            </button>
          ))}
      </div>
      {!solved && (
        <div className="build-tray" role="group" aria-label={ui("buildTray")}>
          {task.start.map((piece) => (
            <button key={piece} type="button" className="piece" disabled={placed.includes(piece)} onClick={() => change([...placed, piece])}>
              {all[piece]}
            </button>
          ))}
        </div>
      )}
      <p className="feedback" role="status">
        {wrong !== null && ui(wrong < placed.length ? "buildWrong" : "buildShort")}
      </p>
      {!solved && (
        <button type="button" className="button button-main" disabled={placed.length === 0} onClick={check}>
          {ui("check")}
        </button>
      )}
    </>
  );
}
