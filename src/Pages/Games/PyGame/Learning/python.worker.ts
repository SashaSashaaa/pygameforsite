import { loadPyodide } from "pyodide";

type RunRequest = { id: number; code: string };

const OUTPUT_LIMIT = 10_000;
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
  scope.onmessage = ({ data }) => {
    const decoder = new TextDecoder();
    let output = "";
    python.setStdout({
      write(bytes) {
        if (output.length < OUTPUT_LIMIT) output += decoder.decode(bytes, { stream: true });
        return bytes.length;
      },
    });
    const globals = python.toPy({ __name__: "__main__" });
    let error: string | undefined;
    try {
      python.runPython(data.code, { globals, filename: "main.py" });
    } catch (reason) {
      error = readableError(reason instanceof Error ? reason.message : String(reason));
    }
    python.runPython("import sys; sys.stdout.flush()");
    globals.destroy();
    scope.postMessage({ type: "result", id: data.id, output: output.slice(0, OUTPUT_LIMIT), error });
  };
  scope.postMessage({ type: "ready" });
}

start().catch(() => scope.postMessage({ type: "failed" }));
