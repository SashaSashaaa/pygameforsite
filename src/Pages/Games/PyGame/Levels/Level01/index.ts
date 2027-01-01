import type { LevelContent } from "../../types";
import AirlockScene from "./AirlockScene";
import { exercises } from "./exercises";
import { lesson } from "./lesson";
import { cards, dialogue, result } from "./story";

const content: LevelContent = { Scene: AirlockScene, dialogue, cards, lesson, exercises, result };

export default content;
