import type { LevelContent, LevelMeta } from "../types";
import { level01 } from "./Level01/meta";
import { level02 } from "./Level02/meta";
import { level03 } from "./Level03/meta";

export const levels: LevelMeta[] = [level01, level02, level03];

const loaders: Record<number, () => Promise<{ default: LevelContent }>> = {
  1: () => import("./Level01"),
  2: () => import("./Level02"),
  3: () => import("./Level03"),
};

const cache = new Map<number, Promise<LevelContent>>();

export function loadLevel(id: number) {
  const cached = cache.get(id);
  if (cached) return cached;
  const loading = loaders[id]().then((module) => module.default);
  cache.set(id, loading);
  return loading;
}
