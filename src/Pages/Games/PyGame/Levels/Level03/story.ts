import type { DialogueLine, LevelContent } from "../../types";

export const dialogue: DialogueLine[] = [
  {
    speaker: "mia",
    text: {
      ua: "Коридор довгий, дверей багато. Табло над ними блимають, а прочитати нічого не можна.",
      en: "A long corridor and a lot of doors. The signs above them flicker, but I cannot read a thing.",
    },
  },
  {
    speaker: "zakhar",
    text: {
      ua: "Шукай насосну. Без неї на станції не буде ні тепла, ні світла.",
      en: "Look for the pump room. Without it the station gets no heat and no light.",
    },
  },
  {
    speaker: "sign",
    text: { ua: "Помилка напису. Нас#?%&", en: "Sign error. Pum#?%&" },
  },
  {
    speaker: "mia",
    text: {
      ua: "Бачу код табло. Лапки стоять абияк: десь зайві, десь бракує.",
      en: "I can see the code of the sign. The quotes are all over the place: too many here, missing there.",
    },
  },
  {
    speaker: "zakhar",
    text: {
      ua: "**Лапки** — це межі напису. Переплутаєш їх, і машина не знає, де він скінчився.",
      en: "**Quotes** are the edges of the words. Mix them up and the machine cannot tell where they end.",
    },
  },
  {
    speaker: "mia",
    text: {
      ua: "А якщо апостроф є в самій назві? «Кімната зв'язку», наприклад.",
      en: "And what if the name itself has an apostrophe? “Operator's room”, say.",
    },
  },
  {
    speaker: "zakhar",
    text: {
      ua: "Отут люди й помиляються. Потренуйся на простому, тоді берися за головне табло.",
      en: "That is where people slip up. Practise on the easy ones, then take on the main sign.",
    },
  },
];

export const cards: LevelContent["cards"] = {
  happened: {
    ua: "Код табло пошкоджено. Лапки переплутані, тому замість назв на екранах сміття.",
    en: "The code of the signs is damaged. The quotes are mixed up, so the screens show garbage.",
  },
  todo: {
    ua: "Полагодити написи й вивести три назви на головне табло однією командою.",
    en: "Repair the words and show three names on the main sign with one command.",
  },
  why: {
    ua: "Python знаходить текст за лапками. Апостроф для нього теж лапка, тому межі треба вибирати з розумом.",
    en: "Python finds text by its quotes. To Python an apostrophe is a quote too, so the edges must be chosen with care.",
  },
};

export const result: LevelContent["result"] = {
  action: { ua: "Увімкнути табло", en: "Turn on the signs" },
  message: { ua: "Насосна", en: "Pump room" },
  dialogue: [
    {
      speaker: "sign",
      text: { ua: "Написи відновлено.", en: "Signs restored." },
    },
    {
      speaker: "mia",
      text: { ua: "Читається! Насосна просто переді мною, а склад трохи далі.", en: "I can read them! The pump room is right in front of me, and the store is a bit further on." },
    },
    {
      speaker: "zakhar",
      text: { ua: "Чудово. Заходь і глянь на пульт: який там тиск?", en: "Well done. Go in and look at the console: what is the pressure?" },
    },
    {
      speaker: "mia",
      text: { ua: "Не встигаю прочитати. Число блимне й одразу зникає, ніби пульт нічого не пам'ятає.", en: "I cannot read it in time. The number flashes and is gone, as if the console remembers nothing." },
    },
  ],
};
