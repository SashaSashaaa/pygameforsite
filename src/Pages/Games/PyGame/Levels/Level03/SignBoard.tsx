import corridor from "../../assets/corridor.webp";
import { useGame } from "../../State/GameContext";
import type { DeviceState } from "../../types";
import "./sign-board.css";

const empty = { ua: "табло чекає на команду", en: "the sign is waiting for a command" };
const lost = { ua: "табло не зрозуміло команди", en: "the sign did not understand the command" };

export default function SignBoard({ lines, failed, turn }: DeviceState) {
  const { ui, say } = useGame();

  return (
    <div className={failed ? "sign sign-failed" : lines.length ? "sign sign-lit" : "sign"} style={{ backgroundImage: `url(${corridor})` }}>
      <i className="sign-hook" />
      <i className="sign-hook" />
      <div className="sign-face" role="status" aria-label={ui("terminal")}>
        {lines.map((line, index) => (
          <p key={`${turn}-${index}`}>{line || "\u00a0"}</p>
        ))}
        {failed && (
          <>
            <p className="sign-noise" aria-hidden="true">#?%&!¤#?</p>
            <p className="sign-note">{say(lost)}</p>
          </>
        )}
        {!failed && lines.length === 0 && <p className="sign-note">{say(empty)}</p>}
      </div>
    </div>
  );
}
