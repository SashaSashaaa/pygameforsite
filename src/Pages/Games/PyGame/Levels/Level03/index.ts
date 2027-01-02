import type { LevelContent } from "../../types";
import CorridorScene from "./CorridorScene";
import { exercises } from "./exercises";
import { lesson } from "./lesson";
import SignBoard from "./SignBoard";
import { explore, talks } from "./story";

const content: LevelContent = {
  Scene: CorridorScene,
  Device: SignBoard,
  slow: true,
  gauge: { ua: "Табло", en: "Signs" },
  steps: [
    { kind: "talk", lines: talks.corridor },
    { kind: "explore", explore },
    { kind: "talk", lines: talks.code },
    { kind: "exercise", exercise: exercises[0] },
    { kind: "lesson", part: lesson[0] },
    { kind: "exercise", exercise: exercises[2] },
    { kind: "talk", lines: talks.firstSign },
    { kind: "exercise", exercise: exercises[1] },
    { kind: "talk", lines: talks.dock },
    { kind: "lesson", part: lesson[1] },
    { kind: "exercise", exercise: exercises[3] },
    { kind: "talk", lines: talks.mainSign },
    { kind: "lesson", part: lesson[2] },
    { kind: "exercise", exercise: exercises[4] },
    { kind: "talk", lines: talks.ready },
    { kind: "exercise", exercise: exercises[5], action: { ua: "Увімкнути табло", en: "Turn on the signs" } },
    { kind: "talk", lines: talks.outcome, message: { ua: "Насосна", en: "Pump room" } },
  ],
};

export default content;
