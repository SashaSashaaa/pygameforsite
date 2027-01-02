import type { Exercise } from "../../types";

export const exercises: Exercise[] = [
  {
    id: "enter",
    title: { ua: "Як заплисти в шлюз?", en: "How do you get into the airlock?" },
    task: {
      kind: "order",
      prompt: {
        ua: "Розставте команди й запустіть. Схема виконає їх по одній, і ви побачите, що вийде. Правильних порядків тут два.",
        en: "Arrange the commands and run them. The model carries them out one by one, so you can see what happens. Two different orders work here.",
      },
      start: [2, 0, 1],
      items: [
        { code: { ua: 'print("Відчинити люк")', en: 'print("Open the hatch")' }, early: { ua: "Цю команду можна виконати й раніше, й пізніше.", en: "This command can run earlier or later." }, after: [] },
        { code: { ua: 'print("Увімкнути прожектор")', en: 'print("Turn on the headlight")' }, early: { ua: "Цю команду можна виконати й раніше, й пізніше.", en: "This command can run earlier or later." }, after: [] },
        { code: { ua: 'print("Заплисти в шлюз")', en: 'print("Enter the airlock")' }, early: { ua: "«Світляк» рушив зарано. Подивіться на схемі, що йому завадило.", en: "The Svitliak set off too early. Look at the model to see what stopped it." }, after: [0, 1] },
      ],
      explanation: {
        ua: "Схема взяла верхню команду, потім наступну. Люк і прожектор мають спрацювати до того, як «Світляк» рушить.",
        en: "The model took the top command, then the next one. The hatch and the headlight have to work before the Svitliak sets off.",
      },
    },
    hints: [
      { ua: "Запустіть як є й подивіться, на якій команді щось піде не так.", en: "Run it as it is and watch which command goes wrong." },
      { ua: "«Світляк» має рушити останнім.", en: "The Svitliak should set off last." },
    ],
    similar: {
      kind: "order",
      prompt: {
        ua: "Тепер «Світляк» має запливти, а люк за ним зачинитися.",
        en: "Now the Svitliak has to get in, and the hatch has to close behind it.",
      },
      start: [3, 2, 0, 1],
      items: [
        { code: { ua: 'print("Відчинити люк")', en: 'print("Open the hatch")' }, early: { ua: "Цю команду можна виконати й раніше, й пізніше.", en: "This command can run earlier or later." }, after: [] },
        { code: { ua: 'print("Увімкнути прожектор")', en: 'print("Turn on the headlight")' }, early: { ua: "Цю команду можна виконати й раніше, й пізніше.", en: "This command can run earlier or later." }, after: [] },
        { code: { ua: 'print("Заплисти в шлюз")', en: 'print("Enter the airlock")' }, early: { ua: "«Світляк» рушив зарано. Подивіться на схемі, що йому завадило.", en: "The Svitliak set off too early. Look at the model to see what stopped it." }, after: [0, 1] },
        { code: { ua: 'print("Зачинити люк")', en: 'print("Close the hatch")' }, early: { ua: "Люк зачинився зарано, і «Світляк» лишився зовні.", en: "The hatch closed too early and the Svitliak was left outside." }, after: [0, 1, 2] },
      ],
      explanation: { ua: "Люк зачиняють останнім, коли «Світляк» уже всередині.", en: "The hatch closes last, when the Svitliak is already inside." },
    },
  },
  {
    id: "order",
    title: { ua: "Складіть порядок", en: "Put it in order" },
    task: {
      kind: "order",
      prompt: {
        ua: "Розставте команди так, щоб вода не потрапила на станцію, і запустіть. Помилилися — подивіться, де вода, і переставте.",
        en: "Arrange the commands so that no water gets into the station, then run them. If it goes wrong, see where the water is and rearrange.",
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
        ua: "Відкачайте воду ще раз і ввімкніть у камері лампу. Правильних порядків тут кілька.",
        en: "Pump out the water again and turn on the lamp in the chamber. Several orders work here.",
      },
      start: [2, 0, 1],
      items: [
        { code: { ua: 'print("Увімкнути лампу")', en: 'print("Turn on the lamp")' }, early: { ua: "Цю команду можна виконати й раніше, й пізніше.", en: "This command can run earlier or later." }, after: [] },
        { code: { ua: 'print("Зачинити люк")', en: 'print("Close the hatch")' }, early: { ua: "Цю команду можна виконати й раніше, й пізніше.", en: "This command can run earlier or later." }, after: [] },
        { code: { ua: 'print("Відкачати воду")', en: 'print("Pump out the water")' }, early: { ua: "Насос запущено зарано: люк ще відчинений.", en: "The pump started too early: the hatch is still open." }, after: [1] },
      ],
      explanation: {
        ua: "Лампа ні від чого не залежить, тому її місце не важливе. А насос має чекати на люк.",
        en: "The lamp does not depend on anything, so its place does not matter. But the pump has to wait for the hatch.",
      },
    },
  },
  {
    id: "danger",
    title: { ua: "Вгадайте, що станеться", en: "Guess what will happen" },
    task: {
      kind: "choice",
      prompt: { ua: "Ось стара програма. Прочитайте її та виберіть, чим усе закінчиться. Тоді схема її виконає.", en: "Here is the old program. Read it and choose how it will end. Then the model will run it." },
      code: { ua: 'print("Зачинити люк")\nprint("Відчинити двері")\nprint("Відкачати воду")\nprint("Вирівняти тиск")', en: 'print("Close the hatch")\nprint("Open the door")\nprint("Pump out the water")\nprint("Balance the pressure")' },
      options: [
        { text: { ua: "Вода піде геть, і двері відчиняться", en: "The water drains and the door opens" }, reply: { ua: "Порахуйте рядки: двері відчинилися ще до насоса.", en: "Count the lines: the door opened before the pump started." } },
        { text: { ua: "Вода потече на станцію", en: "Water will run into the station" }, correct: true, reply: { ua: "Так.", en: "Yes." } },
        { text: { ua: "Нічого: Python помітить небезпеку й зупиниться", en: "Nothing: Python will notice the danger and stop" }, reply: { ua: "Ні, програма дійшла до кінця. Python не знає, що таке вода чи небезпека.", en: "No, the program ran to the end. Python does not know what water or danger is." } },
      ],
      explanation: { ua: "Другий рядок відчинив двері, коли в камері ще була вода. Насос запрацював запізно. Python просто виконує рядок за рядком.", en: "The second line opened the door while there was still water in the chamber. The pump came too late. Python simply runs line after line." },
    },
    hints: [
      { ua: "Читайте згори вниз і після кожного рядка питайте себе: де зараз вода?", en: "Read from top to bottom and ask after every line: where is the water now?" },
      { ua: "Що стоїть вище: двері чи насос?", en: "Which is higher up: the door or the pump?" },
    ],
    similar: {
      kind: "choice",
      prompt: { ua: "А ця програма? Чи стане в камері сухо?", en: "What about this one? Will the chamber be dry?" },
      code: { ua: 'print("Відкачати воду")\nprint("Зачинити люк")', en: 'print("Pump out the water")\nprint("Close the hatch")' },
      options: [
        { text: { ua: "Так, обидві команди на місці", en: "Yes, both commands are there" }, reply: { ua: "Команди ті самі, але порядок інший. Насос працював, поки люк був відчинений.", en: "The commands are the same but the order is different. The pump ran while the hatch was open." } },
        { text: { ua: "Ні, насос запустився зарано", en: "No, the pump started too early" }, correct: true, reply: { ua: "Так.", en: "Yes." } },
      ],
      explanation: { ua: "Поки люк відчинений, море тече назад. Насос треба вмикати після люка.", en: "While the hatch is open, the sea flows back in. The pump has to come after the hatch." },
    },
  },
  {
    id: "off",
    title: { ua: "Вимкніть небезпечний рядок", en: "Switch off the dangerous line" },
    task: {
      kind: "code",
      prompt: {
        ua: "Запустіть і подивіться, який рядок усе псує. Тоді поставте перед ним знак `#` і запустіть ще раз. Більше нічого писати не треба.",
        en: "Run it and see which line ruins everything. Then put a `#` sign before it and run again. You do not need to write anything else.",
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
      explanation: { ua: "Рядок лишився в коді, але Python його пропустив, тому двері не відчинилися.", en: "The line is still in the code, but Python skipped it, so the door stayed shut." },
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
        ua: 'print("СИРЕНА!")\nprint("Зачинити люк")',
        en: 'print("SIREN!")\nprint("Close the hatch")',
      },
      expected: { ua: "Зачинити люк", en: "Close the hatch" },
      solution: {
        ua: '# print("СИРЕНА!")\nprint("Зачинити люк")',
        en: '# print("SIREN!")\nprint("Close the hatch")',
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
        ua: "Допишіть після `#` кілька слів: навіщо потрібен насос. Запустіть і подивіться, що схема зробить із нотаткою.",
        en: "After the `#`, add a few words: what is the pump for? Run it and see what the model does with the note.",
      },
      starter: { ua: 'print("Зачинити люк")\n# \nprint("Відкачати воду")', en: 'print("Close the hatch")\n# \nprint("Pump out the water")' },
      expected: { ua: "Зачинити люк\nВідкачати воду", en: "Close the hatch\nPump out the water" },
      solution: {
        ua: 'print("Зачинити люк")\n# Без цього станцію затопить\nprint("Відкачати воду")',
        en: 'print("Close the hatch")\n# Without this the station floods\nprint("Pump out the water")',
      },
      needs: "comment",
      explanation: { ua: "Схема пропустила нотатку. Вона потрібна людям: той, хто читатиме код після вас, зрозуміє, навіщо насос.", en: "The model skipped the note. It is there for people: whoever reads the code after you will know what the pump is for." },
    },
    hints: [
      { ua: "Поставте курсор у другому рядку, одразу після `# `.", en: "Put the cursor on the second line, right after `# `." },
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
        ua: "Програма для лампи в камері. Допишіть першу команду й увімкніть другу.",
        en: "A program for the lamp in the chamber. Fill in the first command and switch on the second.",
      },
      starter: {
        ua: '# Зачинити люк\nprint("")\n# Увімкнути лампу\n# print("Увімкнути лампу")',
        en: '# Close the hatch\nprint("")\n# Turn on the lamp\n# print("Turn on the lamp")',
      },
      expected: { ua: "Зачинити люк\nУвімкнути лампу", en: "Close the hatch\nTurn on the lamp" },
      solution: {
        ua: '# Зачинити люк\nprint("Зачинити люк")\n# Увімкнути лампу\nprint("Увімкнути лампу")',
        en: '# Close the hatch\nprint("Close the hatch")\n# Turn on the lamp\nprint("Turn on the lamp")',
      },
      explanation: { ua: "Працює. Так само готова й програма шлюзу.", en: "It works. The airlock program is ready in the same way." },
    },
  },
];
