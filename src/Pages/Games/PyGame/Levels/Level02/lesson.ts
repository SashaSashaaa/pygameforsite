import type { LessonPart } from "../../types";

export const lesson: LessonPart[] = [
  {
    title: { ua: "⬇️ Згори вниз", en: "⬇️ From top to bottom" },
    body: [
      {
        ua: "У програмі може бути багато команд, кожна з нового рядка. Python виконує перший рядок, потім другий, потім третій.",
        en: "A program can have many commands, each on its own line. Python runs the first line, then the second, then the third.",
      },
      {
        ua: "Запустіть код і стежте за терміналом. Потім поміняйте рядки місцями й подивіться, що зміниться.",
        en: "Run the code and watch the terminal. Then swap the lines and see what changes.",
      },
    ],
    note: {
      ua: "Переставили рядки — змінився результат. Python не вгадує, що ви мали на увазі.",
      en: "Swap the lines and the result changes. Python does not guess what you meant.",
    },
    code: {
      ua: 'print("Три")\nprint("Два")\nprint("Один")',
      en: 'print("Three")\nprint("Two")\nprint("One")',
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
        ua: "Запустіть код: сирена мовчить. Потім приберіть `#` і запустіть ще раз.",
        en: "Run the code: the siren is silent. Then remove the `#` and run it again.",
      },
    ],
    code: {
      ua: 'print("Насос працює")\n# print("СИРЕНА!")\nprint("Тиск у нормі")',
      en: 'print("Pump is running")\n# print("SIREN!")\nprint("Pressure is normal")',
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
      ua: '# Попереджаємо «Чайку»\nprint("Заходжу в шлюз")',
      en: '# Warn Chaika\nprint("Entering the airlock")',
    },
  },
];
