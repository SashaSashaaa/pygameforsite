import type { ReactNode } from "react";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { text } from "../Data/interface";
import type { Localized, SavedGame, Settings } from "../types";
import { emptyGame, loadGame, SAVE_KEY, saveGame } from "./savedGame";

type GameValue = {
  game: SavedGame;
  ui: (key: keyof typeof text) => string;
  say: (value: Localized) => string;
  changeSettings: (settings: Partial<Settings>) => void;
  finishIntro: () => void;
  setPosition: (level: number, step: number) => void;
  solveExercise: (level: number, exercise: string) => void;
  completeLevel: (level: number) => void;
  resetProgress: () => void;
};

const GameContext = createContext<GameValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [game, setGame] = useState(loadGame);
  const { language } = game.settings;

  useEffect(() => saveGame(game), [game]);

  useEffect(() => {
    const follow = (event: StorageEvent) => {
      if (event.key === SAVE_KEY && event.newValue) setGame(loadGame());
    };
    window.addEventListener("storage", follow);
    return () => window.removeEventListener("storage", follow);
  }, []);

  useEffect(() => {
    const previous = document.documentElement.lang;
    document.documentElement.lang = language === "ua" ? "uk" : "en";
    return () => {
      document.documentElement.lang = previous;
    };
  }, [language]);

  const ui = useCallback((key: keyof typeof text) => text[key][language], [language]);
  const say = useCallback((value: Localized) => value[language], [language]);
  const changeSettings = useCallback((settings: Partial<Settings>) => {
    setGame((current) => ({ ...current, settings: { ...current.settings, ...settings } }));
  }, []);
  const finishIntro = useCallback(() => setGame((current) => ({ ...current, introSeen: true })), []);
  const setPosition = useCallback((level: number, step: number) => {
    setGame((current) => ({ ...current, positions: { ...current.positions, [level]: step } }));
  }, []);
  const solveExercise = useCallback((level: number, exercise: string) => {
    setGame((current) => {
      const ids = current.solved[level] ?? [];
      return ids.includes(exercise) ? current : { ...current, solved: { ...current.solved, [level]: [...ids, exercise] } };
    });
  }, []);
  const completeLevel = useCallback((level: number) => {
    setGame((current) =>
      current.completed.includes(level) ? current : { ...current, completed: [...current.completed, level] },
    );
  }, []);
  const resetProgress = useCallback(() => {
    setGame((current) => ({ ...emptyGame, settings: current.settings, introSeen: true }));
  }, []);

  const value = useMemo(
    () => ({ game, ui, say, changeSettings, finishIntro, setPosition, solveExercise, completeLevel, resetProgress }),
    [game, ui, say, changeSettings, finishIntro, setPosition, solveExercise, completeLevel, resetProgress],
  );

  return <GameContext value={value}>{children}</GameContext>;
}

export function useGame() {
  const value = useContext(GameContext);
  if (!value) throw new Error("useGame must be used inside GameProvider");
  return value;
}
