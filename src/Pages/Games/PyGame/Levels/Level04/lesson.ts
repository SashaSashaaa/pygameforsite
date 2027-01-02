import type { LessonPart } from "../../types";

export const lesson: LessonPart[] = [
  {
    title: { ua: "🍯 Банка з наліпкою", en: "🍯 A jar with a label" },
    body: [
      {
        ua: "Ви щойно зробили **змінну**. Це місце в пам'яті, у якого є назва. Як банка: на наліпці назва, всередині значення.",
        en: "You have just made a **variable**. It is a place in memory with a name. It is like a jar: the name is on the label, the value is inside.",
      },
      {
        ua: "Запустіть код. Потім змініть 40 на інше число й запустіть ще раз.",
        en: "Run the code. Then change 40 to another number and run it again.",
      },
    ],
    anatomy: [
      { code: { ua: "depth", en: "depth" }, meaning: { ua: "назва на наліпці, англійською «глибина»", en: "the name on the label" } },
      { code: { ua: "=", en: "=" }, meaning: { ua: "«поклади значення в банку»", en: "“put the value in the jar”" } },
      { code: { ua: "40", en: "40" }, meaning: { ua: "значення, яке зберігаємо", en: "the value we save" } },
    ],
    code: { ua: "depth = 40\nprint(depth)", en: "depth = 40\nprint(depth)" },
    note: {
      ua: "Назву змінної пишуть латинськими літерами, без пробілів. Числу лапки не потрібні.",
      en: "A variable name has no spaces. A number does not need quotes.",
    },
  },
  {
    title: { ua: "🏷️ Назва чи текст?", en: "🏷️ A name or text?" },
    body: [
      {
        ua: "У лапках — це просто текст, і Python покаже його літера в літеру. Без лапок — це назва змінної, і Python покаже те, що **всередині**.",
        en: "In quotes it is just text, and Python shows it letter by letter. Without quotes it is the name of a variable, and Python shows what is **inside**.",
      },
      {
        ua: "Запустіть код і порівняйте два рядки на екрані.",
        en: "Run the code and compare the two lines in the terminal.",
      },
    ],
    code: { ua: 'depth = 40\nprint("depth")\nprint(depth)', en: 'depth = 40\nprint("depth")\nprint(depth)' },
  },
  {
    title: { ua: "🔄 Нове значення", en: "🔄 A new value" },
    body: [
      {
        ua: "У банці лежить лише **одне** значення. Покладете нове — старе зникне.",
        en: "A jar holds only **one** value. Put in a new one and the old one is gone.",
      },
      {
        ua: "Запустіть код: та сама команда `print(depth)` покаже різні числа. Стежте за банкою: старе число випаде.",
        en: "Run the code: the same command `print(depth)` shows different numbers. Watch the jar: the old number drops out.",
      },
    ],
    code: { ua: "depth = 40\nprint(depth)\ndepth = 55\nprint(depth)", en: "depth = 40\nprint(depth)\ndepth = 55\nprint(depth)" },
  },
];
