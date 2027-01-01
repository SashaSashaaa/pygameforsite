import { useEffect, useRef, useState } from "react";
import { playSound } from "../UI/sound";
import { useDevice } from "./DeviceFrame";
import type { PythonResult } from "./pythonRunner";
import { runPython, startPython, usePythonStatus } from "./pythonRunner";

export const linesOf = (output: string) => (output ? output.replace(/\n$/, "").split("\n") : []);

export function useProgram() {
  const status = usePythonStatus();
  const show = useDevice();
  const [running, setRunning] = useState(false);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    startPython();
    return () => {
      alive.current = false;
    };
  }, []);

  async function run(code: string, finish: (result: PythonResult) => void) {
    if (running || status !== "ready") return;
    setRunning(true);
    if (show) playSound("signal");
    const result = await runPython(code);
    if (!alive.current) return;
    setRunning(false);
    show?.({ lines: linesOf(result.output), failed: Boolean(result.error || result.timedOut) });
    finish(result);
  }

  return { status, running, run };
}
