import pumpRoom from "../../assets/pump-room.webp";
import { useGame } from "../../State/GameContext";
import type { SceneProps } from "../../types";
import Backdrop from "../../UI/Backdrop";
import LiveLayer from "../../UI/Live/LiveLayer";
import { useSceneSounds } from "../../UI/useSceneSounds";
import "./pump.css";

const room = { ua: "НАСОСНА", en: "PUMPS" };

const load = () => import("./live");

export default function PumpScene({ solved, done }: SceneProps) {
  const { say } = useGame();
  useSceneSounds({ loop: "station", often: "steam", solved, onSolved: [{ sound: "current", after: 350 }], done });
  const gauges = [
    { x: 618, kept: solved > 0, word: done ? "15" : "12", angle: done ? 38 : 8 },
    { x: 711, kept: solved > 2, word: "7", angle: -38 },
    { x: 805, kept: done, word: say(room), angle: 0 },
  ];
  const saved = gauges.filter((gauge) => gauge.kept).length;

  return (
    <Backdrop image={pumpRoom} water={false}>
      <LiveLayer image={pumpRoom} load={load} solved={solved} done={done} />
      <i className={done ? "pump-glow pump-on" : "pump-glow"} />
      <svg className={done ? "pump-console pump-done" : "pump-console"} viewBox="0 0 1536 1024">
        {gauges.map((gauge, index) => (
          <g key={gauge.x} className={gauge.kept ? "pump-gauge pump-kept" : "pump-gauge"} transform={`translate(${gauge.x} 395)`}>
            <circle r="31" />
            {index < 2 ? (
              <>
                <path d="M-22 10A24 24 0 1 1 22 10" />
                <line y2="-20" style={{ transform: `rotate(${gauge.kept ? gauge.angle : -110}deg)` }} />
                <text y="25" fontSize="21">{gauge.word}</text>
              </>
            ) : (
              <text y="6" fontSize="16" textLength="50" lengthAdjust="spacingAndGlyphs">{gauge.word}</text>
            )}
          </g>
        ))}
        <text key={saved} className="pump-count" x="913" y="410" fontSize="40">
          {saved}/3
        </text>
      </svg>
    </Backdrop>
  );
}
