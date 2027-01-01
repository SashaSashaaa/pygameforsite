import type { SavedGame } from "../types";

export const SAVE_KEY = "pyGame.save.v1";
const ACCESS_KEY = "pyGame.access.v1";

export const emptyGame: SavedGame = {
  settings: { language: "ua", hints: false, calm: false, music: true, sounds: true, volume: 40 },
  introSeen: false,
  completed: [],
  positions: {},
  solved: {},
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readPositions(value: unknown) {
  const positions: Record<number, number> = {};
  if (!isRecord(value)) return positions;
  for (const [key, step] of Object.entries(value)) {
    if (Number.isInteger(step) && Number(step) >= 0) positions[Number(key)] = Number(step);
  }
  return positions;
}

function readSolved(value: unknown) {
  const solved: Record<number, string[]> = {};
  if (!isRecord(value)) return solved;
  for (const [key, ids] of Object.entries(value)) {
    if (Array.isArray(ids)) solved[Number(key)] = ids.filter((id) => typeof id === "string");
  }
  return solved;
}

function readOldSummaries(value: unknown) {
  if (!isRecord(value)) return [];
  return Object.keys(value)
    .filter((key) => isRecord(value[key]) && value[key].stage === "summary")
    .map(Number);
}

export function loadGame(): SavedGame {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(SAVE_KEY) ?? "null");
    if (!isRecord(value)) return emptyGame;
    const settings = isRecord(value.settings) ? value.settings : {};
    const completed = Array.isArray(value.completed) ? value.completed.filter((id): id is number => Number.isInteger(id)) : [];
    return {
      settings: {
        language: settings.language === "en" ? "en" : "ua",
        hints: settings.hints === true,
        calm: settings.calm === true,
        music: settings.music !== false,
        sounds: settings.sounds !== false,
        volume: typeof settings.volume === "number" ? Math.min(100, Math.max(0, settings.volume)) : emptyGame.settings.volume,
      },
      introSeen: value.introSeen === true,
      completed: [...new Set([...completed, ...readOldSummaries(value.positions)])],
      positions: readPositions(value.positions),
      solved: readSolved(value.solved),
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
