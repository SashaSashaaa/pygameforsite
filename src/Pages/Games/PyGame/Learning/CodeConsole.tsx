import type { ReactNode, UIEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { useGame } from "../State/GameContext";
import RichText from "../UI/RichText";
import CodeView from "./CodeView";
import { explainError } from "./explainError";
import type { PythonResult } from "./pythonRunner";
import { runPython, startPython, usePythonStatus } from "./pythonRunner";

const symbols = ["(", ")", '"', "'", ",", "=", ":", "#"];

type Props = { starter: string; onResult?: (result: PythonResult, code: string) => void; onEdit?: () => void; children?: ReactNode };

export default function CodeConsole({ starter, onResult, onEdit, children }: Props) {
  const { ui, say } = useGame();
  const status = usePythonStatus();
  const [code, setCode] = useState(starter);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<PythonResult | null>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const mirror = useRef<HTMLPreElement>(null);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    startPython();
    return () => {
      alive.current = false;
    };
  }, []);

  function edit(next: string) {
    setCode(next);
    setResult(null);
    onEdit?.();
  }

  async function run() {
    if (running || status !== "ready") return;
    setRunning(true);
    const next = await runPython(code);
    if (!alive.current) return;
    setRunning(false);
    setResult(next);
    onResult?.(next, code);
  }

  function insert(symbol: string) {
    const area = field.current;
    if (!area) return;
    const { selectionStart, selectionEnd } = area;
    edit(code.slice(0, selectionStart) + symbol + code.slice(selectionEnd));
    requestAnimationFrame(() => {
      area.focus();
      area.setSelectionRange(selectionStart + symbol.length, selectionStart + symbol.length);
    });
  }

  function follow(event: UIEvent<HTMLTextAreaElement>) {
    if (!mirror.current) return;
    mirror.current.scrollTop = event.currentTarget.scrollTop;
    mirror.current.scrollLeft = event.currentTarget.scrollLeft;
  }

  return (
    <div className="console">
      <div className="console-editor">
        <pre ref={mirror} aria-hidden="true">
          <CodeView code={`${code}\n`} />
        </pre>
        <textarea
          ref={field}
          aria-label={ui("editor")}
          value={code}
          rows={Math.max(3, code.split("\n").length)}
          wrap="off"
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          onChange={(event) => edit(event.target.value.replace(/[“”„]/g, '"').replace(/[‘’]/g, "'"))}
          onScroll={follow}
          onKeyDown={(event) => {
            if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
              event.preventDefault();
              void run();
            }
          }}
        />
      </div>
      <div className="console-symbols" role="group" aria-label={ui("symbols")}>
        {symbols.map((symbol) => (
          <button
            key={symbol}
            type="button"
            onPointerDown={(event) => event.preventDefault()}
            onClick={() => insert(symbol)}
          >
            {symbol}
          </button>
        ))}
      </div>
      <div className="row console-actions">
        {status === "failed" ? (
          <button type="button" className="button button-main" onClick={startPython}>
            {ui("retry")}
          </button>
        ) : (
          <button type="button" className="button button-main" disabled={status !== "ready" || running} onClick={run}>
            {running ? ui("running") : status === "ready" ? ui("run") : ui("loadingPython")}
          </button>
        )}
        {code !== starter && starter && (
          <button type="button" className="button button-quiet" onClick={() => edit(starter)}>
            {ui("restoreCode")}
          </button>
        )}
      </div>
      <div className="console-output" role="status" aria-label={ui("terminal")}>
        {status === "failed" && <p>{ui("pythonFailed")}</p>}
        {!result && status !== "failed" && <p className="console-empty">{ui("terminalEmpty")}</p>}
        {result?.output && (
          <pre className="console-lines">
            {result.output
              .replace(/\n$/, "")
              .split("\n")
              .map((line, index) => (
                <span key={index} style={{ animationDelay: `${Math.min(index, 8) * 160}ms` }}>
                  {line || "\u00a0"}
                </span>
              ))}
          </pre>
        )}
        {result?.timedOut && <p>{ui("timedOut")}</p>}
        {result?.error && (
          <>
            <p className="console-explain">
              <RichText value={say(explainError(result.error))} />
            </p>
            <pre className="console-error">{result.error}</pre>
          </>
        )}
      </div>
      {children}
    </div>
  );
}
