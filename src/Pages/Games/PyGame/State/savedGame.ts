import type { LevelPosition, LevelStage, SavedGame } from "../types";

const SAVE_KEY = "pyGame.save.v1";
const ACCESS_KEY = "pyGame.access.v1";
const stages: LevelStage[] = ["scene", "brief", "lesson", "practice", "result", "summary"];

export const emptyGame: SavedGame = {
  settings: { language: "ua", hints: false, calm: false, music: true, volume: 40 },
  introSeen: false,
  completed: [],
  positions: {},
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readPositions(value: unknown) {
  const positions: Record<number, LevelPosition> = {};
  if (!isRecord(value)) return positions;
  for (const [key, entry] of Object.entries(value)) {
    if (!isRecord(entry)) continue;
    const stage = stages.find((name) => name === entry.stage);
    if (stage && Number.isInteger(entry.step) && Number(entry.step) >= 0) {
      positions[Number(key)] = { stage, step: Number(entry.step) };
    }
  }
  return positions;
}

export function loadGame(): SavedGame {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(SAVE_KEY) ?? "null");
    if (!isRecord(value)) return emptyGame;
    const settings = isRecord(value.settings) ? value.settings : {};
    return {
      settings: {
        language: settings.language === "en" ? "en" : "ua",
        hints: settings.hints === true,
        calm: settings.calm === true,
        music: settings.music !== false,
        volume: typeof settings.volume === "number" ? Math.min(100, Math.max(0, settings.volume)) : emptyGame.settings.volume,
      },
      introSeen: value.introSeen === true,
      completed: Array.isArray(value.completed) ? value.completed.filter((id): id is number => Number.isInteger(id)) : [],
      positions: readPositions(value.positions),
    };
  } catch {
    return emptyGame;
  }
}

export function saveGame(game: SavedGame) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(game));
  } catch {
    return;
  }
}

export function hasAccess() {
  try {
    return sessionStorage.getItem(ACCESS_KEY) === "1";
  } catch {
    return false;
  }
}

export function grantAccess() {
  try {
    sessionStorage.setItem(ACCESS_KEY, "1");
  } catch {
    return;
  }
}
