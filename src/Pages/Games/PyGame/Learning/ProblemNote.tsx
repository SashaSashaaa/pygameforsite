import { useGame } from "../State/GameContext";
import RichText from "../UI/RichText";
import { explainError } from "./explainError";
import type { PythonResult } from "./pythonRunner";

export default function ProblemNote({ result }: { result: PythonResult }) {
  const { ui, say } = useGame();
  return (
    <>
      {result.timedOut && <p>{ui("timedOut")}</p>}
      {result.error && (
        <>
          <p className="console-explain">
            <RichText value={say(explainError(result.error))} />
          </p>
          <pre className="console-error">{result.error}</pre>
        </>
      )}
    </>
  );
}
