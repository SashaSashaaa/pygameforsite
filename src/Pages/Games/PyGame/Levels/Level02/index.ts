import type { LevelContent } from "../../types";
import AirlockPlan from "./AirlockPlan";
import ChamberScene from "./ChamberScene";
import { exercises } from "./exercises";
import { lesson } from "./lesson";
import { explore, talks } from "./story";

const content: LevelContent = {
  Scene: ChamberScene,
  Device: AirlockPlan,
  slow: true,
  gauge: { ua: "Команди", en: "Commands" },
  steps: [
    { kind: "talk", lines: talks.rule },
    { kind: "exercise", exercise: exercises[0] },
    { kind: "talk", lines: talks.gate },
    { kind: "travel", seconds: 3.8 },
    { kind: "talk", lines: talks.chamber },
    { kind: "explore", explore },
    { kind: "talk", lines: talks.plan },
    { kind: "lesson", part: lesson[0] },
    { kind: "exercise", exercise: exercises[1] },
    { kind: "talk", lines: talks.oldProgram },
    { kind: "exercise", exercise: exercises[2] },
    { kind: "lesson", part: lesson[1] },
    { kind: "exercise", exercise: exercises[3] },
    { kind: "talk", lines: talks.notes },
    { kind: "lesson", part: lesson[2] },
    { kind: "exercise", exercise: exercises[4] },
    { kind: "talk", lines: talks.last },
    { kind: "exercise", exercise: exercises[5], action: { ua: "Запустити шлюз", en: "Run the airlock" } },
    { kind: "talk", lines: talks.outcome },
    { kind: "travel", seconds: 3.6 },
    { kind: "talk", lines: talks.corridor },
  ],
};

export default content;
