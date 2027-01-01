import type { LevelMeta } from "../../types";

export const level04: LevelMeta = {
  id: 4,
  title: { ua: "Банки з наліпками", en: "Jars with Labels" },
  goal: {
    ua: "Повернути пульту пам'ять, щоб тиск, температура й назва відсіку більше не зникали.",
    en: "Give the console its memory back, so the pressure, the temperature and the room name stop vanishing.",
  },
  summary: {
    skills: [
      { ua: "Зберігати число або текст у змінній", en: "Save a number or text in a variable" },
      { ua: "Показувати значення змінної: назва без лапок", en: "Show a variable's value: its name without quotes" },
      { ua: "Замінювати старе значення новим", en: "Replace an old value with a new one" },
    ],
    commands: [
      { code: { ua: "depth = 40", en: "depth = 40" }, meaning: { ua: "кладе 40 у змінну `depth`", en: "puts 40 into the variable `depth`" } },
      { code: { ua: "print(depth)", en: "print(depth)" }, meaning: { ua: "показує, що лежить у змінній", en: "shows what is in the variable" } },
    ],
    change: {
      ua: "Пульт насосної тримає тиск, температуру й назву відсіку. Шкали більше не гаснуть.",
      en: "The pump room console keeps the pressure, the temperature and the room name. The gauges stay lit.",
    },
    next: {
      ua: "Знайдено три акумулятори з різним зарядом. Треба порахувати, чи вистачить їх на насос і світло.",
      en: "There are three batteries with different charges. It is time to work out if they can power a pump and the lights.",
    },
  },
};
