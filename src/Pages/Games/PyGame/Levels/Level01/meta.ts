import type { LevelMeta } from "../../types";

export const level01: LevelMeta = {
  id: 1,
  title: { ua: "Перше слово", en: "The First Word" },
  goal: {
    ua: "Надіслати на станцію перше повідомлення, щоб вона дізналася: біля шлюзу є людина.",
    en: "Send the station its first message, so it knows that someone is at the airlock.",
  },
  summary: {
    skills: [
      { ua: "Виводити будь-який текст командою `print()`", en: "Show any text with the `print()` command" },
      { ua: "Брати текст у лапки", en: "Put text in quotes" },
      { ua: "Читати повідомлення про помилку й виправляти код", en: "Read an error message and fix the code" },
    ],
    change: {
      ua: "Над шлюзом горить перша лампа. Термінал знає, що зовні хтось є.",
      en: "The first lamp is on above the airlock. The terminal knows that someone is outside.",
    },
    next: {
      ua: "Щоб відчинити шлюз, одного слова замало. Потрібно кілька команд, і їхній порядок вирішує, чи не затопить станцію.",
      en: "One word will not open the airlock. It takes several commands, and their order decides whether the station floods.",
    },
  },
};
