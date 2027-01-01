import mia from "../assets/mia.webp";
import zakhar from "../assets/zakhar.webp";
import type { Localized, Speaker } from "../types";

export const characters: Record<Speaker, { name: Localized; portrait?: string }> = {
  mia: { name: { ua: "Мія", en: "Mia" }, portrait: mia },
  zakhar: { name: { ua: "Захар", en: "Zakhar" }, portrait: zakhar },
  sign: { name: { ua: "Табло", en: "Door sign" } },
  terminal: { name: { ua: "Термінал шлюзу", en: "Airlock terminal" } },
};
