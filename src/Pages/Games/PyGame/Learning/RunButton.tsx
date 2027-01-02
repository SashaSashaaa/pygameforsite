import { useGame } from "../State/GameContext";
import { startPython, usePythonStatus } from "./pythonRunner";

export default function RunButton({ running, onRun, onHurry }: { running: boolean; onRun: () => void; onHurry?: () => void }) {
  const { ui } = useGame();
  const status = usePythonStatus();

  if (status === "failed")
    return (
      <button type="button" className="button button-main" onClick={startPython}>
        {ui("retry")}
      </button>
    );
  if (onHurry)
    return (
      <button type="button" className="button button-quiet" onClick={onHurry}>
        {ui("showAll")}
      </button>
    );
  return (
    <button type="button" className="button button-main" disabled={status !== "ready" || running} onClick={onRun}>
      {running ? ui("running") : status === "ready" ? ui("run") : ui("loadingPython")}
    </button>
  );
}
