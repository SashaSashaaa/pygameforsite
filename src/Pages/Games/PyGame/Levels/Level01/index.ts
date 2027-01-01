import type { LevelContent } from "../../types";
import AirlockScene from "./AirlockScene";
import { exercises } from "./exercises";
import { lesson } from "./lesson";
import { explore, talks } from "./story";

const content: LevelContent = {
  Scene: AirlockScene,
  gauge: { ua: "Сигнал", en: "Signal" },
  steps: [
    { kind: "talk", lines: talks.arrival },
    { kind: "explore", explore },
    { kind: "talk", lines: talks.command },
    { kind: "lesson", part: lesson[0] },
    { kind: "exercise", exercise: exercises[0] },
    { kind: "lesson", part: lesson[1] },
    { kind: "exercise", exercise: exercises[1] },
    { kind: "talk", lines: talks.valve },
    { kind: "exercise", exercise: exercises[2] },
    { kind: "talk", lines: talks.error },
    { kind: "lesson", part: lesson[2] },
    { kind: "exercise", exercise: exercises[3] },
    { kind: "talk", lines: talks.check },
    { kind: "exercise", exercise: exercises[4] },
    { kind: "talk", lines: talks.greeting },
    { kind: "exercise", exercise: exercises[5], action: { ua: "Надіслати на станцію", en: "Send to the station" } },
    { kind: "talk", lines: talks.outcome, message: { ua: "Hello, world", en: "Hello, world" } },
  ],
};

export default content;
