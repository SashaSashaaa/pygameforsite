import { useEffect } from "react";
import { useGame } from "../State/GameContext";
import { closeSound, pauseSound, playSound, setSoundLevel, wakeSound } from "./sound";

export default function GameSounds() {
  const { game } = useGame();
  const { sounds, volume } = game.settings;

  useEffect(() => setSoundLevel(sounds ? volume : 0), [sounds, volume]);

  useEffect(() => {
    if (!sounds) return;
    const follow = () => (document.hidden ? pauseSound() : wakeSound());
    const press = (event: MouseEvent) => {
      wakeSound();
      const button = event.target instanceof Element && event.target.closest<HTMLElement>("button:not(:disabled), summary");
      if (button && button.dataset.sound !== "none") playSound(button.dataset.sound === "next" ? "next" : "press");
    };
    window.addEventListener("pointerdown", wakeSound);
    window.addEventListener("keydown", wakeSound);
    document.addEventListener("click", press, true);
    document.addEventListener("visibilitychange", follow);
    return () => {
      window.removeEventListener("pointerdown", wakeSound);
      window.removeEventListener("keydown", wakeSound);
      document.removeEventListener("click", press, true);
      document.removeEventListener("visibilitychange", follow);
      closeSound();
    };
  }, [sounds]);

  return null;
}
