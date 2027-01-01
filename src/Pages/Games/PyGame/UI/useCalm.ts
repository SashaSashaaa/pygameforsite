import { useSyncExternalStore } from "react";
import { useGame } from "../State/GameContext";

const query = "(prefers-reduced-motion: reduce)";

function subscribe(listener: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

export function useCalm() {
  const { game } = useGame();
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches);
  return game.settings.calm || reduced;
}
