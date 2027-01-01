import type { ComponentType } from "react";

export type Language = "ua" | "en";
export type Localized = { ua: string; en: string };
export type Screen = "access" | "intro" | "center" | "map" | "journal" | "settings" | "level";
export type Speaker = "mia" | "zakhar" | "terminal" | "sign";

export type DialogueLine = { speaker: Speaker; text: Localized };

export type LessonPart = {
  title: Localized;
  body: Localized[];
  code: Localized;
  note?: Localized;
  anatomy?: { code: Localized; meaning: Localized }[];
};

type TaskBase = {
  prompt: Localized;
  explanation: Localized;
};

export type ChoiceTask = TaskBase & {
  kind: "choice";
  code?: Localized;
  options: { text: Localized; correct?: boolean; reply: Localized }[];
};

export type FillTask = TaskBase & {
  kind: "fill";
  before: string;
  after: Localized;
  answer: string;
};

export type CodeTask = TaskBase & {
  kind: "code";
  starter: Localized;
  expected?: Localized;
  solution: Localized;
  needs?: "comment" | "newline";
};

export type OrderTask = TaskBase & {
  kind: "order";
  items: { code: Localized; early: Localized }[];
  start: number[];
};

export type Task = ChoiceTask | FillTask | CodeTask | OrderTask;

export type Exercise = {
  id: string;
  title: Localized;
  task: Task;
  hints: Localized[];
  similar: Task;
};

export type LevelMeta = {
  id: number;
  title: Localized;
  goal: Localized;
  summary: { skills: Localized[]; change: Localized; next: Localized };
};

export type SceneProps = { stage: LevelStage; progress: number };

export type LevelContent = {
  Scene: ComponentType<SceneProps>;
  dialogue: DialogueLine[];
  cards: { happened: Localized; todo: Localized; why: Localized };
  lesson: LessonPart[];
  exercises: Exercise[];
  gauge: Localized;
  result: { action: Localized; message?: Localized; dialogue: DialogueLine[] };
};

export type LevelStage = "scene" | "brief" | "lesson" | "practice" | "result" | "summary";

export type LevelPosition = { stage: LevelStage; step: number };

export type Settings = { language: Language; hints: boolean; calm: boolean; music: boolean; volume: number };

export type SavedGame = {
  settings: Settings;
  introSeen: boolean;
  completed: number[];
  positions: Record<number, LevelPosition>;
};
