import type { ComponentType } from "react";
import type { SoundName } from "./UI/sound";

export type Language = "ua" | "en";
export type Localized = { ua: string; en: string };
export type Screen = "access" | "intro" | "center" | "map" | "journal" | "settings" | "level";
export type Speaker = "mia" | "zakhar" | "terminal" | "sign" | "console";

export type CastId = "mia" | "maryna" | "zakhar";

export type DialogueLine = { speaker: Speaker; text: Localized; sound?: SoundName };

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
  screens?: boolean;
  runs?: boolean;
  options: { text: Localized; correct?: boolean; reply: Localized }[];
};

export type FillTask = TaskBase & {
  kind: "fill";
  before: Localized;
  after: Localized;
  answer: string;
  wrong?: Localized;
};

export type CodeTask = TaskBase & {
  kind: "code";
  starter: Localized;
  expected?: Localized;
  solution: Localized;
  needs?: "comment" | "newline" | "variable";
};

export type OrderTask = TaskBase & {
  kind: "order";
  items: { code: Localized; early: Localized; after?: number[] }[];
  start: number[];
};

export type BuildTask = TaskBase & {
  kind: "build";
  pieces: Localized[];
  extra: Localized[];
  start: number[];
};

export type MatchTask = TaskBase & {
  kind: "match";
  pairs: { left: Localized; right: Localized }[];
  start: number[];
};

export type BugTask = TaskBase & {
  kind: "bug";
  lines: { code: Localized; reply: Localized }[];
  wrong: number;
};

export type MountTask = TaskBase & {
  kind: "mount";
  pattern: Localized;
  pieces: Localized[];
  sockets: Localized[];
  extra: Localized[];
  start: number[];
};

export type RepairTask = TaskBase & {
  kind: "repair";
  lines: { code: Localized; reply: Localized }[];
  wrong: number;
  fixed: Localized;
  expected: Localized;
};

export type Task = ChoiceTask | FillTask | CodeTask | OrderTask | BuildTask | MatchTask | BugTask | MountTask | RepairTask;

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
  summary: { skills: Localized[]; commands: { code: Localized; meaning: Localized }[]; change: Localized; next: Localized };
};

export type SceneProps = { solved: number; done: boolean; arrived: boolean; place: number };

export type DeviceState = { power: number; lines: string[]; failed: boolean; turn: number; place: number; jars: Record<string, string>; before: Record<string, string> };

export type DeviceSetup = { View?: ComponentType<DeviceState>; slow?: boolean; place: number };

export type Explore = { focus?: number; dark?: boolean; spots: { x: number; y: number; icon: string; name: Localized; text: Localized }[] };

export type LevelStep =
  | { kind: "talk"; lines: DialogueLine[]; message?: Localized }
  | { kind: "explore"; explore: Explore }
  | { kind: "travel"; seconds: number }
  | { kind: "lesson"; part: LessonPart }
  | { kind: "exercise"; exercise: Exercise; action?: Localized };

export type LevelContent = {
  Scene: ComponentType<SceneProps>;
  Device?: ComponentType<DeviceState>;
  slow?: boolean;
  gauge: Localized;
  steps: LevelStep[];
};

export type Settings = { language: Language; hints: boolean; calm: boolean; music: boolean; sounds: boolean; volume: number };

export type SavedGame = {
  settings: Settings;
  introSeen: boolean;
  completed: number[];
  positions: Record<number, number>;
  solved: Record<number, string[]>;
};
