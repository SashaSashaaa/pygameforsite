import type { CSSProperties } from "react";
import { LEVELS_PER_SECTOR, sectors } from "../Data/sectors";
import { levels } from "../Levels";
import { useGame } from "../State/GameContext";
import PageFrame from "./PageFrame";

type Props = { onBack: () => void; onPlay: (level: number) => void };

export default function DepthMap({ onBack, onPlay }: Props) {
  const { game, ui, say } = useGame();

  return (
    <PageFrame title={ui("map")} className="map" onBack={onBack}>
      <p className="page-lead">{ui("mapHint")}</p>
      <ol className="map-sectors">
        {sectors.map((sector, sectorIndex) => (
          <li key={sector.depth} style={{ "--sector": sectorIndex } as CSSProperties}>
            <span className="map-depth">−{sector.depth} {ui("meters")}</span>
            <div>
              <h2>{say(sector.name)}</h2>
              <ol className="portholes">
                {Array.from({ length: LEVELS_PER_SECTOR }, (_, index) => {
                  const id = sectorIndex * LEVELS_PER_SECTOR + index + 1;
                  const level = levels.find((item) => item.id === id);
                  const done = game.completed.includes(id);
                  const open = Boolean(level) && (id === 1 || done || game.completed.includes(id - 1));
                  const state = done ? "done" : open ? "open" : "locked";
                  const name = level ? `${ui("level")} ${id}. ${say(level.title)}` : `${ui("level")} ${id}`;
                  return (
                    <li key={id}>
                      <button
                        type="button"
                        className={`porthole porthole-${state}`}
                        disabled={!open}
                        aria-label={`${name}, ${ui(state)}`}
                        title={name}
                        onClick={() => onPlay(id)}
                      >
                        {id}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </li>
        ))}
      </ol>
    </PageFrame>
  );
}
