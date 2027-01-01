import { useEffect, useState } from "react";
import chamber from "../../assets/chamber.webp";
import corridor from "../../assets/corridor.webp";
import type { SceneProps } from "../../types";
import Backdrop from "../../UI/Backdrop";
import LiveLayer from "../../UI/Live/LiveLayer";
import { useCalm } from "../../UI/useCalm";
import { useSceneSounds } from "../../UI/useSceneSounds";
import "./chamber.css";

const ENTRY_TIME = 4_600;
const foam = [18, 20, 23, 25, 28, 30];

const load = () => import("./live");
const loadCorridor = () => import("../Level03/live");

export default function ChamberScene({ solved, done, arrived }: SceneProps) {
  const calm = useCalm();
  const [inside, setInside] = useState(arrived);
  const open = done ? " chamber-ready" : "";
  const entered = arrived ? `${open} chamber-entered` : open;

  useSceneSounds({
    loop: done ? "station" : "sea",
    often: done ? "drop" : "bubbles",
    solved,
    onSolved: [{ sound: "current", after: 350 }],
    done,
    onDone: [{ sound: "drain", after: 0 }, { sound: "steam", after: 3_400 }],
    arrived,
    onArrived: [{ sound: "airlock", after: 100 }],
  });

  useEffect(() => {
    const timer = window.setTimeout(setInside, arrived && !calm ? ENTRY_TIME : 0, arrived);
    return () => window.clearTimeout(timer);
  }, [arrived, calm]);

  const water = done ? "chamber-water chamber-drained" : solved > 4 ? "chamber-water chamber-low" : solved > 3 ? "chamber-water chamber-half" : "chamber-water";
  return (
    <Backdrop image={chamber} water={!done}>
      <div className={`chamber-corridor${entered}`}>
        <img src={corridor} alt="" />
        {inside && <LiveLayer image={corridor} load={loadCorridor} solved={0} done={false} />}
      </div>
      {!inside && (
        <div className={`chamber-room${entered}`}>
          <img src={chamber} alt="" className="chamber-wall" />
          <i className="chamber-depth" />
          <div className="chamber-door" style={{ backgroundImage: `url(${chamber})` }}>
            <i className={done ? "chamber-wheel chamber-turn" : "chamber-wheel"} style={{ backgroundImage: `url(${chamber})` }} />
          </div>
          <LiveLayer image={chamber} load={load} solved={solved} done={done} paused={arrived} />
          <i className={done ? "chamber-glow chamber-on" : "chamber-glow"} />
          <div className={water}>
            <i />
            <i />
          </div>
          {solved > 0 && !done && (
            <div key={solved} className="chamber-foam">
              {foam.map((left, index) => (
                <i key={left} style={{ left: `${left}%`, animationDelay: `${index * 110}ms` }} />
              ))}
            </div>
          )}
        </div>
      )}
    </Backdrop>
  );
}
