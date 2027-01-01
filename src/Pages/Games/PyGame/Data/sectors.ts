import type { Localized } from "../types";

export const LEVELS_PER_SECTOR = 10;

export const sectors: { name: Localized; depth: number }[] = [
  { name: { ua: "Причал", en: "Dock" }, depth: 40 },
  { name: { ua: "Житловий відсік", en: "Living quarters" }, depth: 120 },
  { name: { ua: "Оранжерея", en: "Greenhouse" }, depth: 300 },
  { name: { ua: "Лабораторія", en: "Laboratory" }, depth: 700 },
  { name: { ua: "Обсерваторія", en: "Observatory" }, depth: 1500 },
  { name: { ua: "Розлом", en: "The Trench" }, depth: 4000 },
];
