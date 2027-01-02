import type { LevelContent } from "../../types";
import PumpScene from "./PumpScene";
import { exercises } from "./exercises";
import { lesson } from "./lesson";
import JarShelf from "./JarShelf";
import { explore, talks } from "./story";

const content: LevelContent = {
  Scene: PumpScene,
  Device: JarShelf,
  slow: true,
  gauge: { ua: "Пам'ять", en: "Memory" },
  steps: [
    { kind: "talk", lines: talks.room },
    { kind: "explore", explore },
    { kind: "talk", lines: talks.jar },
    { kind: "exercise", exercise: exercises[0] },
    { kind: "talk", lines: talks.saved },
    { kind: "lesson", part: lesson[0] },
    { kind: "exercise", exercise: exercises[1] },
    { kind: "talk", lines: talks.word },
    { kind: "lesson", part: lesson[1] },
    { kind: "exercise", exercise: exercises[2] },
    { kind: "talk", lines: talks.changed },
    { kind: "lesson", part: lesson[2] },
    { kind: "exercise", exercise: exercises[3] },
    { kind: "talk", lines: talks.stopped },
    { kind: "exercise", exercise: exercises[4] },
    { kind: "talk", lines: talks.full },
    { kind: "exercise", exercise: exercises[5], action: { ua: "Увімкнути пам'ять", en: "Turn the memory on" } },
    { kind: "talk", lines: talks.outcome },
  ],
};

export default content;
