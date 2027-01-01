import airlock from "../../assets/airlock.webp";
import type { SceneProps } from "../../types";
import Backdrop from "../../UI/Backdrop";
import "./airlock.css";

export default function AirlockScene({ stage, progress }: SceneProps) {
  const lit = stage === "result" || stage === "summary";
  return (
    <Backdrop image={airlock}>
      {progress > 0 && <i key={progress} className="airlock-pulse" />}
      <i className="airlock-cursor" />
      <i className={lit ? "airlock-wall airlock-on" : "airlock-wall"} />
      <i className={lit ? "airlock-lamp airlock-on" : "airlock-lamp"} />
      <i className={lit ? "airlock-window airlock-on" : "airlock-window"} />
    </Backdrop>
  );
}
