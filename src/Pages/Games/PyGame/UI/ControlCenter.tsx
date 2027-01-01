import { Link } from "react-router";
import cockpit from "../assets/cockpit.webp";
import { levels } from "../Levels";
import { useGame } from "../State/GameContext";
import type { Screen } from "../types";
import Backdrop from "./Backdrop";
import StationLights from "./StationLights";
import TopControls from "./TopControls";

type Props = { onOpen: (screen: Screen) => void; onPlay: (level: number) => void };

export default function ControlCenter({ onOpen, onPlay }: Props) {
  const { game, ui, say } = useGame();
  const upcoming = levels.find((level) => !game.completed.includes(level.id));
  const level = upcoming ?? levels[levels.length - 1];
  const action = !upcoming ? "replay" : game.positions[level.id] ? "resume" : "play";

  return (
    <main className="screen center">
      <Backdrop image={cockpit} water={false}>
        <StationLights count={game.completed.length} />
      </Backdrop>
      <header className="corner-bar">
        <Link to="/">{ui("leaveGame")}</Link>
        <TopControls />
      </header>
      <section className="center-mission">
        <h1>{ui("center")}</h1>
        <p className="center-place">{ui("centerPlace")}</p>
        <div className="plate">
          <h2>
            {ui("level")} {level.id}. {say(level.title)}
          </h2>
          <p>{upcoming ? say(level.goal) : ui("centerDone")}</p>
          <button type="button" className="button button-main" onClick={() => onPlay(level.id)}>
            {ui(action)}
          </button>
        </div>
      </section>
      <nav className="center-nav">
        {(["map", "journal", "settings", "intro"] as const).map((screen) => (
          <button key={screen} type="button" onClick={() => onOpen(screen)}>
            {ui(screen)}
          </button>
        ))}
      </nav>
    </main>
  );
}
