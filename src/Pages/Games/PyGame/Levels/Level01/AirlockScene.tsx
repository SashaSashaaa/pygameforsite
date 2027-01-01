import airlock from "../../assets/airlock.webp";
import Backdrop from "../../UI/Backdrop";
import "./airlock.css";

export default function AirlockScene({ lit }: { lit: boolean }) {
  return (
    <Backdrop image={airlock}>
      <i className="airlock-cursor" />
      <i className={lit ? "airlock-wall airlock-on" : "airlock-wall"} />
      <i className={lit ? "airlock-lamp airlock-on" : "airlock-lamp"} />
      <i className={lit ? "airlock-window airlock-on" : "airlock-window"} />
    </Backdrop>
  );
}
