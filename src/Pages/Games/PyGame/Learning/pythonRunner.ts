import { useSyncExternalStore } from "react";

export type PythonStatus = "idle" | "loading" | "ready" | "failed";
export type PythonStep = { line: number; from: number; jars: Record<string, string> };
export type PythonResult = { output: string; error?: string; timedOut?: boolean; steps?: PythonStep[]; jars?: Record<string, string> };

const TIME_LIMIT = 5_000;

let status: PythonStatus = "idle";
let worker: Worker | null = null;
let nextId = 0;
let pending: { id: number; finish: (result: PythonResult) => void } | null = null;
const listeners = new Set<() => void>();

function setStatus(next: PythonStatus) {
  status = next;
  listeners.forEach((listener) => listener());
}

function stop(next: PythonStatus) {
  worker?.terminate();
  worker = null;
  setStatus(next);
}

export function startPython() {
  if (worker) return;
  setStatus("loading");
  worker = new Worker(new URL("./python.worker.ts", import.meta.url), { type: "module" });
  worker.onmessage = ({ data }) => {
    if (data.type === "ready") setStatus("ready");
    if (data.type === "failed") stop("failed");
    if (data.type === "result" && pending?.id === data.id) pending?.finish({ output: data.output, error: data.error, steps: data.steps, jars: data.jars });
  };
  worker.onerror = () => {
    stop("failed");
    pending?.finish({ output: "", timedOut: true });
  };
}

export function runPython(code: string, traced = false) {
  return new Promise<PythonResult>((resolve) => {
    if (!worker || status !== "ready" || pending) {
      resolve({ output: "", timedOut: true });
      return;
    }
    const id = ++nextId;
    const timer = window.setTimeout(() => {
      pending?.finish({ output: "", timedOut: true });
      stop("idle");
      startPython();
    }, TIME_LIMIT);
    pending = {
      id,
      finish(result) {
        window.clearTimeout(timer);
        pending = null;
        resolve(result);
      },
    };
    worker.postMessage({ id, code, traced });
  });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function usePythonStatus() {
  return useSyncExternalStore(subscribe, () => status);
}
