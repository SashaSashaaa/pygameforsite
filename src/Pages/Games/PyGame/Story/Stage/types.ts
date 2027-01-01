import type { Container } from "pixi.js";

export type Place = "station" | "home" | "cabin" | "descent";
export type Mood = "alive" | "infected" | "quiet" | "news" | "calling" | "silent" | "rescue" | "virus" | "dive";
export type StageWords = { headline: string; ticker: string; live: string };

export type StageProps = { place: Place; mood: Mood; words: StageWords; calm: boolean };

export type StageScene = {
  view: Container;
  update: (mood: Mood, time: number, clock: number) => void;
  setWords?: (words: StageWords) => void;
};
