import airlock from "../../assets/airlock.webp";
import type { SceneProps } from "../../types";
import Backdrop from "../../UI/Backdrop";
import LiveLayer from "../../UI/Live/LiveLayer";
import { useSceneSounds } from "../../UI/useSceneSounds";
import AirlockWall from "./AirlockWall";

const LAMP_START = 900;
const LAMP_GAP = 380;
const LAMPS = 6;

const load = () => import("./live");

export default function AirlockScene({ solved, done }: SceneProps) {
  useSceneSounds({
    loop: "sea",
    often: "bubbles",
    solved,
    onSolved: [{ sound: "current", after: 350 }],
    done,
    onDone: [{ sound: "signal", after: 0 }, ...Array.from({ length: LAMPS }, (_, index) => ({ sound: "fit" as const, after: LAMP_START + index * LAMP_GAP }))],
  });

  return (
    <Backdrop image={airlock} focus={68}>
      <LiveLayer image={airlock} load={load} solved={solved} done={done} />
      {solved > 0 && <i key={solved} className="airlock-pulse" />}
      <AirlockWall solved={solved} done={done} />
    </Backdrop>
  );
}
