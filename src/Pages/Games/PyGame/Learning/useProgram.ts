import { useEffect, useRef, useState } from "react";
import { playSound } from "../UI/sound";
import { useDevice } from "./DeviceFrame";
import type { PythonResult } from "./pythonRunner";
import { runPython, startPython, usePythonStatus } from "./pythonRunner";
import type { WalkStep } from "./slowWalk";
import { slowWalk } from "./slowWalk";

const LOOK = 380;
const WATCH = 900;
const SKIP = 620;
const DOUBLE_CLICK = 500;

export const linesOf = (output: string) => (output ? output.replace(/\n$/, "").split("\n") : []);

export function useProgram() {
  const status = usePythonStatus();
  const device = useDevice();
  const [running, setRunning] = useState(false);
  const [at, setAt] = useState<WalkStep | null>(null);
  const alive = useRef(true);
  const wake = useRef<(() => void) | null>(null);
  const hurried = useRef(false);
  const began = useRef(0);

  useEffect(() => {
    alive.current = true;
    startPython();
    return () => {
      alive.current = false;
      wake.current?.();
    };
  }, []);

  const wait = (time: number) =>
    new Promise<void>((resolve) => {
      if (hurried.current || !alive.current) return resolve();
      const timer = window.setTimeout(resolve, time);
      wake.current = () => {
        window.clearTimeout(timer);
        resolve();
      };
    });

  function hurry() {
    if (performance.now() - began.current < DOUBLE_CLICK) return;
    hurried.current = true;
    wake.current?.();
  }

  async function play(code: string, result: PythonResult) {
    hurried.current = false;
    device?.show({ lines: [], failed: false, jars: {} });
    let shown = 0;
    let kept = "{}";
    for (const step of slowWalk(code, result)) {
      if (hurried.current || !alive.current) break;
      setAt(step);
      await wait(step.skipped ? SKIP : LOOK);
      if (hurried.current || !alive.current) break;
      const lines = linesOf(step.output);
      const jars = JSON.stringify(step.jars);
      if (lines.length === shown && jars === kept) continue;
      shown = lines.length;
      kept = jars;
      playSound("fit");
      device?.show({ lines, jars: step.jars }, true);
      await wait(WATCH);
    }
  }

  async function run(code: string, finish: (result: PythonResult) => void) {
    if (running || status !== "ready") return;
    setRunning(true);
    began.current = performance.now();
    if (device && !device.slow) playSound("signal");
    const result = await runPython(code, device?.slow);
    if (device?.slow && !result.timedOut && alive.current) await play(code, result);
    if (!alive.current) return;
    setAt(null);
    setRunning(false);
    device?.show({ lines: linesOf(result.output), failed: Boolean(result.error || result.timedOut), ...(result.jars && { jars: result.jars }) }, device.slow);
    finish(result);
  }

  return { status, running, run, at, onHurry: at ? hurry : undefined };
}
