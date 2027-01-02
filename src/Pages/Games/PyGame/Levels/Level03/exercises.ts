import type { Exercise } from "../../types";

export const exercises: Exercise[] = [
  {
    id: "choose",
    title: { ua: "Яка команда спрацює?", en: "Which command will work?" },
    task: {
      kind: "choice",
      runs: true,
      prompt: {
        ua: "На табло має з'явитися `Кімната зв'язку`. Виберіть команду, і вона одразу запуститься. Помилитися не страшно.",
        en: "The sign should show `Operator's room`. Choose a command and it will run right away. Mistakes are safe.",
      },
      options: [
        {
          text: { ua: "print('Кімната зв'язку')", en: "print('Operator's room')" },
          reply: {
            ua: "Апостроф закриє текст після «зв», і решту Python не зрозуміє.",
            en: "The apostrophe ends the text after “Operator”, and Python cannot understand the rest.",
          },
        },
        {
          text: { ua: 'print("Кімната зв\'язку")', en: 'print("Operator\'s room")' },
          correct: true,
          reply: { ua: "Так.", en: "Yes." },
        },
        {
          text: { ua: "print(\"Кімната зв'язку')", en: "print(\"Operator's room')" },
          reply: {
            ua: "Текст почався з подвійних лапок, тож ними має й закінчитися.",
            en: "The text starts with a double quote, so it must end with one.",
          },
        },
      ],
      explanation: {
        ua: "Зовні подвійні лапки, тому апостроф усередині — звичайна частина тексту.",
        en: "The outer quotes are double, so the apostrophe inside is just part of the text.",
      },
    },
    hints: [
      { ua: "Спробуйте будь-яку команду й подивіться, що скаже табло.", en: "Try any command and see what the sign does." },
      { ua: "На початку й у кінці мають бути однакові лапки.", en: "The quotes at the start and the end must match." },
    ],
    similar: {
      kind: "choice",
      runs: true,
      prompt: {
        ua: "Тепер потрібен напис `Черговий: Дем'ян`. Яка команда спрацює?",
        en: "Now the sign should show `Today's guard`. Which command will work?",
      },
      options: [
        {
          text: { ua: 'print("Черговий: Дем\'ян")', en: 'print("Today\'s guard")' },
          correct: true,
          reply: { ua: "Так.", en: "Yes." },
        },
        {
          text: { ua: "print('Черговий: Дем'ян')", en: "print('Today's guard')" },
          reply: { ua: "Апостроф в імені закриє текст завчасно.", en: "The apostrophe ends the text too early." },
        },
        {
          text: { ua: "print(Черговий: Дем'ян)", en: "print(Today's guard)" },
          reply: { ua: "Тексту без лапок Python не зрозуміє.", en: "Python does not understand text without quotes." },
        },
      ],
      explanation: { ua: "Є апостроф — зовні подвійні лапки.", en: "There is an apostrophe, so the outer quotes are double." },
    },
  },
  {
    id: "broken",
    title: { ua: "Яке табло зламане?", en: "Which sign is broken?" },
    task: {
      kind: "repair",
      prompt: { ua: "Запустіть програму. Вона зупиниться через один рядок. Знайдіть його й виправте.", en: "Run the program. One line will stop it. Find that line and fix it." },
      lines: [
        { code: { ua: "print(\"Склад\")", en: "print(\"Store\")" }, reply: { ua: "Дві подвійні лапки, усе парне. Цей рядок працює.", en: "Two double quotes, a proper pair. This line works." } },
        { code: { ua: "print('Пральня')", en: "print('Laundry')" }, reply: { ua: "Одинарні лапки теж годяться, якщо вони з обох боків.", en: "Single quotes are fine too, if they are on both sides." } },
        { code: { ua: "print(\"Їдальня')", en: "print(\"Canteen')" }, reply: { ua: "Знайшли! Початок і кінець мають різні лапки. Виправте останню.", en: "Found it! The start and the end have different quotes. Fix the last one." } },
        { code: { ua: "print(\"П'ята палуба\")", en: "print(\"Diver's locker\")" }, reply: { ua: "Апостроф усередині подвійних лапок не заважає.", en: "An apostrophe inside double quotes does no harm." } },
      ],
      wrong: 2,
      fixed: { ua: "print(\"Склад\")\nprint('Пральня')\nprint(\"Їдальня\")\nprint(\"П'ята палуба\")", en: "print(\"Store\")\nprint('Laundry')\nprint(\"Canteen\")\nprint(\"Diver's locker\")" },
      expected: { ua: "Склад\nПральня\nЇдальня\nП'ята палуба", en: "Store\nLaundry\nCanteen\nDiver's locker" },
      explanation: { ua: "Текст почався з подвійної лапки, а закінчився одинарною. Python шукав пару й не знайшов, тому не показав жодного напису.", en: "The text starts with a double quote and ends with a single one. Python looked for the pair, did not find it, and showed no signs at all." },
    },
    hints: [
      { ua: "Дивіться лише на першу й останню лапку кожного рядка.", en: "Look only at the first and the last quote of every line." },
      { ua: "Лапки на краях мають бути однакові.", en: "The quotes on the edges must be the same." },
    ],
    similar: {
      kind: "repair",
      prompt: { ua: "Ще одна програма для табло. Запустіть, знайдіть помилку й виправте.", en: "One more program for the signs. Run it, find the mistake and fix it." },
      lines: [
        { code: { ua: "print('Кухня')", en: "print('Kitchen')" }, reply: { ua: "Лапки парні, рядок працює.", en: "The quotes match, this line works." } },
        { code: { ua: "print('М'яке світло')", en: "print('Cook's table')" }, reply: { ua: "Знайшли! Апостроф закриває текст завчасно. Поставте зовні подвійні лапки.", en: "Found it! The apostrophe ends the text too early. Put double quotes on the outside." } },
        { code: { ua: "print(\"Вихід\")", en: "print(\"Exit\")" }, reply: { ua: "Лапки парні, рядок працює.", en: "The quotes match, this line works." } },
      ],
      wrong: 1,
      fixed: { ua: "print('Кухня')\nprint(\"М'яке світло\")\nprint(\"Вихід\")", en: "print('Kitchen')\nprint(\"Cook's table\")\nprint(\"Exit\")" },
      expected: { ua: "Кухня\nМ'яке світло\nВихід", en: "Kitchen\nCook's table\nExit" },
      explanation: { ua: "Апостроф закрив текст завчасно, бо зовні такі самі лапки.", en: "The apostrophe ended the text too early, because the outer quotes are the same sign." },
    },
  },
  {
    id: "apostrophe",
    title: { ua: "Полагодьте напис", en: "Repair the sign" },
    task: {
      kind: "code",
      prompt: {
        ua: "Це табло мало показувати `П'ята палуба`, але лапки підвели. Виправте їх.",
        en: "This sign should show `Diver's locker`, but the quotes let it down. Fix them.",
      },
      starter: { ua: "print('П'ята палуба')", en: "print('Diver's locker')" },
      expected: { ua: "П'ята палуба", en: "Diver's locker" },
      solution: { ua: 'print("П\'ята палуба")', en: 'print("Diver\'s locker")' },
      explanation: { ua: "Апостроф лишився на місці, змінилися тільки межі тексту.", en: "The apostrophe stayed where it was. Only the edges of the text changed." },
    },
    hints: [
      { ua: "Сам апостроф чіпати не треба.", en: "Do not touch the apostrophe itself." },
      { ua: "Замініть першу й останню лапку.", en: "Change the first quote and the last one." },
      { ua: "Команда має починатися так: `print(\"`", en: "The command should start like this: `print(\"`" },
    ],
    similar: {
      kind: "code",
      prompt: {
        ua: "Ще одне зламане табло. Зробіть `М'яке світло`.",
        en: "One more broken sign. Make it show `Cook's table`.",
      },
      starter: { ua: "print('М'яке світло')", en: "print('Cook's table')" },
      expected: { ua: "М'яке світло", en: "Cook's table" },
      solution: { ua: 'print("М\'яке світло")', en: 'print("Cook\'s table")' },
      explanation: { ua: "Те саме правило: апостроф усередині, подвійні лапки зовні.", en: "The same rule: apostrophe inside, double quotes outside." },
    },
  },
  {
    id: "inner",
    title: { ua: "Назва в лапках", en: "A name in quotes" },
    task: {
      kind: "code",
      prompt: {
        ua: "На причальному табло має бути `Батискаф \"Світляк\"`, разом із лапками. Виправте команду.",
        en: "The dock sign should show `Bathyscaphe \"Svitliak\"`, quotes included. Fix the command.",
      },
      starter: { ua: 'print("Батискаф "Світляк"")', en: 'print("Bathyscaphe "Svitliak"")' },
      expected: { ua: 'Батискаф "Світляк"', en: 'Bathyscaphe "Svitliak"' },
      solution: { ua: "print('Батискаф \"Світляк\"')", en: "print('Bathyscaphe \"Svitliak\"')" },
      explanation: { ua: "Зовні одинарні лапки, тому подвійні стали частиною напису.", en: "The outer quotes are single, so the double ones became part of the sign." },
    },
    hints: [
      { ua: "Лапки навколо назви мають залишитися.", en: "The quotes around the name should stay." },
      { ua: "Зовні поставте ті лапки, яких немає всередині.", en: "On the outside use the quotes that are not inside." },
      { ua: "Почніть так: `print('` і закінчіть так: `')`", en: "Start with `print('` and end with `')`" },
    ],
    similar: {
      kind: "code",
      prompt: {
        ua: "А тепер табло судна: `Судно \"Чайка\"`, теж із лапками.",
        en: "Now the sign of the ship: `Ship \"Chaika\"`, quotes included.",
      },
      starter: { ua: 'print("Судно "Чайка"")', en: 'print("Ship "Chaika"")' },
      expected: { ua: 'Судно "Чайка"', en: 'Ship "Chaika"' },
      solution: { ua: "print('Судно \"Чайка\"')", en: "print('Ship \"Chaika\"')" },
      explanation: { ua: "Лапки всередині й лапки зовні різні, тому Python не плутається.", en: "The inner and outer quotes are different, so Python does not get confused." },
    },
  },
  {
    id: "newline",
    title: { ua: "Що покаже табло?", en: "What will the sign show?" },
    task: {
      kind: "choice",
      prompt: { ua: "Вгадайте, що буде на табло. Тоді команда запуститься, і ви побачите.", en: "Guess what will appear on the sign. Then the command will run and you will see." },
      code: { ua: 'print("Склад\\nНе шуміти")', en: 'print("Store\\nNo noise")' },
      options: [
        {
          text: { ua: "Склад\\nНе шуміти", en: "Store\\nNo noise" },
          reply: { ua: "Знак `\\n` на екран не потрапляє. Він переводить текст на новий рядок.", en: "The `\\n` sign does not reach the screen. It moves the text to a new line." },
        },
        {
          text: { ua: "Склад Не шуміти", en: "Store No noise" },
          reply: { ua: "Це не пробіл, а перехід на новий рядок.", en: "It is not a space, it is a line break." },
        },
        {
          text: { ua: "Склад\nНе шуміти", en: "Store\nNo noise" },
          correct: true,
          reply: { ua: "Так.", en: "Yes." },
        },
      ],
      explanation: { ua: "Один `\\n` ділить текст на два рядки.", en: "One `\\n` splits the text into two lines." },
    },
    hints: [
      { ua: "Згадайте третю частину уроку. Що зробив `\\n`?", en: "Remember the third part of the lesson. What did `\\n` do?" },
      { ua: "Порахуйте: один `\\n` дає два рядки.", en: "Count: one `\\n` gives two lines." },
    ],
    similar: {
      kind: "fill",
      prompt: {
        ua: "Табло має показати два рядки: `Увага` і `Слизько`. Впишіть знак нового рядка.",
        en: "The sign should show two lines: `Careful` and `Slippery`. Type the sign that starts a new line.",
      },
      before: { ua: 'print("Увага', en: 'print("Careful' },
      after: { ua: 'Слизько")', en: 'Slippery")' },
      answer: "\\n",
      wrong: {
        ua: "Потрібні два знаки: скісна риска `\\` і мала літера `n`.",
        en: "You need two characters: the backslash `\\` and a small letter `n`.",
      },
      explanation: { ua: "`\\n` стоїть просто між словами, без пробілів.", en: "`\\n` goes right between the words, without spaces." },
    },
  },
  {
    id: "board",
    title: { ua: "Головне табло", en: "The main sign" },
    task: {
      kind: "code",
      prompt: {
        ua: "Команда майже готова. Потрібні три рядки: `Насосна`, `Склад`, `Кімната зв'язку`. Виправте зовнішні лапки й замініть пробіл після слова «Склад» на `\\n`.",
        en: "The command is almost ready. Three lines are needed: `Pump room`, `Store`, `Operator's room`. Fix the outer quotes and change the space after “Store” to `\\n`.",
      },
      starter: { ua: "print('Насосна\\nСклад Кімната зв'язку')", en: "print('Pump room\\nStore Operator's room')" },
      expected: { ua: "Насосна\nСклад\nКімната зв'язку", en: "Pump room\nStore\nOperator's room" },
      solution: {
        ua: 'print("Насосна\\nСклад\\nКімната зв\'язку")',
        en: 'print("Pump room\\nStore\\nOperator\'s room")',
      },
      needs: "newline",
      explanation: { ua: "Одна команда, три рядки, апостроф на місці. Можна вмикати табло.", en: "One command, three lines and the apostrophe in place. The signs are ready to go on." },
    },
    hints: [
      { ua: "В одній назві є апостроф. Які лапки потрібні зовні?", en: "One of the names has an apostrophe. Which quotes go on the outside?" },
      { ua: "Між назвами поставте `\\n` без пробілів.", en: "Put `\\n` between the names, without spaces." },
      { ua: "Початок такий: `print(\"Насосна\\nСклад…`", en: "It starts like this: `print(\"Pump room\\nStore…`" },
    ],
    similar: {
      kind: "code",
      prompt: {
        ua: "Мале табло: `Вихід` і `П'ять кроків` мають бути двома рядками. Виправте лапки й додайте `\\n`.",
        en: "A small sign: `Exit` and `Captain's cabin` should be on two lines. Fix the quotes and add `\\n`.",
      },
      starter: { ua: "print('Вихід П'ять кроків')", en: "print('Exit Captain's cabin')" },
      expected: { ua: "Вихід\nП'ять кроків", en: "Exit\nCaptain's cabin" },
      solution: { ua: 'print("Вихід\\nП\'ять кроків")', en: 'print("Exit\\nCaptain\'s cabin")' },
      needs: "newline",
      explanation: { ua: "Працює. Тепер можна вмикати й головне табло.", en: "It works. Now the main sign can go on too." },
    },
  },
];
