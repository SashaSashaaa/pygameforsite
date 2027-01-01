import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/commissioner";
import "@fontsource-variable/oswald";
import { lazy, Suspense, useEffect, useState } from "react";
import "./Styles/base.css";
import "./Styles/screens.css";
import "./Styles/level.css";
import "./Styles/motion.css";
import { GameProvider, useGame } from "./State/GameContext";
import { hasAccess } from "./State/savedGame";
import { testerEnabled } from "./State/tester";
import type { LevelPosition, Screen } from "./types";
import AccessScreen from "./UI/AccessScreen";
import GameMusic from "./UI/GameMusic";
import ControlCenter from "./UI/ControlCenter";
import LoadBoundary from "./UI/LoadBoundary";
import { type Move, moveTo } from "./UI/moveTo";
import PrologueScreen from "./UI/PrologueScreen";
import { useCalm } from "./UI/useCalm";

const parts = {
  map: () => import("./UI/DepthMap"),
  journal: () => import("./UI/Journal"),
  settings: () => import("./UI/SettingsScreen"),
  level: () => import("./Learning/LevelPlayer"),
};
const DepthMap = lazy(parts.map);
const Journal = lazy(parts.journal);
const SettingsScreen = lazy(parts.settings);
const LevelPlayer = lazy(parts.level);
const TesterBar = lazy(() => import("./UI/TesterBar"));
const start: LevelPosition = { stage: "scene", step: 0 };

function Game() {
  const { game, ui, finishIntro } = useGame();
  const [screen, setScreen] = useState<Screen>(() => {
    if (!hasAccess()) return "access";
    return game.introSeen ? "center" : "intro";
  });
  const [level, setLevel] = useState(1);
  const [test, setTest] = useState<LevelPosition | null>(null);
  const calm = useCalm();

  function show(next: Screen, move: Move = "open", nextLevel = level, nextTest: LevelPosition | null = null) {
    moveTo(move, calm, () => {
      setScreen(next);
      setLevel(nextLevel);
      setTest(nextTest);
    });
  }

  const toCenter = () => show("center", "close");
  const play = (id: number) => show("level", "open", id);

  useEffect(() => {
    if (screen !== "center") return;
    Object.values(parts).forEach((load) => load().catch(() => undefined));
  }, [screen]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);

  return (
    <div className={game.settings.calm ? "py-game calm" : "py-game"}>
      {screen !== "access" && <GameMusic />}
      {testerEnabled && screen !== "access" && (
        <Suspense fallback={null}>
          <TesterBar
            current={screen === "level" ? { level, position: test ?? game.positions[level] ?? start } : null}
            testing={test !== null}
            onJump={(target) => show("level", "forward", target.level, target.position)}
            onStop={toCenter}
          />
        </Suspense>
      )}
      <LoadBoundary message={ui("failed")} retry={ui("retry")}>
        <Suspense fallback={<main className="screen waiting">{ui("loading")}</main>}>
          {screen === "access" && <AccessScreen onEnter={() => show(game.introSeen ? "center" : "intro")} />}
          {screen === "intro" && (
            <PrologueScreen
              onDone={() => {
                finishIntro();
                show("center");
              }}
            />
          )}
          {screen === "center" && <ControlCenter onOpen={(next) => show(next)} onPlay={play} />}
          {screen === "map" && <DepthMap onBack={toCenter} onPlay={play} />}
          {screen === "journal" && <Journal onBack={toCenter} />}
          {screen === "settings" && <SettingsScreen onBack={toCenter} />}
          {screen === "level" && (
            <LevelPlayer
              key={level}
              id={level}
              test={test}
              onTestMove={setTest}
              onExit={toCenter}
              onPlay={(id) => show("level", "open", id, test && start)}
            />
          )}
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
