import { useEffect, useRef, useState } from "react";
import { useCalm } from "../useCalm";
import type { createLive, MakeLive } from "./createLive";

type Live = Awaited<ReturnType<typeof createLive>>;
type Props = { image: string; load: () => Promise<{ default: MakeLive }>; solved: number; done: boolean; paused?: boolean };

export default function LiveLayer({ image, load, solved, done, paused = false }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const start = useRef({ image, load, solved, done });
  const [live, setLive] = useState<Live | null>(null);
  const calm = useCalm();

  useEffect(() => {
    let open = true;
    let made: Live | null = null;
    const first = start.current;
    Promise.all([import("./createLive"), first.load()])
      .then(([{ createLive: create }, { default: make }]) => (open ? create(host.current!, first.image, make, first) : null))
      .then((next) => {
        made = next;
        if (open) setLive(next);
        else next?.destroy();
      })
      .catch((reason) => console.warn("Level animation is off", reason));
    return () => {
      open = false;
      made?.destroy();
    };
  }, []);

  useEffect(() => live?.show({ solved, done }, calm), [live, solved, done, calm]);
  useEffect(() => {
    if (paused) live?.pause();
  }, [live, paused]);

  return <div ref={host} className={live ? "live live-ready" : "live"} />;
}
