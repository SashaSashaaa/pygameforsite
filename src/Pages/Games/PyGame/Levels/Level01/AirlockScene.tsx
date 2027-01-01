import airlock from "../../assets/airlock.webp";
import type { SceneProps } from "../../types";
import Backdrop from "../../UI/Backdrop";
import LiveLayer from "../../UI/Live/LiveLayer";
import { useSceneSounds } from "../../UI/useSceneSounds";
import "./airlock.css";

const load = () => import("./live");

export default function AirlockScene({ solved, done }: SceneProps) {
  useSceneSounds({ loop: "sea", often: "bubbles", solved, onSolved: [{ sound: "current", after: 350 }], done });

  return (
    <Backdrop image={airlock}>
      <LiveLayer image={airlock} load={load} solved={solved} done={done} />
      {solved > 0 && <i key={solved} className="airlock-pulse" />}
      <i className="airlock-cursor" />
      <i className={done ? "airlock-wall airlock-on" : "airlock-wall"} />
      <i className={done ? "airlock-lamp airlock-on" : solved > 3 ? "airlock-lamp airlock-waking" : "airlock-lamp"} />
      <i className={done ? "airlock-window airlock-on" : solved > 2 ? "airlock-window airlock-half" : "airlock-window"} />
    </Backdrop>
  );
}
