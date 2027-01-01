import type { LessonPart } from "../../types";

export const lesson: LessonPart[] = [
  {
    title: { ua: "Згори вниз", en: "From top to bottom" },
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
    code: {
      ua: 'print("Три")\nprint("Два")\nprint("Один")',
      en: 'print("Three")\nprint("Two")\nprint("One")',
    },
  },
  {
    title: { ua: "Нотатки для людей", en: "Notes for people" },
    body: [
      {
        ua: "Усе, що стоїть після знака `#`, Python пропускає. Такий рядок називають **коментарем**.",
        en: "Python skips everything after a `#` sign. Such a line is called a **comment**.",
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
  {
    title: { ua: "Вимкнути команду", en: "Switch a command off" },
    body: [
      {
        ua: "Якщо поставити `#` перед командою, Python вважатиме її нотаткою й не виконає. Команда лишається в коді, але вимкнена.",
        en: "Put `#` before a command and Python treats it as a note and does not run it. The command stays in the code, but it is off.",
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
];
