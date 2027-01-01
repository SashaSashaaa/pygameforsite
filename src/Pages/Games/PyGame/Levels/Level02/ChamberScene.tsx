import airlock from "../../assets/airlock.webp";
import chamber from "../../assets/chamber.webp";
import corridor from "../../assets/corridor.webp";
import type { SceneProps } from "../../types";
import Backdrop from "../../UI/Backdrop";
import Gateway, { type Hole, usePassed } from "../../UI/Gateway";
import LiveLayer from "../../UI/Live/LiveLayer";
import { useSceneSounds } from "../../UI/useSceneSounds";
import AirlockWall from "../Level01/AirlockWall";
import "./chamber.css";

const outer: Hole = { x: 55.5, y: 42.1, width: 20.7, height: 36, zoom: 6.6 };
const inner: Hole = { x: 49.8, y: 40, width: 30.4, height: 46.2, zoom: 4.8 };
const bulbs = [[588, 345], [556, 205], [700, 150], [860, 112], [1098, 165]];
const foam = [18, 20, 23, 25, 28, 30];

const load = () => import("./live");
const loadSea = () => import("../Level01/live");
const loadCorridor = () => import("../Level03/live");

export default function ChamberScene({ solved, done, place }: SceneProps) {
  const sailing = place > 0;
  const walking = place > 1;
  const inChamber = usePassed(sailing);
  const inCorridor = usePassed(walking);

  useSceneSounds({
    loop: done ? "station" : "sea",
    often: done ? "drop" : "bubbles",
    solved,
    onSolved: [{ sound: "current", after: 350 }],
    done,
    onDone: [{ sound: "drain", after: 0 }, { sound: "steam", after: 3_400 }],
    place,
    onPlace: [
      [{ sound: "airlock", after: 100 }, { sound: "bubbles", after: 1_600 }, { sound: "bubbles", after: 2_700 }],
      [{ sound: "airlock", after: 100 }],
    ],
  });

  const water = done ? "chamber-water chamber-drained" : solved > 4 ? "chamber-water chamber-low" : solved > 3 ? "chamber-water chamber-half" : "chamber-water";
  return (
    <Backdrop image={chamber} water={!done} focus={inChamber ? 50 : 56}>
      <div className={`chamber-corridor${done ? " chamber-ready" : ""}${walking ? " chamber-entered" : ""}`}>
        <img src={corridor} alt="" />
        {inCorridor && <LiveLayer image={corridor} load={loadCorridor} solved={0} done={false} />}
      </div>
      {!inCorridor && (
        <div className={inChamber ? "chamber-inside" : sailing ? "chamber-inside chamber-sailing" : "chamber-inside chamber-outside"}>
          <Gateway
            image={chamber}
            hole={inner}
            ready={done}
            entered={walking}
            door={<i className={done ? "chamber-wheel chamber-turn" : "chamber-wheel"} style={{ backgroundImage: `url(${chamber})` }} />}
          >
            {inChamber && <LiveLayer image={chamber} load={load} solved={solved} done={done} paused={walking} />}
            <i className={done ? "chamber-glow chamber-on" : "chamber-glow"} />
            <div className={water}>
              <i />
              <i />
            </div>
            {inChamber && solved > 0 && !done && (
              <div key={solved} className="chamber-foam">
                {foam.map((left, index) => (
                  <i key={left} style={{ left: `${left}%`, animationDelay: `${index * 110}ms` }} />
                ))}
              </div>
            )}
          </Gateway>
        </div>
      )}
      {!inChamber && (
        <Gateway image={airlock} hole={outer} ready entered={sailing}>
          <svg className="chamber-bulbs" viewBox="0 0 1536 1024">
            <radialGradient id="chamber-bulb">
              <stop offset="0" stopColor="#fff3d6" />
              <stop offset="0.16" stopColor="#ffcf87" stopOpacity="0.8" />
              <stop offset="1" stopColor="#ffb35c" stopOpacity="0" />
            </radialGradient>
            {bulbs.map(([x, y]) => (
              <circle key={x} cx={x} cy={y} r="80" fill="url(#chamber-bulb)" />
            ))}
          </svg>
          <LiveLayer image={airlock} load={loadSea} solved={6} done paused={sailing} />
          <AirlockWall solved={6} done />
        </Gateway>
      )}
    </Backdrop>
  );
}
