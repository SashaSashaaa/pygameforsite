import type { ReactNode } from "react";
import { useRef, useState } from "react";
import { useGame } from "../State/GameContext";
import CodeRows from "./CodeRows";
import { useDevice } from "./DeviceFrame";
import ProblemNote from "./ProblemNote";
import type { PythonResult } from "./pythonRunner";
import RunButton from "./RunButton";
import { linesOf, useProgram } from "./useProgram";

const symbols = ["(", ")", "\"", "'", ",", "=", ":", "#", "\\"];

type Props = { starter: string; onResult?: (result: PythonResult, code: string) => void; onEdit?: () => void; children?: ReactNode };

export default function CodeConsole({ starter, onResult, onEdit, children }: Props) {
  const { ui } = useGame();
  const device = useDevice();
  const { status, running, run, at, onHurry } = useProgram();
  const [code, setCode] = useState(starter);
  const [result, setResult] = useState<PythonResult | null>(null);
  const field = useRef<HTMLTextAreaElement>(null);

  function edit(next: string) {
    setCode(next);
    setResult(null);
    onEdit?.();
  }

  function start() {
    if (window.matchMedia("(pointer: coarse)").matches) field.current?.blur();
    void run(code, (next) => {
      setResult(next);
      onResult?.(next, code);
    });
  }

  function insert(symbol: string) {
    const area = field.current;
    if (!area || running) return;
    const { selectionStart, selectionEnd } = area;
    edit(code.slice(0, selectionStart) + symbol + code.slice(selectionEnd));
    requestAnimationFrame(() => {
      area.focus();
      area.setSelectionRange(selectionStart + symbol.length, selectionStart + symbol.length);
    });
  }

  return (
    <div className="console">
      <div className="console-editor">
        <pre aria-hidden="true">
          <CodeRows code={code} at={at} />
        </pre>
        <textarea
          ref={field}
          aria-label={ui("editor")}
          value={code}
          readOnly={running}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          onChange={(event) => edit(event.target.value.replace(/[“”„]/g, '"').replace(/[‘’]/g, "'"))}
          onKeyDown={(event) => {
            if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
              event.preventDefault();
              start();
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
        <RunButton running={running} onRun={start} onHurry={onHurry} />
        {!running && code !== starter && starter && (
          <button type="button" className="button button-quiet" onClick={() => edit(starter)}>
            {ui("restoreCode")}
          </button>
        )}
      </div>
      {(!device || status === "failed" || result?.error || result?.timedOut) && (
        <div className="console-output" role="status" aria-label={ui("terminal")}>
          {status === "failed" && <p>{ui("pythonFailed")}</p>}
          {!result && status !== "failed" && <p className="console-empty">{ui("terminalEmpty")}</p>}
          {!device && result?.output && (
            <pre className="console-lines">
              {linesOf(result.output).map((line, index) => (
                <span key={index} style={{ animationDelay: `${Math.min(index, 8) * 160}ms` }}>
                  {line || "\u00a0"}
                </span>
              ))}
            </pre>
          )}
          {result && <ProblemNote result={result} />}
        </div>
      )}
      {children}
    </div>
  );
}
