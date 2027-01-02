import { useState } from "react";
import { useGame } from "../../State/GameContext";
import type { MountTask } from "../../types";
import { playSound } from "../../UI/sound";
import CodeView from "../CodeView";
import { useDevice } from "../DeviceFrame";
import RunButton from "../RunButton";
import { useProgram } from "../useProgram";

type Props = { task: MountTask; onSolved: () => void };

export default function Mount({ task, onSolved }: Props) {
  const { ui, say } = useGame();
  const device = useDevice();
  const { running, run } = useProgram();
  const [placed, setPlaced] = useState<number[]>([]);
  const [wrong, setWrong] = useState<{ piece: number; turn: number } | null>(null);
  const [solved, setSolved] = useState(false);
  const all = [...task.pieces, ...task.extra].map(say);
  const ready = placed.length === task.pieces.length;

  function place(piece: number) {
    if (all[piece] !== all[placed.length]) {
      setWrong({ piece, turn: (wrong?.turn ?? 0) + 1 });
      playSound("wrong");
      return;
    }
    setPlaced([...placed, piece]);
    setWrong(null);
    playSound("fit");
    device?.show({ power: (placed.length + 1) / task.pieces.length });
  }

  return (
    <>
      <p className="mount-pattern">
        {ui("mountPattern")} <CodeView code={say(task.pattern)} />
      </p>
      <ol className="mount" aria-label={ui("buildLine")}>
        {task.sockets.map((socket, index) => (
          <li key={index} className={index < placed.length ? "socket socket-on" : index === placed.length ? "socket socket-next" : "socket"}>
            <b>{index < placed.length ? all[placed[index]] : ""}</b>
            <small>{say(socket)}</small>
          </li>
        ))}
      </ol>
      {!ready && (
        <div className="build-tray" role="group" aria-label={ui("buildTray")}>
          {task.start.map((piece) => (
            <button
              key={wrong?.piece === piece ? `${piece}-${wrong.turn}` : piece}
              type="button"
              data-sound="none"
              className={wrong?.piece === piece ? "piece piece-wrong" : "piece"}
              disabled={placed.includes(piece)}
              onClick={() => place(piece)}
            >
              {all[piece]}
            </button>
          ))}
        </div>
      )}
      <p className="feedback" role="status">{wrong && ui("mountWrong")}</p>
      {ready && !solved && (
        <>
          <p>{ui("mountReady")}</p>
          <RunButton
            running={running}
            onRun={() =>
              void run(task.pieces.map(say).join(""), (result) => {
                if (result.error || result.timedOut) return;
                setSolved(true);
                onSolved();
              })
            }
          />
        </>
      )}
    </>
  );
}
