import type { Exercise } from "../../types";

export const exercises: Exercise[] = [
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
        ua: "Python виконає рядки саме так: згори вниз, по одному.",
        en: "Python will run the lines just like this: from top to bottom, one at a time.",
      },
    },
    hints: [
      { ua: "Спершу треба зупинити воду, яка тече ззовні.", en: "First stop the water that comes in from outside." },
      { ua: "Двері на станцію відчиняють останніми.", en: "The door to the station opens last." },
    ],
    similar: {
      kind: "order",
      prompt: {
        ua: "Мія готує ліхтар. Поставте команди по порядку.",
        en: "Mia is getting her lamp ready. Put the commands in order.",
      },
      start: [2, 0, 1],
      items: [
        {
          code: { ua: 'print("Вставити батарею")', en: 'print("Insert the battery")' },
          early: { ua: "Ця команда має стояти раніше.", en: "This command should come earlier." },
        },
        {
          code: { ua: 'print("Закрити кришку")', en: 'print("Close the cover")' },
          early: { ua: "Кришку закрито, а батареї всередині ще немає.", en: "The cover is closed, but there is no battery inside yet." },
        },
        {
          code: { ua: 'print("Увімкнути світло")', en: 'print("Turn on the light")' },
          early: { ua: "Ліхтар ще не зібраний, світла не буде.", en: "The lamp is not put together yet, so there is no light." },
        },
      ],
      explanation: { ua: "Кожен крок спирається на попередній.", en: "Each step relies on the one before it." },
    },
  },
  {
    id: "read",
    title: { ua: "Що покаже термінал?", en: "What will the terminal show?" },
    task: {
      kind: "choice",
      prompt: { ua: "Прочитайте програму згори вниз і виберіть результат.", en: "Read the program from top to bottom and choose the result." },
      code: {
        ua: '# Перевірка насоса\nprint("Насос готовий")\nprint("Люк зачинено")',
        en: '# Pump check\nprint("Pump ready")\nprint("Hatch closed")',
      },
      options: [
        {
          text: { ua: "Перевірка насоса\nНасос готовий\nЛюк зачинено", en: "Pump check\nPump ready\nHatch closed" },
          reply: { ua: "Перший рядок починається з `#`. Python його пропускає.", en: "The first line starts with `#`. Python skips it." },
        },
        {
          text: { ua: "Люк зачинено\nНасос готовий", en: "Hatch closed\nPump ready" },
          reply: { ua: "Python іде згори вниз. Яка команда `print` стоїть вище?", en: "Python goes from top to bottom. Which `print` is higher?" },
        },
        {
          text: { ua: "Насос готовий\nЛюк зачинено", en: "Pump ready\nHatch closed" },
          correct: true,
          reply: { ua: "Так.", en: "Yes." },
        },
      ],
      explanation: { ua: "Коментар на екран не потрапляє, а команди йдуть згори вниз.", en: "The comment is not shown, and the commands run from top to bottom." },
    },
    hints: [
      { ua: "Знайдіть рядок зі знаком `#`. Що Python із ним робить?", en: "Find the line with a `#` sign. What does Python do with it?" },
      { ua: "На екрані буде стільки рядків, скільки в коді команд `print`.", en: "The screen shows as many lines as there are `print` commands." },
    ],
    similar: {
      kind: "choice",
      prompt: { ua: "А що покаже ця програма?", en: "And what will this program show?" },
      code: {
        ua: 'print("Світло є")\n# print("Тривога")\nprint("Йду далі")',
        en: 'print("Light is on")\n# print("Alarm")\nprint("Moving on")',
      },
      options: [
        {
          text: { ua: "Світло є\nЙду далі", en: "Light is on\nMoving on" },
          correct: true,
          reply: { ua: "Так.", en: "Yes." },
        },
        {
          text: { ua: "Світло є\nТривога\nЙду далі", en: "Light is on\nAlarm\nMoving on" },
          reply: { ua: "Перед другою командою стоїть `#`, тому вона вимкнена.", en: "There is a `#` before the second command, so it is off." },
        },
        {
          text: { ua: "Тривога", en: "Alarm" },
          reply: { ua: "Усе навпаки: вимкнено саме цей рядок.", en: "It is the other way round: this is the line that is off." },
        },
      ],
      explanation: { ua: "Команда після `#` не виконується.", en: "A command after `#` does not run." },
    },
  },
  {
    id: "off",
    title: { ua: "Вимкніть небезпечний рядок", en: "Switch off the dangerous line" },
    task: {
      kind: "code",
      prompt: {
        ua: "Двері відчиняються, коли в камері ще вода. Вимкніть цю команду знаком `#`, але не стирайте: вона ще знадобиться.",
        en: "The door opens while there is still water in the chamber. Switch that command off with `#`, but do not delete it: you will need it later.",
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
      needsComment: true,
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
      needsComment: true,
      explanation: { ua: "Сирена мовчить, а команду легко повернути: досить прибрати `#`.", en: "The siren is silent, and the command is easy to bring back: just remove the `#`." },
    },
  },
  {
    id: "note",
    title: { ua: "Залиште нотатку", en: "Leave a note" },
    task: {
      kind: "code",
      prompt: {
        ua: "Додайте над командою коментар: поясніть своїми словами, навіщо вона. Сам результат не має змінитися.",
        en: "Add a comment above the command: explain in your own words what it is for. The result itself should not change.",
      },
      starter: { ua: 'print("Відкачати воду")', en: 'print("Pump out the water")' },
      expected: { ua: "Відкачати воду", en: "Pump out the water" },
      solution: {
        ua: '# Без цього станцію затопить\nprint("Відкачати воду")',
        en: '# Without this the station floods\nprint("Pump out the water")',
      },
      needsComment: true,
      explanation: { ua: "Тепер той, хто читатиме код після вас, зрозуміє, навіщо ця команда.", en: "Now whoever reads the code after you will know what the command is for." },
    },
    hints: [
      { ua: "Поставте курсор на початок і натисніть Enter, щоб зробити новий рядок.", en: "Put the cursor at the start and press Enter to make a new line." },
      { ua: "Нотатка починається зі знака `#`, лапки їй не потрібні.", en: "A note starts with `#` and does not need quotes." },
    ],
    similar: {
      kind: "code",
      prompt: { ua: "Поясніть коментарем і цю команду.", en: "Explain this command with a comment too." },
      starter: { ua: 'print("Увімкнути лампу")', en: 'print("Turn on the lamp")' },
      expected: { ua: "Увімкнути лампу", en: "Turn on the lamp" },
      solution: {
        ua: '# У камері темно\nprint("Увімкнути лампу")',
        en: '# It is dark in the chamber\nprint("Turn on the lamp")',
      },
      needsComment: true,
      explanation: { ua: "Добра нотатка пояснює причину, а не повторює команду.", en: "A good note gives the reason instead of repeating the command." },
    },
  },
  {
    id: "airlock",
    title: { ua: "Програма шлюзу", en: "The airlock program" },
    task: {
      kind: "code",
      prompt: {
        ua: "Мія записала план коментарями. Під кожним напишіть команду `print` з тим самим текстом, без номера.",
        en: "Mia wrote the plan as comments. Under each one write a `print` command with the same text, without the number.",
      },
      starter: {
        ua: "# 1. Зачинити люк\n\n# 2. Відкачати воду\n\n# 3. Вирівняти тиск\n\n# 4. Відчинити двері\n",
        en: "# 1. Close the hatch\n\n# 2. Pump out the water\n\n# 3. Balance the pressure\n\n# 4. Open the door\n",
      },
      expected: {
        ua: "Зачинити люк\nВідкачати воду\nВирівняти тиск\nВідчинити двері",
        en: "Close the hatch\nPump out the water\nBalance the pressure\nOpen the door",
      },
      solution: {
        ua: '# 1. Зачинити люк\nprint("Зачинити люк")\n# 2. Відкачати воду\nprint("Відкачати воду")\n# 3. Вирівняти тиск\nprint("Вирівняти тиск")\n# 4. Відчинити двері\nprint("Відчинити двері")',
        en: '# 1. Close the hatch\nprint("Close the hatch")\n# 2. Pump out the water\nprint("Pump out the water")\n# 3. Balance the pressure\nprint("Balance the pressure")\n# 4. Open the door\nprint("Open the door")',
      },
      needsComment: true,
      explanation: { ua: "Чотири команди по порядку, і кожна підписана. Можна запускати шлюз.", en: "Four commands in order, each with a note. The airlock is ready to run." },
    },
    hints: [
      { ua: "Почніть із порожнього рядка під першим коментарем.", en: "Start with the empty line under the first comment." },
      { ua: "Форма та сама, що на рівні 1: `print(\"текст\")`.", en: "The shape is the same as on level 1: `print(\"text\")`." },
      { ua: "Перша команда: `print(\"Зачинити люк\")`. Ще три такі самі.", en: "The first command is `print(\"Close the hatch\")`. Three more like it." },
    ],
    similar: {
      kind: "code",
      prompt: {
        ua: "Складіть за планом коротку програму для ліхтаря. Текст команд той самий, що в коментарях.",
        en: "Follow the plan and write a short program for the lamp. Use the same text as in the comments.",
      },
      starter: {
        ua: "# 1. Вставити батарею\n\n# 2. Увімкнути світло\n",
        en: "# 1. Insert the battery\n\n# 2. Turn on the light\n",
      },
      expected: { ua: "Вставити батарею\nУвімкнути світло", en: "Insert the battery\nTurn on the light" },
      solution: {
        ua: '# 1. Вставити батарею\nprint("Вставити батарею")\n# 2. Увімкнути світло\nprint("Увімкнути світло")',
        en: '# 1. Insert the battery\nprint("Insert the battery")\n# 2. Turn on the light\nprint("Turn on the light")',
      },
      needsComment: true,
      explanation: { ua: "Працює. Так само готова й програма шлюзу.", en: "It works. The airlock program is ready in the same way." },
    },
  },
];
