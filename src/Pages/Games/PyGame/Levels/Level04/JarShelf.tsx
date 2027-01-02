import type { CSSProperties } from "react";
import pumpRoom from "../../assets/pump-room.webp";
import { useGame } from "../../State/GameContext";
import type { DeviceState } from "../../types";
import "./jar-shelf.css";

const text = {
  empty: { ua: "Пам'ять порожня", en: "The memory is empty" },
  screen: { ua: "екран пульта", en: "console screen" },
  lost: { ua: "програма зупинилася", en: "the program stopped" },
};

export default function JarShelf({ power, lines, failed, turn, jars, before }: DeviceState) {
  const { ui, say } = useGame();
  const names = Object.keys(jars);

  return (
    <div className="jars" style={{ "--power": power, backgroundImage: `url(${pumpRoom})` } as CSSProperties}>
      <ul className="jars-shelf" aria-live="polite">
        {names.length === 0 && <li className="jars-empty">{say(text.empty)}</li>}
        {names.map((name) => {
          const old = before[name];
          const changed = old !== undefined && old !== jars[name];
          return (
            <li key={`${turn}-${name}`} className="jar">
              <i className="jar-lid" />
              <span className="jar-glass">
                {changed && <s key={old} aria-hidden="true">{old}</s>}
                <b key={jars[name]} className={jars[name].length > 5 ? "jar-long" : ""}>{jars[name]}</b>
              </span>
              <code>{name}</code>
            </li>
          );
        })}
      </ul>
      <div className={failed ? "jars-screen jars-failed" : "jars-screen"} role="status" aria-label={ui("terminal")}>
        {lines.map((line, index) => (
          <p key={`${turn}-${index}`}>{line || "\u00a0"}</p>
        ))}
        {failed && <p className="jars-note">{say(text.lost)}</p>}
        {!failed && lines.length === 0 && <p className="jars-note">{say(text.screen)}</p>}
      </div>
    </div>
  );
}
