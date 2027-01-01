import { useEffect, useRef } from "react";
import deepSea from "../assets/music/deep-sea.mp3";
import { useGame } from "../State/GameContext";

const FADE_STEP = 0.02;

export default function GameMusic() {
  const { game } = useGame();
  const { music, volume } = game.settings;
  const player = useRef<HTMLAudioElement | null>(null);
  const target = useRef(0);

  target.current = volume / 100;

  useEffect(() => {
    if (!music) return;
    const audio = player.current ?? new Audio(deepSea);
    player.current = audio;
    audio.loop = true;
    audio.volume = 0;

    const play = () => {
      if (!document.hidden) audio.play().catch(() => undefined);
    };
    const follow = () => (document.hidden ? audio.pause() : play());
    const wake = () => {
      if (audio.paused) play();
    };
    const fade = window.setInterval(() => {
      if (audio.paused) return;
      const gap = target.current - audio.volume;
      audio.volume = Math.abs(gap) <= FADE_STEP ? target.current : audio.volume + Math.sign(gap) * FADE_STEP;
    }, 60);

    play();
    document.addEventListener("visibilitychange", follow);
    window.addEventListener("pointerdown", wake);
    window.addEventListener("keydown", wake);
    return () => {
      audio.pause();
      window.clearInterval(fade);
      document.removeEventListener("visibilitychange", follow);
      window.removeEventListener("pointerdown", wake);
      window.removeEventListener("keydown", wake);
    };
  }, [music]);

  return null;
}
