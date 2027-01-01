import corridor from "../../assets/corridor.webp";
import pumpRoom from "../../assets/pump-room.webp";
import { useGame } from "../../State/GameContext";
import type { SceneProps } from "../../types";
import Backdrop from "../../UI/Backdrop";
import LiveLayer from "../../UI/Live/LiveLayer";
import { useSceneSounds } from "../../UI/useSceneSounds";
import "./corridor.css";

const near = { ua: "НАСОСНА", en: "PUMPS" };
const far = { ua: "СКЛАД", en: "STORE" };

const load = () => import("./live");

export default function CorridorScene({ solved, done: finished, arrived }: SceneProps) {
  const { say } = useGame();
  useSceneSounds({ loop: "station", solved, done: finished });
  const farFixed = solved > 2;

  return (
    <Backdrop image={corridor} water={false} focus={arrived ? 50 : 80}>
      <LiveLayer image={corridor} load={load} solved={solved} done={finished} />
      <i className={finished ? "corridor-door corridor-on" : "corridor-door"} />
      <svg className="corridor-signs" viewBox="0 0 1536 1024">
        <g transform="matrix(1 -0.41 0 1 1238 100)">
          <rect className={finished ? "corridor-still" : "corridor-noise"} width="114" height="67" />
          <text className={finished ? "corridor-word corridor-on" : "corridor-word"} x="57" y="46" fontSize="33" textLength="100" lengthAdjust="spacingAndGlyphs">
            {say(near)}
          </text>
        </g>
        <g transform="matrix(1 -0.44 0 1 1012 231)">
          <rect className={farFixed ? "corridor-still" : "corridor-noise"} width="44" height="39" />
          <text className={farFixed ? "corridor-word corridor-on" : "corridor-word"} x="22" y="26" fontSize="17" textLength="38" lengthAdjust="spacingAndGlyphs">
            {say(far)}
          </text>
        </g>
        <g className={finished ? "corridor-plate corridor-on" : "corridor-plate"} transform="matrix(1 -0.13 0 1 1262 335)">
          <rect width="96" height="54" rx="6" />
          <text x="48" y="38" fontSize="28" textLength="80" lengthAdjust="spacingAndGlyphs">
            {say(near)}
          </text>
        </g>
      </svg>
      <img src={pumpRoom} alt="" className={arrived ? "corridor-next corridor-on" : "corridor-next"} />
    </Backdrop>
  );
}
