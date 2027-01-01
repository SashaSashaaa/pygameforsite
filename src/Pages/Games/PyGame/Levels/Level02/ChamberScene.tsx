import chamber from "../../assets/chamber.webp";
import corridor from "../../assets/corridor.webp";
import type { SceneProps } from "../../types";
import Backdrop from "../../UI/Backdrop";
import "./chamber.css";

const foam = [18, 20, 23, 25, 28, 30];

export default function ChamberScene({ stage, progress }: SceneProps) {
  const dry = stage === "result" || stage === "summary";

  return (
    <Backdrop image={chamber} water={!dry}>
      <i className={dry ? "chamber-wheel chamber-turn" : "chamber-wheel"} style={{ backgroundImage: `url(${chamber})` }} />
      <i className={dry ? "chamber-door chamber-on" : "chamber-door"} />
      <div className={dry ? "chamber-water chamber-drained" : "chamber-water"}>
        <i />
        <i />
      </div>
      {progress > 0 && !dry && (
        <div key={progress} className="chamber-foam">
          {foam.map((left, index) => (
            <i key={left} style={{ left: `${left}%`, animationDelay: `${index * 110}ms` }} />
          ))}
        </div>
      )}
      <img src={corridor} alt="" className={stage === "summary" ? "chamber-corridor chamber-on" : "chamber-corridor"} />
    </Backdrop>
  );
}
