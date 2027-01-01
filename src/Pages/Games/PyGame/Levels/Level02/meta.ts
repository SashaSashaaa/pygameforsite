import type { LevelMeta } from "../../types";

export const level02: LevelMeta = {
  id: 2,
  title: { ua: "Порядок має значення", en: "Order Matters" },
  goal: {
    ua: "Надіслати команди шлюзу в правильному порядку, щоб відкачати воду й не затопити станцію.",
    en: "Send the airlock its commands in the right order, so the water is pumped out and the station stays dry.",
  },
  summary: {
    skills: [
      { ua: "Читати програму згори вниз, рядок за рядком", en: "Read a program from top to bottom, line by line" },
      { ua: "Ставити команди в потрібному порядку", en: "Put commands in the right order" },
      { ua: "Залишати нотатки після знака `#`", en: "Leave notes after the `#` sign" },
      { ua: "Тимчасово вимикати команду знаком `#`", en: "Switch a command off for a while with `#`" },
    ],
    commands: [
      { code: { ua: "# нотатка", en: "# a note" }, meaning: { ua: "коментар для людей, Python його пропускає", en: "a comment for people, Python skips it" } },
      { code: { ua: "# print(\"Стоп\")", en: "# print(\"Stop\")" }, meaning: { ua: "вимкнена команда", en: "a command that is switched off" } },
    ],
    change: {
      ua: "Шлюз сухий, внутрішні двері відчинені. Мія стоїть усередині станції.",
      en: "The airlock is dry and the inner door is open. Mia is standing inside the station.",
    },
    next: {
      ua: "У коридорі темно, а табло над дверима показують сміття замість назв. Без них не знайти насосну.",
      en: "The corridor is dark, and the signs above the doors show garbage instead of names. Without them there is no finding the pump room.",
    },
  },
};
