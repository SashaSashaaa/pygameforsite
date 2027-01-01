import type { CSSProperties } from "react";
import { useRef, useState } from "react";
import { useGame } from "../State/GameContext";
import type { Explore } from "../types";
import RichText from "../UI/RichText";
import Torch from "./Torch";

type Props = { explore: Explore; onNext: () => void };

export default function ExploreView({ explore, onNext }: Props) {
  const { ui, say } = useGame();
  const [picked, setPicked] = useState<number | null>(null);
  const [seen, setSeen] = useState<number[]>([]);
  const plate = useRef<HTMLDivElement>(null);
  const all = seen.length === explore.spots.length;

  function look(index: number) {
    setPicked(index);
    if (!seen.includes(index)) setSeen([...seen, index]);
  }

  return (
    <>
      <div className={explore.dark ? "spots spots-dark" : "spots"} aria-hidden="true" style={{ "--focus": `-${explore.focus ?? 50}%` } as CSSProperties}>
        {explore.dark && <Torch plate={plate} picked={picked} off={all} />}
        <div ref={plate} className="backdrop-plate">
          {explore.spots.map((spot, index) => (
            <button
              key={spot.name.en}
              type="button"
              tabIndex={-1}
              className={`spot ${seen.includes(index) ? "spot-seen" : ""} ${picked === index ? "spot-picked" : ""}`}
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              onClick={() => look(index)}
            >
              {spot.icon}
            </button>
          ))}
        </div>
      </div>
      <div className="level-bottom level-panel">
        <section className="explore">
          <h1>{ui("explore")}</h1>
          <p className="explore-text" aria-live="polite">
            {picked === null ? ui(explore.dark ? "torchHint" : "exploreHint") : <RichText key={picked} value={say(explore.spots[picked].text)} />}
          </p>
          <div className="explore-list">
            {explore.spots.map((spot, index) => (
              <button
                key={spot.name.en}
                type="button"
                className={seen.includes(index) ? "chip chip-seen" : "chip"}
                aria-pressed={picked === index}
                onClick={() => look(index)}
              >
                <span aria-hidden="true">{seen.includes(index) ? "✅" : spot.icon}</span> {say(spot.name)}
              </button>
            ))}
            <button type="button" className={all ? "button button-main" : "button button-next"} onClick={onNext}>
              {ui("next")}
            </button>
          </div>
        </section>
      </div>
    </>
  );
}
