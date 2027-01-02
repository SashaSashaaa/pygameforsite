import type { DialogueLine, Explore } from "../../types";

export const talks = {
  corridor: [
    {
      speaker: "mia",
      text: {
        ua: "Я на станції! Переді мною довгий коридор і багато дверей. Марини не видно й не чути.",
        en: "I am in the station! There is a long corridor with a lot of doors. No sign of Maryna.",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "Станція на резерві: повітря є, а світла й тепла обмаль. Повернемо їх, і шукати буде легше. Знайди **насосну**.",
        en: "The station is on backup: there is air, but little light or heat. Let us bring them back, then it will be easier to search. Find the **pump room**.",
      },
    },
    {
      speaker: "mia",
      text: {
        ua: "Знайти б… Табло над дверима блимають, а прочитати нічого не можна.",
        en: "If only I could… The signs above the doors flicker, but I cannot read a thing.",
      },
    },
  ],
  code: [
    {
      speaker: "mia",
      text: {
        ua: "Бачу код табло. Його ніби хтось навмисне зіпсував: лапки десь зайві, десь бракує.",
        en: "I can see the code of the sign. It looks as if someone broke it on purpose: too many quotes here, missing ones there.",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "**Лапки** — це межі напису. Переплутаєш їх, і машина не знає, де він скінчився. Спробуй кілька команд і дивися на табло.",
        en: "**Quotes** are the edges of the words. Mix them up and the machine cannot tell where they end. Try a few commands and watch the sign.",
      },
    },
  ],
  firstSign: [
    {
      speaker: "mia",
      text: {
        ua: "Є, «П'ята палуба» світиться! А ось програма одразу на кілька табло. Але вона не запускається.",
        en: "Yes, “Diver’s locker” is lit! And here is a program for several signs at once. But it will not run.",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "Одна помилка зупиняє всю програму. Знайди її й полагодь.",
        en: "One mistake stops the whole program. Find it and fix it.",
      },
    },
  ],
  dock: [
    {
      speaker: "mia",
      text: {
        ua: "Склад підписано! А на цьому табло лапки мають бути в самій назві: батискаф \"Світляк\".",
        en: "The store has its sign back! But this sign needs quotes in the name itself: bathyscaphe \"Svitliak\".",
      },
    },
  ],
  mainSign: [
    {
      speaker: "sign",
      text: {
        ua: "Головне табло. Потрібні три назви, кожна з нового рядка.",
        en: "Main sign. Three names needed, each on a new line.",
      },
    },
    {
      speaker: "mia",
      text: {
        ua: "Три рядки однією командою? Хіба так можна?",
        en: "Three lines with one command? Is that possible?",
      },
    },
  ],
  ready: [
    {
      speaker: "zakhar",
      text: {
        ua: "Тепер ти знаєш усе, що треба. Берися за головне табло.",
        en: "Now you know all you need. Take on the main sign.",
      },
    },
  ],
  outcome: [
    {
      speaker: "sign",
      text: {
        ua: "Написи відновлено.",
        en: "Signs restored.",
      },
    },
    {
      speaker: "mia",
      text: {
        ua: "Читається! Насосна просто переді мною, а склад трохи далі.",
        en: "I can read them! The pump room is right in front of me, and the store is a bit further on.",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "Чудово. Заходь і глянь на пульт: який там тиск?",
        en: "Well done. Go in and look at the console: what is the pressure?",
      },
    },
    {
      speaker: "mia",
      text: {
        ua: "Не встигаю прочитати. Число блимне й одразу зникає, ніби пульт нічого не пам'ятає.",
        en: "I cannot read it in time. The number flashes and is gone, as if the console remembers nothing.",
      },
    },
  ],
} satisfies Record<string, DialogueLine[]>;

export const explore: Explore = {
  focus: 80,
  spots: [
    {
      x: 85.5,
      y: 22,
      icon: "📺",
      name: { ua: "Табло", en: "Sign" },
      text: { ua: "Світиться, але показує !!Нас#?%&!! замість назви. Зламаний код, а не лампа.", en: "It is lit, but it shows !!Pum#?%&!! instead of a name. The code is broken, not the lamp." },
    },
    {
      x: 85,
      y: 46,
      icon: "🚪",
      name: { ua: "Двері", en: "Doors" },
      text: { ua: "Усі двері однакові. Без назви не вгадати, де **насосна**, а де склад.", en: "All the doors look the same. Without names you cannot tell the **pump room** from the store." },
    },
    {
      x: 8,
      y: 26,
      icon: "🌊",
      name: { ua: "Ілюмінатор", en: "Porthole" },
      text: { ua: "За склом риби й темна глибина. Станція спускається далеко вниз.", en: "Fish and dark water behind the glass. The station goes a long way down." },
    },
  ],
};
