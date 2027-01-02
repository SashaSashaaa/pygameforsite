import { loadPyodide } from "pyodide";

type RunRequest = { id: number; code: string; traced?: boolean };

const OUTPUT_LIMIT = 10_000;
const STEP_LIMIT = 300;
const scope = self as unknown as {
  location: Location;
  postMessage: (message: unknown) => void;
  onmessage: ((event: MessageEvent<RunRequest>) => void) | null;
};

const indexURL = new URL(`${import.meta.env.BASE_URL}pyodide/`, scope.location.origin).href;

function readableError(message: string) {
  const lines = message.trimEnd().split("\n");
  const first = lines.findIndex((line) => line.includes('File "main.py"'));
  if (first < 0) return message.trim();
  return ["Traceback (most recent call last):", ...lines.slice(first)].join("\n");
}

async function start() {
  const python = await loadPyodide({ indexURL });
  const { follow, shelf } = python.runPython(`
import json, sys
from pyodide.ffi import to_js
from js import Object
def shelf(names):
    kept = {k: v for k, v in names.items() if not k.startswith("_") and isinstance(v, (int, float, str))}
    return json.dumps({k: (json.dumps(v, ensure_ascii=False) if isinstance(v, str) else repr(v))[:40] for k, v in kept.items()})
def follow(mark):
    def trace(frame, event, arg):
        if frame.f_code.co_filename != "main.py":
            return None
        if event == "line":
            sys.stdout.flush()
            if not mark(frame.f_lineno, shelf(frame.f_globals)):
                sys.settrace(None)
                return None
        return trace
    sys.settrace(trace)
to_js({"follow": follow, "shelf": shelf}, dict_converter=Object.fromEntries)
`);
  scope.onmessage = ({ data }) => {
    const decoder = new TextDecoder();
    let output = "";
    const steps: { line: number; from: number; jars: Record<string, string> }[] = [];
    const mark = (line: number, jars: string) => steps.push({ line: line - 1, from: output.length, jars: JSON.parse(jars) }) < STEP_LIMIT;
    python.setStdout({
      write(bytes) {
        if (output.length < OUTPUT_LIMIT) output += decoder.decode(bytes, { stream: true });
        return bytes.length;
      },
    });
    const globals = python.toPy({ __name__: "__main__" });
    let error: string | undefined;
    try {
      if (data.traced) follow(mark);
      python.runPython(data.code, { globals, filename: "main.py" });
    } catch (reason) {
      error = readableError(reason instanceof Error ? reason.message : String(reason));
    }
    python.runPython("import sys; sys.settrace(None); sys.stdout.flush()");
    const jars = data.traced ? JSON.parse(shelf(globals)) : undefined;
    globals.destroy();
    scope.postMessage({ type: "result", id: data.id, output: output.slice(0, OUTPUT_LIMIT), error, steps: data.traced ? steps : undefined, jars });
  };
  scope.postMessage({ type: "ready" });
}

start().catch(() => scope.postMessage({ type: "failed" }));
