import { useEffect, useRef, useState } from "react";
import { createStage } from "./createStage";
import type { StageProps } from "./types";

type Stage = Awaited<ReturnType<typeof createStage>>;

export default function PrologueStage({ place, mood, words, calm }: StageProps) {
  const host = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<Stage | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let live = true;
    let made: Stage | null = null;
    createStage(host.current!, () => setReady(true))
      .then((next) => {
        made = next;
        if (live) setStage(next);
        else next.destroy();
      })
      .catch((reason) => console.warn("Prologue animation is off", reason));
    return () => {
      live = false;
      made?.destroy();
    };
  }, []);

  useEffect(() => stage?.setWords(words), [stage, words]);
  useEffect(() => stage?.show(place, mood, calm), [stage, place, mood, calm]);

  return <div ref={host} className={ready ? "stage stage-ready" : "stage"} />;
}
