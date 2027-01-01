import type { Exercise } from "../../types";

export const exercises: Exercise[] = [
  {
    id: "read",
    title: { ua: "Що буде останнім?", en: "What comes last?" },
    task: {
      kind: "choice",
      prompt: { ua: "Прочитайте програму згори вниз. Що термінал покаже **останнім**?", en: "Read the program from top to bottom. What will the terminal show **last**?" },
      code: {
        ua: 'print("Увімкнути мотор")\nprint("Увімкнути прожектор")\nprint("Заплисти в шлюз")',
        en: 'print("Start the motor")\nprint("Turn on the headlight")\nprint("Enter the airlock")',
      },
      options: [
        {
          text: { ua: "Увімкнути мотор", en: "Start the motor" },
          reply: { ua: "Це перший рядок, тому він з'явиться першим.", en: "This is the first line, so it appears first." },
        },
        {
          text: { ua: "Заплисти в шлюз", en: "Enter the airlock" },
          correct: true,
          reply: { ua: "Так.", en: "Yes." },
        },
        {
          text: { ua: "Усе з'явиться одночасно", en: "Everything appears at once" },
          reply: { ua: "Python не виконує все одразу. Він бере рядок за рядком.", en: "Python does not run everything at once. It takes one line after another." },
        },
      ],
      explanation: { ua: "Нижній рядок виконується останнім.", en: "The bottom line runs last." },
    },
    hints: [
      { ua: "Ведіть пальцем по рядках згори вниз.", en: "Move your finger down the lines from the top." },
      { ua: "Останнім виконується рядок, під яким уже нічого немає.", en: "The last line to run is the one with nothing below it." },
    ],
    similar: {
      kind: "choice",
      prompt: { ua: "А що ця програма покаже **першим**?", en: "And what will this program show **first**?" },
      code: { ua: 'print("Два")\nprint("Один")', en: 'print("Two")\nprint("One")' },
      options: [
        {
          text: { ua: "Один", en: "One" },
          reply: { ua: "Python не рахує за нас. Він дивиться лише на порядок рядків.", en: "Python does not count for us. It only looks at the order of the lines." },
        },
        {
          text: { ua: "Два", en: "Two" },
          correct: true,
          reply: { ua: "Так.", en: "Yes." },
        },
      ],
      explanation: { ua: "Верхній рядок завжди перший, що б у ньому не було.", en: "The top line is always first, whatever it says." },
    },
  },
  {
    id: "order",
    title: { ua: "Складіть порядок", en: "Put it in order" },
    task: {
      kind: "order",
      prompt: {
        ua: "Розставте команди так, щоб вода не потрапила на станцію. Кнопки зі стрілками рухають рядок.",
        en: "Arrange the commands so that no water gets into the station. The arrow buttons move a line.",
      },
      start: [3, 1, 0, 2],
      items: [
        {
          code: { ua: 'print("Зачинити люк")', en: 'print("Close the hatch")' },
          early: { ua: "Ця команда має стояти раніше.", en: "This command should come earlier." },
        },
        {
          code: { ua: 'print("Відкачати воду")', en: 'print("Pump out the water")' },
          early: {
            ua: "Насос запущено зарано: люк ще відчинений, і море заливає камеру знову.",
            en: "The pump started too early: the hatch is still open and the sea fills the chamber again.",
          },
        },
        {
          code: { ua: 'print("Вирівняти тиск")', en: 'print("Balance the pressure")' },
          early: {
            ua: "Тиск вирівнюють зарано: у камері ще вода.",
            en: "It is too early to balance the pressure: there is still water in the chamber.",
          },
        },
        {
          code: { ua: 'print("Відчинити двері")', en: 'print("Open the door")' },
          early: {
            ua: "Двері відчиняться зарано, і станцію затопить.",
            en: "The door opens too early and the station is flooded.",
          },
        },
      ],
      explanation: {
        ua: "Кожен крок готує наступний: зачинили люк — море не тече, відкачали воду — можна вирівняти тиск, аж тоді двері.",
        en: "Each step prepares the next: with the hatch closed the sea stays out, with the water gone the pressure can be balanced, and only then the door.",
      },
    },
    hints: [
      { ua: "Спершу треба зупинити воду, яка тече ззовні.", en: "First stop the water that comes in from outside." },
      { ua: "Двері на станцію відчиняють останніми.", en: "The door to the station opens last." },
    ],
    similar: {
      kind: "order",
      prompt: {
        ua: "Мія збирається. Поставте команди так, щоб нічого не забути. Правильних варіантів кілька.",
        en: "Mia is getting ready. Put the commands in order so nothing is left behind. There is more than one right answer.",
      },
      start: [2, 0, 1],
      items: [
        {
          code: { ua: 'print("Взяти ключ")', en: 'print("Take the key")' },
          early: { ua: "Цю команду можна виконати будь-коли до виходу.", en: "This command can run any time before leaving." },
          after: [],
        },
        {
          code: { ua: 'print("Взяти ліхтар")', en: 'print("Take the torch")' },
          early: { ua: "Цю команду можна виконати будь-коли до виходу.", en: "This command can run any time before leaving." },
          after: [],
        },
        {
          code: { ua: 'print("Вийти з батискафа")', en: 'print("Leave the bathyscaphe")' },
          early: { ua: "Мія вийшла зарано: ключ або ліхтар лишився всередині.", en: "Mia left too early: the key or the torch is still inside." },
          after: [0, 1],
        },
      ],
      explanation: {
        ua: "Ключ і ліхтар можна взяти в будь-якому порядку. Важливо лише, щоб обидва були до виходу.",
        en: "The key and the torch can go in either order. They just both have to come before leaving.",
      },
    },
  },
  {
    id: "danger",
    title: { ua: "Знайдіть небезпечний рядок", en: "Find the dangerous line" },
    task: {
      kind: "bug",
      prompt: { ua: "Хтось переплутав порядок, і станцію затопить. Натисніть на рядок, який стоїть зарано.", en: "Someone mixed up the order and the station will flood. Tap the line that comes too early." },
      lines: [
        { code: { ua: "print(\"Зачинити люк\")", en: "print(\"Close the hatch\")" }, reply: { ua: "Люк справді зачиняють першим. Тут усе гаразд.", en: "The hatch does close first. This line is fine." } },
        { code: { ua: "print(\"Відчинити двері\")", en: "print(\"Open the door\")" }, reply: { ua: "Так.", en: "Yes." } },
        { code: { ua: "print(\"Відкачати воду\")", en: "print(\"Pump out the water\")" }, reply: { ua: "Насос потрібен. А що сталося ще до нього?", en: "The pump is needed. But what happened before it?" } },
        { code: { ua: "print(\"Вирівняти тиск\")", en: "print(\"Balance the pressure\")" }, reply: { ua: "Тиск вирівнюють після насоса, тож цей рядок на місці.", en: "The pressure is balanced after the pump, so this line is in place." } },
      ],
      wrong: 1,
      explanation: { ua: "Двері відчиняться, коли в камері ще вода. Python не знає, що це небезпечно: він просто виконує другий рядок другим.", en: "The door opens while there is still water in the chamber. Python does not know this is dangerous: it just runs the second line second." },
    },
    hints: [
      { ua: "Читайте згори вниз і уявляйте, що діється в камері після кожного рядка.", en: "Read from top to bottom and picture the chamber after every line." },
      { ua: "Після якого рядка вода потече на станцію?", en: "After which line does the water run into the station?" },
    ],
    similar: {
      kind: "bug",
      prompt: { ua: "Ліхтар не засвітився. Який рядок стоїть зарано?", en: "The lamp did not light up. Which line comes too early?" },
      lines: [
        { code: { ua: "print(\"Увімкнути світло\")", en: "print(\"Turn on the light\")" }, reply: { ua: "Так.", en: "Yes." } },
        { code: { ua: "print(\"Вставити батарею\")", en: "print(\"Insert the battery\")" }, reply: { ua: "Батарея потрібна. Але чи не запізно її вставили?", en: "The battery is needed. But did it come too late?" } },
        { code: { ua: "print(\"Закрити кришку\")", en: "print(\"Close the cover\")" }, reply: { ua: "Кришку закривають після батареї. Тут усе гаразд.", en: "The cover closes after the battery. This line is fine." } },
      ],
      wrong: 0,
      explanation: { ua: "Світло вмикають останнім, коли батарея вже на місці.", en: "The light comes last, when the battery is already in." },
    },
  },
  {
    id: "off",
    title: { ua: "Вимкніть небезпечний рядок", en: "Switch off the dangerous line" },
    task: {
      kind: "code",
      prompt: {
        ua: "Двері відчиняються, коли в камері ще вода. Поставте перед цією командою знак `#`. Більше нічого писати не треба.",
        en: "The door opens while there is still water in the chamber. Put a `#` sign before that command. You do not need to write anything else.",
      },
      starter: {
        ua: 'print("Зачинити люк")\nprint("Відчинити двері")\nprint("Відкачати воду")',
        en: 'print("Close the hatch")\nprint("Open the door")\nprint("Pump out the water")',
      },
      expected: { ua: "Зачинити люк\nВідкачати воду", en: "Close the hatch\nPump out the water" },
      solution: {
        ua: 'print("Зачинити люк")\n# print("Відчинити двері")\nprint("Відкачати воду")',
        en: 'print("Close the hatch")\n# print("Open the door")\nprint("Pump out the water")',
      },
      needs: "comment",
      explanation: { ua: "Рядок лишився в коді, але Python його більше не виконує.", en: "The line is still in the code, but Python no longer runs it." },
    },
    hints: [
      { ua: "Який рядок затопить станцію?", en: "Which line floods the station?" },
      { ua: "Знак `#` ставлять на самому початку рядка.", en: "The `#` sign goes at the very start of the line." },
      { ua: "Другий рядок має починатися так: `# print(`", en: "The second line should start like this: `# print(`" },
    ],
    similar: {
      kind: "code",
      prompt: { ua: "Сирена заважає слухати Захара. Вимкніть її знаком `#`.", en: "The siren drowns out Zakhar. Switch it off with `#`." },
      starter: {
        ua: 'print("СИРЕНА!")\nprint("Захаре, чую вас")',
        en: 'print("SIREN!")\nprint("Zakhar, I hear you")',
      },
      expected: { ua: "Захаре, чую вас", en: "Zakhar, I hear you" },
      solution: {
        ua: '# print("СИРЕНА!")\nprint("Захаре, чую вас")',
        en: '# print("SIREN!")\nprint("Zakhar, I hear you")',
      },
      needs: "comment",
      explanation: { ua: "Сирена мовчить, а команду легко повернути: досить прибрати `#`.", en: "The siren is silent, and the command is easy to bring back: just remove the `#`." },
    },
  },
  {
    id: "note",
    title: { ua: "Залиште нотатку", en: "Leave a note" },
    task: {
      kind: "code",
      prompt: {
        ua: "Допишіть після `#` кілька слів: навіщо ця команда. Сам результат не зміниться.",
        en: "After the `#`, add a few words: what is this command for? The result will not change.",
      },
      starter: { ua: '# \nprint("Відкачати воду")', en: '# \nprint("Pump out the water")' },
      expected: { ua: "Відкачати воду", en: "Pump out the water" },
      solution: {
        ua: '# Без цього станцію затопить\nprint("Відкачати воду")',
        en: '# Without this the station floods\nprint("Pump out the water")',
      },
      needs: "comment",
      explanation: { ua: "Тепер той, хто читатиме код після вас, зрозуміє, навіщо ця команда.", en: "Now whoever reads the code after you will know what the command is for." },
    },
    hints: [
      { ua: "Поставте курсор у першому рядку, одразу після `# `.", en: "Put the cursor on the first line, right after `# `." },
      { ua: "Наприклад: «щоб не затопило станцію». Лапки тут не потрібні.", en: "For example: so the station stays dry. No quotes needed here." },
    ],
    similar: {
      kind: "code",
      prompt: { ua: "Поясніть коментарем і цю команду.", en: "Explain this command with a comment too." },
      starter: { ua: '# \nprint("Увімкнути лампу")', en: '# \nprint("Turn on the lamp")' },
      expected: { ua: "Увімкнути лампу", en: "Turn on the lamp" },
      solution: {
        ua: '# У камері темно\nprint("Увімкнути лампу")',
        en: '# It is dark in the chamber\nprint("Turn on the lamp")',
      },
      needs: "comment",
      explanation: { ua: "Добра нотатка пояснює причину, а не повторює команду.", en: "A good note gives the reason instead of repeating the command." },
    },
  },
  {
    id: "airlock",
    title: { ua: "Програма шлюзу", en: "The airlock program" },
    task: {
      kind: "code",
      prompt: {
        ua: "Програма майже готова. Допишіть текст у другій і третій командах, як у коментарях над ними. Потім увімкніть останню: приберіть перед нею `#`.",
        en: "The program is almost ready. Fill in the second and third commands using the comments above them. Then switch on the last one: remove the `#` before it.",
      },
      starter: {
        ua: '# Зачинити люк\nprint("Зачинити люк")\n# Відкачати воду\nprint("")\n# Вирівняти тиск\nprint("")\n# Відчинити двері\n# print("Відчинити двері")',
        en: '# Close the hatch\nprint("Close the hatch")\n# Pump out the water\nprint("")\n# Balance the pressure\nprint("")\n# Open the door\n# print("Open the door")',
      },
      expected: {
        ua: "Зачинити люк\nВідкачати воду\nВирівняти тиск\nВідчинити двері",
        en: "Close the hatch\nPump out the water\nBalance the pressure\nOpen the door",
      },
      solution: {
        ua: '# Зачинити люк\nprint("Зачинити люк")\n# Відкачати воду\nprint("Відкачати воду")\n# Вирівняти тиск\nprint("Вирівняти тиск")\n# Відчинити двері\nprint("Відчинити двері")',
        en: '# Close the hatch\nprint("Close the hatch")\n# Pump out the water\nprint("Pump out the water")\n# Balance the pressure\nprint("Balance the pressure")\n# Open the door\nprint("Open the door")',
      },
      explanation: { ua: "Чотири команди по порядку, і кожна підписана. Можна запускати шлюз.", en: "Four commands in order, each with a note. The airlock is ready to run." },
    },
    hints: [
      { ua: "Текст для кожної команди стоїть у коментарі просто над нею.", en: "The text for each command is in the comment right above it." },
      { ua: "Друга команда: `print(\"Відкачати воду\")`. Третя така сама, лише текст інший.", en: "The second command is `print(\"Pump out the water\")`. The third is the same with different text." },
      { ua: "В останньому рядку приберіть `#` і пробіл після нього.", en: "On the last line remove the `#` and the space after it." },
    ],
    similar: {
      kind: "code",
      prompt: {
        ua: "Програма для ліхтаря. Допишіть першу команду й увімкніть другу.",
        en: "A program for the torch. Fill in the first command and switch on the second.",
      },
      starter: {
        ua: '# Вставити батарею\nprint("")\n# Увімкнути світло\n# print("Увімкнути світло")',
        en: '# Insert the battery\nprint("")\n# Turn on the light\n# print("Turn on the light")',
      },
      expected: { ua: "Вставити батарею\nУвімкнути світло", en: "Insert the battery\nTurn on the light" },
      solution: {
        ua: '# Вставити батарею\nprint("Вставити батарею")\n# Увімкнути світло\nprint("Увімкнути світло")',
        en: '# Insert the battery\nprint("Insert the battery")\n# Turn on the light\nprint("Turn on the light")',
      },
      explanation: { ua: "Працює. Так само готова й програма шлюзу.", en: "It works. The airlock program is ready in the same way." },
    },
  },
];
