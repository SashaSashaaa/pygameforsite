import type { LessonPart } from "../../types";

export const lesson: LessonPart[] = [
  {
    title: { ua: "⬇️ Згори вниз", en: "⬇️ From top to bottom" },
    body: [
      {
        ua: "Ви вже склали програму: кілька команд, кожна з нового рядка. Python виконує перший рядок, потім другий, потім третій.",
        en: "You have already put a program together: several commands, each on its own line. Python runs the first line, then the second, then the third.",
      },
      {
        ua: "Запустіть код і стежте: підсвічується рядок, який Python виконує зараз. Потім поміняйте рядки місцями й подивіться, що стане з водою.",
        en: "Run the code and watch: the line Python is running now lights up. Then swap the lines and see what happens to the water.",
      },
    ],
    note: {
      ua: "Переставили рядки — змінився результат. Python не вгадує, що ви мали на увазі.",
      en: "Swap the lines and the result changes. Python does not guess what you meant.",
    },
    code: {
      ua: 'print("Зачинити люк")\nprint("Відкачати воду")',
      en: 'print("Close the hatch")\nprint("Pump out the water")',
    },
  },
  {
    title: { ua: "🔇 Вимкнути команду", en: "🔇 Switch a command off" },
    body: [
      {
        ua: "Python пропускає все, що стоїть після знака `#`. Поставте його перед командою, і вона лишиться в коді, але не виконається.",
        en: "Python skips everything after a `#` sign. Put it before a command, and the command stays in the code but does not run.",
      },
      {
        ua: "Запустіть код: рядок із сиреною пропущено, і вона мовчить. Потім приберіть `#` і запустіть ще раз.",
        en: "Run the code: the siren line is skipped, and it stays silent. Then remove the `#` and run it again.",
      },
    ],
    code: {
      ua: 'print("Зачинити люк")\n# print("СИРЕНА!")\nprint("Увімкнути лампу")',
      en: 'print("Close the hatch")\n# print("SIREN!")\nprint("Turn on the lamp")',
    },
  },
  {
    title: { ua: "📝 Нотатки для людей", en: "📝 Notes for people" },
    body: [
      {
        ua: "Після знака `#` можна писати й звичайні слова. Python їх пропустить. Така нотатка називається **коментар**.",
        en: "You can write ordinary words after a `#` sign too. Python skips them. Such a note is called a **comment**.",
      },
      {
        ua: "Коментар пояснює, навіщо потрібна команда. Це як папірець, який Мія чіпляє на деталь. Запустіть код: чи з’явиться нотатка на екрані?",
        en: "A comment explains what a command is for, like the paper note Mia sticks on a part. Run the code: does the note appear on the screen?",
      },
    ],
    code: {
      ua: '# Щоб море не текло\nprint("Зачинити люк")',
      en: '# To keep the sea out\nprint("Close the hatch")',
    },
  },
];
