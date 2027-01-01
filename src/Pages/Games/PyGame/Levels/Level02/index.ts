import type { LevelContent } from "../../types";
import ChamberScene from "./ChamberScene";
import { exercises } from "./exercises";
import { lesson } from "./lesson";
import { cards, dialogue, result } from "./story";

const content: LevelContent = {
  Scene: ChamberScene,
  dialogue,
  cards,
  lesson,
  exercises,
  gauge: { ua: "Команди", en: "Commands" },
  result,
};

export default content;
