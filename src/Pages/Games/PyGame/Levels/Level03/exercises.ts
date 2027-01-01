import type { Exercise } from "../../types";

export const exercises: Exercise[] = [
  {
    id: "choose",
    title: { ua: "Яка команда спрацює?", en: "Which command will work?" },
    task: {
      kind: "choice",
      prompt: {
        ua: "На табло має з'явитися `Кімната зв'язку`. Виберіть команду без помилки.",
        en: "The sign should show `Operator's room`. Choose the command without a mistake.",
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
      { ua: "Які лапки збігаються з апострофом?", en: "Which quotes look the same as an apostrophe?" },
      { ua: "На початку й у кінці мають бути однакові лапки.", en: "The quotes at the start and the end must match." },
    ],
    similar: {
      kind: "choice",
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
      prompt: { ua: "Прочитайте команду й виберіть, що буде на табло.", en: "Read the command and choose what appears on the sign." },
      code: { ua: 'print("Склад\\nНе курити")', en: 'print("Store\\nNo smoking")' },
      options: [
        {
          text: { ua: "Склад\\nНе курити", en: "Store\\nNo smoking" },
          reply: { ua: "Знак `\\n` на екран не потрапляє. Він переводить текст на новий рядок.", en: "The `\\n` sign does not reach the screen. It moves the text to a new line." },
        },
        {
          text: { ua: "Склад Не курити", en: "Store No smoking" },
          reply: { ua: "Це не пробіл, а перехід на новий рядок.", en: "It is not a space, it is a line break." },
        },
        {
          text: { ua: "Склад\nНе курити", en: "Store\nNo smoking" },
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
      kind: "choice",
      prompt: { ua: "Скільки рядків буде на цьому табло?", en: "How many lines will this sign have?" },
      code: { ua: 'print("Увага\\nСлизько\\nТримайтеся")', en: 'print("Careful\\nSlippery\\nHold on")' },
      options: [
        {
          text: { ua: "Один", en: "One" },
          reply: { ua: "Команда одна, але в тексті є `\\n`.", en: "There is one command, but the text has `\\n` in it." },
        },
        {
          text: { ua: "Два", en: "Two" },
          reply: { ua: "Знаків `\\n` два, а рядків на один більше.", en: "There are two `\\n` signs and one more line than that." },
        },
        { text: { ua: "Три", en: "Three" }, correct: true, reply: { ua: "Так.", en: "Yes." } },
      ],
      explanation: { ua: "Два переходи ділять текст на три рядки.", en: "Two breaks split the text into three lines." },
    },
  },
  {
    id: "board",
    title: { ua: "Головне табло", en: "The main sign" },
    task: {
      kind: "code",
      prompt: {
        ua: "Виведіть три назви, кожну з нового рядка, однією командою `print`: `Насосна`, `Склад`, `Кімната зв'язку`.",
        en: "Show three names, each on its own line, with one `print` command: `Pump room`, `Store`, `Operator's room`.",
      },
      starter: { ua: "", en: "" },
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
        ua: "Мале табло: виведіть `Вихід` і `П'ять кроків` двома рядками, однією командою `print`.",
        en: "A small sign: show `Exit` and `Captain's cabin` on two lines with one `print` command.",
      },
      starter: { ua: "", en: "" },
      expected: { ua: "Вихід\nП'ять кроків", en: "Exit\nCaptain's cabin" },
      solution: { ua: 'print("Вихід\\nП\'ять кроків")', en: 'print("Exit\\nCaptain\'s cabin")' },
      needs: "newline",
      explanation: { ua: "Працює. Тепер можна вмикати й головне табло.", en: "It works. Now the main sign can go on too." },
    },
  },
];
