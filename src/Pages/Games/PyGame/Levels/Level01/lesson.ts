import type { LessonPart } from "../../types";

export const lesson: LessonPart[] = [
  {
    title: { ua: "🧩 Що ви щойно склали", en: "🧩 What you have just built" },
    body: [
      { ua: "Програма — це команди для машини. Ваша команда каже: «Покажи цей текст на екрані».", en: "A program is commands for a machine. Your command says: “Show this text on the screen”." },
      { ua: "Змініть слово в лапках і натисніть «Запустити». Що покаже станція?", en: "Change the word inside the quotes and press “Run”. What does the station show?" },
    ],
    anatomy: [
      { code: { ua: "print", en: "print" }, meaning: { ua: "назва команди: «покажи»", en: "the command’s name: “show this”" } },
      { code: { ua: "( )", en: "( )" }, meaning: { ua: "дужки: усередині те, що треба показати", en: "brackets: what to show goes inside" } },
      { code: { ua: "\" \"", en: "\" \"" }, meaning: { ua: "лапки: межі тексту, на екран вони не потрапляють", en: "quotes: the edges of the text, they are not shown" } },
    ],
    code: { ua: "print(\"Тут Мія\")", en: "print(\"Mia is here\")" },
  },
];
