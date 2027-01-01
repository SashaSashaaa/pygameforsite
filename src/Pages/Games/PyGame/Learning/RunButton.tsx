import { useGame } from "../State/GameContext";
import { startPython, usePythonStatus } from "./pythonRunner";

export default function RunButton({ running, onRun }: { running: boolean; onRun: () => void }) {
  const { ui } = useGame();
  const status = usePythonStatus();

  if (status === "failed")
    return (
      <button type="button" className="button button-main" onClick={startPython}>
        {ui("retry")}
      </button>
    );
  return (
    <button type="button" className="button button-main" disabled={status !== "ready" || running} onClick={onRun}>
      {running ? ui("running") : status === "ready" ? ui("run") : ui("loadingPython")}
    </button>
  );
}
