import { useEffect, useRef } from "react";
import { playSound, setLoop, type SoundName } from "./sound";

const REST = 9_000;
const SPREAD = 9_000;

type Cue = { sound: SoundName; after: number };
type Props = { loop: SoundName; often?: SoundName; solved: number; onSolved?: Cue[]; done: boolean; onDone?: Cue[]; arrived?: boolean; onArrived?: Cue[] };

export function useSceneSounds({ loop, often, solved, onSolved, done, onDone, arrived = false, onArrived }: Props) {
  const before = useRef({ solved, done, arrived });
  const timers = useRef<number[]>([]);

  useEffect(() => setLoop(loop), [loop]);
  useEffect(
    () => () => {
      setLoop(null);
      timers.current.forEach(window.clearTimeout);
    },
    [],
  );

  useEffect(() => {
    const cues = [
      ...((solved > before.current.solved && onSolved) || []),
      ...((done && !before.current.done && onDone) || []),
      ...((arrived && !before.current.arrived && onArrived) || []),
    ];
    timers.current.push(...cues.map(({ sound, after }) => window.setTimeout(playSound, after, sound)));
    before.current = { solved, done, arrived };
  });

  useEffect(() => {
    if (!often) return;
    let timer = 0;
    const wait = () => {
      timer = window.setTimeout(() => {
        playSound(often);
        wait();
      }, REST + Math.random() * SPREAD);
    };
    wait();
    return () => window.clearTimeout(timer);
  }, [often]);
}
