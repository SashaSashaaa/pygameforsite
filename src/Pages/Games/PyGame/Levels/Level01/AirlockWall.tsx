import { useGame } from "../../State/GameContext";
import "./airlock.css";

const question = { ua: ["Є тут", "хтось?"], en: ["Is anyone", "here?"] };
const greeting = ["Hello,", "world"];

export default function AirlockWall({ solved, done }: { solved: number; done: boolean }) {
  const { game } = useGame();
  const words = done ? greeting : question[game.settings.language];

  return (
    <>
      {solved === 0 && !done && <i className="airlock-cursor" />}
      {(solved > 0 || done) && (
        <svg className="airlock-screen" viewBox="0 0 1536 1024">
          <rect x="1139" y="389" width="85" height="64" rx="4" />
          <g key={words[0]} transform="rotate(-1 1181 420)">
            <text x="1181" y="416">{words[0]}</text>
            <text x="1181" y="438">{words[1]}</text>
          </g>
        </svg>
      )}
      <i className={done ? "airlock-wall airlock-on" : "airlock-wall"} />
      <i className={done ? "airlock-lamp airlock-on" : solved > 3 ? "airlock-lamp airlock-waking" : "airlock-lamp"} />
      <i className={done ? "airlock-window airlock-on" : solved > 2 ? "airlock-window airlock-half" : "airlock-window"} />
    </>
  );
}
