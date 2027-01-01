import type { LessonPart } from "../../types";

export const lesson: LessonPart[] = [
  {
    title: { ua: "💬 Команда «покажи»", en: "💬 The “show it” command" },
    body: [
      {
        ua: "Програма — це список команд для машини. Команда `print` каже: «Покажи цей текст на екрані».",
        en: "A program is a list of commands for a machine. The `print` command says: “Show this text on the screen”.",
      },
      {
        ua: "Натисніть «Запустити» й подивіться в термінал. Потім змініть слово в лапках і запустіть ще раз.",
        en: "Press “Run” and look at the terminal. Then change the word inside the quotes and run it again.",
      },
    ],
    code: { ua: 'print("Привіт")', en: 'print("Hello")' },
  },
  {
    title: { ua: "🧩 З чого складається команда", en: "🧩 The parts of the command" },
    body: [
      {
        ua: "Команда, як вентиль, складається з деталей. Забрати одну — і нічого не крутиться.",
        en: "A command is made of parts, like a valve. Take one away and nothing turns.",
      },
    ],
    anatomy: [
      { code: { ua: "print", en: "print" }, meaning: { ua: "назва команди, усі літери малі", en: "the command’s name, all small letters" } },
      { code: { ua: "( )", en: "( )" }, meaning: { ua: "дужки: усередині те, що треба показати", en: "brackets: what to show goes inside" } },
      { code: { ua: '" "', en: '" "' }, meaning: { ua: "лапки: межі тексту, на екран вони не потрапляють", en: "quotes: the edges of the text, they are not shown" } },
    ],
    code: { ua: 'print("Тут Мія")', en: 'print("Mia is here")' },
  },
  {
    title: { ua: "🔤 Навіщо лапки", en: "🔤 Why quotes matter" },
    body: [
      {
        ua: "Без лапок Python думає, що слово — це назва якоїсь речі, і шукає її. Не знаходить і зупиняється з помилкою.",
        en: "Without quotes Python thinks the word is the name of something and looks for it. It finds nothing and stops with an error.",
      },
      {
        ua: "Помилка — це не покарання, а підказка. Запустіть цей код, прочитайте пояснення, а потім додайте лапки.",
        en: "An error is a clue, not a punishment. Run this code, read the explanation, then add the quotes.",
      },
    ],
    code: { ua: "print(Шлюз)", en: "print(Airlock)" },
    note: {
      ua: "Лапки можуть бути подвійні `\"` або одинарні `'`. Головне, щоб на початку й у кінці були однакові.",
      en: "Quotes can be double `\"` or single `'`. They just have to match at the start and the end.",
    },
  },
];
