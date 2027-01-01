import type { LevelMeta } from "../../types";

export const level03: LevelMeta = {
  id: 3,
  title: { ua: "Наліпки на дверях", en: "Labels on the Doors" },
  goal: {
    ua: "Повернути написи на табло коридору, щоб знайти насосну.",
    en: "Bring back the words on the corridor signs and find the pump room.",
  },
  summary: {
    skills: [
      { ua: "Брати текст з апострофом у подвійні лапки", en: "Put text with an apostrophe in double quotes" },
      { ua: "Брати текст із лапками всередині в одинарні", en: "Put text that contains quotes in single quotes" },
      { ua: "Починати новий рядок знаком `\\n`", en: "Start a new line with `\\n`" },
    ],
    change: {
      ua: "Табло в коридорі знову читаються. Мія знайшла насосну.",
      en: "The corridor signs can be read again. Mia has found the pump room.",
    },
    next: {
      ua: "Пульт насосної показує тиск лише на мить і одразу забуває. Числа треба десь зберігати.",
      en: "The pump room console shows the pressure for a moment and forgets it at once. The numbers need a place to be kept.",
    },
  },
};
