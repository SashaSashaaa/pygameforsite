import type { LevelContent } from "../../types";
import CorridorScene from "./CorridorScene";
import { exercises } from "./exercises";
import { lesson } from "./lesson";
import { cards, dialogue, result } from "./story";

const content: LevelContent = {
  Scene: CorridorScene,
  dialogue,
  cards,
  lesson,
  exercises,
  gauge: { ua: "Табло", en: "Signs" },
  result,
};

export default content;
