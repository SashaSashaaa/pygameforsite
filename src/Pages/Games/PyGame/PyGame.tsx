import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/commissioner";
import "@fontsource-variable/oswald";
import { lazy, Suspense, useEffect, useState } from "react";
import "./Styles/base.css";
import "./Styles/screens.css";
import "./Styles/level.css";
import { GameProvider, useGame } from "./State/GameContext";
import { hasAccess } from "./State/savedGame";
import type { Screen } from "./types";
import AccessScreen from "./UI/AccessScreen";
import GameMusic from "./UI/GameMusic";
import ControlCenter from "./UI/ControlCenter";
import LoadBoundary from "./UI/LoadBoundary";
import PrologueScreen from "./UI/PrologueScreen";

const DepthMap = lazy(() => import("./UI/DepthMap"));
const Journal = lazy(() => import("./UI/Journal"));
const SettingsScreen = lazy(() => import("./UI/SettingsScreen"));
const LevelPlayer = lazy(() => import("./Learning/LevelPlayer"));

function Game() {
  const { game, ui, finishIntro } = useGame();
  const [screen, setScreen] = useState<Screen>(() => {
    if (!hasAccess()) return "access";
    return game.introSeen ? "center" : "intro";
  });
  const [level, setLevel] = useState(1);
  const toCenter = () => setScreen("center");
  const play = (id: number) => {
    setLevel(id);
    setScreen("level");
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);

  return (
    <div className={game.settings.calm ? "py-game calm" : "py-game"}>
      {screen !== "access" && <GameMusic />}
      <LoadBoundary message={ui("failed")} retry={ui("retry")}>
        <Suspense fallback={<main className="screen waiting">{ui("loading")}</main>}>
          {screen === "access" && <AccessScreen onEnter={() => setScreen(game.introSeen ? "center" : "intro")} />}
          {screen === "intro" && (
            <PrologueScreen
              onDone={() => {
                finishIntro();
                toCenter();
              }}
            />
          )}
          {screen === "center" && <ControlCenter onOpen={setScreen} onPlay={play} />}
          {screen === "map" && <DepthMap onBack={toCenter} onPlay={play} />}
          {screen === "journal" && <Journal onBack={toCenter} />}
          {screen === "settings" && <SettingsScreen onBack={toCenter} />}
          {screen === "level" && <LevelPlayer key={level} id={level} onExit={toCenter} />}
        </Suspense>
      </LoadBoundary>
    </div>
  );
}

export default function PyGame() {
  return (
    <GameProvider>
      <Game />
    </GameProvider>
  );
}
