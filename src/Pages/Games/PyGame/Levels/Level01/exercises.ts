import type { Exercise } from "../../types";

export const exercises: Exercise[] = [
  {
    id: "read",
    title: { ua: "Що покаже термінал?", en: "What will the terminal show?" },
    task: {
      kind: "choice",
      prompt: { ua: "Прочитайте команду й виберіть, що з’явиться на екрані.", en: "Read the command and choose what appears on the screen." },
      code: { ua: 'print("Є зв\'язок")', en: 'print("Radio works")' },
      options: [
        {
          text: { ua: '"Є зв\'язок"', en: '"Radio works"' },
          reply: { ua: "Лапки лише показують Python, де починається й закінчується текст. На екрані їх немає.", en: "Quotes only tell Python where the text starts and ends. They are not shown." },
        },
        {
          text: { ua: "Є зв'язок", en: "Radio works" },
          correct: true,
          reply: { ua: "Так, на екрані лише сам текст.", en: "Yes, only the text itself is shown." },
        },
        {
          text: { ua: 'print("Є зв\'язок")', en: 'print("Radio works")' },
          reply: { ua: "Це сама команда. Термінал показує її результат, а не код.", en: "That is the command itself. The terminal shows its result, not the code." },
        },
      ],
      explanation: { ua: "`print` показує те, що стоїть між лапками, без самих лапок.", en: "`print` shows what is between the quotes, without the quotes." },
    },
    hints: [
      { ua: "Згадайте перший приклад уроку: що було в терміналі після запуску?", en: "Remember the first lesson example: what was in the terminal after you ran it?" },
      { ua: "Назва команди, дужки й лапки потрібні лише для Python.", en: "The command’s name, brackets and quotes are only for Python." },
    ],
    similar: {
      kind: "choice",
      prompt: { ua: "А що покаже ця команда?", en: "And what will this command show?" },
      code: { ua: 'print("Глибина 40")', en: 'print("Depth 40")' },
      options: [
        {
          text: { ua: "Глибина 40", en: "Depth 40" },
          correct: true,
          reply: { ua: "Так, текст без лапок.", en: "Yes, the text without quotes." },
        },
        {
          text: { ua: '("Глибина 40")', en: '("Depth 40")' },
          reply: { ua: "Дужки й лапки залишаються в коді, на екран вони не потрапляють.", en: "Brackets and quotes stay in the code, they do not reach the screen." },
        },
        {
          text: { ua: "print", en: "print" },
          reply: { ua: "Це назва команди. Вона показує текст із дужок, а не себе.", en: "That is the command’s name. It shows the text in the brackets, not itself." },
        },
      ],
      explanation: { ua: "На екран потрапляє лише текст між лапками.", en: "Only the text between the quotes reaches the screen." },
    },
  },
  {
    id: "parts",
    title: { ua: "Деталі команди", en: "Parts of a command" },
    task: {
      kind: "match",
      prompt: { ua: "З’єднайте кожну деталь команди з її роботою.", en: "Match each part of the command with its job." },
      pairs: [
        { left: { ua: "print", en: "print" }, right: { ua: "каже: «покажи»", en: "says “show it”" } },
        { left: { ua: "( )", en: "( )" }, right: { ua: "тримають те, що треба показати", en: "hold what needs to be shown" } },
        { left: { ua: "\" \"", en: "\" \"" }, right: { ua: "позначають межі тексту", en: "mark the edges of the text" } },
      ],
      start: [2, 0, 1],
      explanation: { ua: "Кожна деталь має свою роботу. Без однієї команда не спрацює.", en: "Every part has its own job. Without one of them the command will not work." },
    },
    hints: [
      { ua: "Згадайте другу частину уроку, де команду розібрали на деталі.", en: "Remember the second part of the lesson, where the command was taken apart." },
      { ua: "`print` — це єдине слово. Саме воно називає дію.", en: "`print` is the only word here. It names the action." },
    ],
    similar: {
      kind: "match",
      prompt: { ua: "Що побачить людина, а що потрібно лише Python?", en: "What does a person see, and what is only for Python?" },
      pairs: [
        { left: { ua: "Привіт", en: "Hello" }, right: { ua: "з’явиться на екрані", en: "appears on the screen" } },
        { left: { ua: "print", en: "print" }, right: { ua: "назва команди", en: "the command’s name" } },
        { left: { ua: "\"", en: "\"" }, right: { ua: "лапка: на екран не потрапляє", en: "a quote: it does not reach the screen" } },
      ],
      start: [1, 2, 0],
      explanation: { ua: "На екран потрапляє лише текст між лапками.", en: "Only the text between the quotes reaches the screen." },
    },
  },
  {
    id: "build",
    title: { ua: "Зберіть команду", en: "Build a command" },
    task: {
      kind: "build",
      prompt: { ua: "Мія хоче спитати, чи є хтось на станції. Зберіть команду, яка покаже `Є тут хтось?`. Дві деталі зайві.", en: "Mia wants to ask if anyone is on the station. Build a command that shows `Is anyone here?`. Two pieces are extra." },
      pieces: [{ ua: "print", en: "print" }, { ua: "(", en: "(" }, { ua: "\"", en: "\"" }, { ua: "Є тут хтось?", en: "Is anyone here?" }, { ua: "\"", en: "\"" }, { ua: ")", en: ")" }],
      extra: [{ ua: "Print", en: "Print" }, { ua: "#", en: "#" }],
      start: [3, 6, 1, 4, 0, 7, 5, 2],
      explanation: { ua: "`print` пишеться малими літерами. Для Python `Print` — уже інше слово.", en: "`print` is written in small letters. To Python, `Print` is a different word." },
    },
    hints: [
      { ua: "Почніть із назви команди. Усі її літери малі.", en: "Start with the command’s name. All its letters are small." },
      { ua: "Далі дужка, потім лапка, текст, лапка й дужка.", en: "Next comes a bracket, then a quote, the text, a quote and a bracket." },
    ],
    similar: {
      kind: "build",
      prompt: { ua: "Тепер зберіть команду, яка покаже `Це Мія`.", en: "Now build a command that shows `Mia here`." },
      pieces: [{ ua: "print", en: "print" }, { ua: "(", en: "(" }, { ua: "\"", en: "\"" }, { ua: "Це Мія", en: "Mia here" }, { ua: "\"", en: "\"" }, { ua: ")", en: ")" }],
      extra: [{ ua: "show", en: "show" }],
      start: [5, 2, 6, 3, 0, 4, 1],
      explanation: { ua: "Та сама команда показує будь-який текст.", en: "The same command shows any text." },
    },
  },
  {
    id: "fix",
    title: { ua: "Полагодьте команду", en: "Repair the command" },
    task: {
      kind: "code",
      prompt: { ua: "Мія поспішала, і команда зламалася. Полагодьте її, щоб термінал показав `Допоможіть`.", en: "Mia was in a hurry and the command broke. Repair it so the terminal shows `Help`." },
      starter: { ua: "print(Допоможіть)", en: "print(Help)" },
      expected: { ua: "Допоможіть", en: "Help" },
      solution: { ua: 'print("Допоможіть")', en: 'print("Help")' },
      explanation: { ua: "У лапках слово стає текстом, і Python більше не шукає річ із такою назвою.", en: "In quotes the word becomes text, and Python stops looking for something with that name." },
    },
    hints: [
      { ua: "Запустіть код і прочитайте пояснення помилки.", en: "Run the code and read the explanation of the error." },
      { ua: "Слово в дужках має бути текстом. Що позначає межі тексту?", en: "The word in the brackets must be text. What marks the edges of text?" },
      { ua: "Поставте `\"` перед словом і після нього.", en: "Put `\"` before the word and after it." },
    ],
    similar: {
      kind: "code",
      prompt: { ua: "Тут лапка лише одна. Полагодьте, щоб вийшло `Світло`.", en: "There is only one quote here. Repair it to show `Light`." },
      starter: { ua: 'print("Світло)', en: 'print("Light)' },
      expected: { ua: "Світло", en: "Light" },
      solution: { ua: 'print("Світло")', en: 'print("Light")' },
      explanation: { ua: "Лапки завжди ходять парою: одна відкриває текст, друга закриває.", en: "Quotes always come in pairs: one opens the text, the other closes it." },
    },
  },
  {
    id: "own",
    title: { ua: "Ваше повідомлення", en: "Your own message" },
    task: {
      kind: "code",
      prompt: { ua: "Захар просить перевірити зв’язок. Команда майже готова: впишіть між лапками будь-який текст.", en: "Zakhar asks for a radio check. The command is almost ready: type any text between the quotes." },
      starter: { ua: 'print("")', en: 'print("")' },
      solution: { ua: 'print("Чайко, чую вас добре")', en: 'print("Chaika, I hear you well")' },
      explanation: { ua: "Текст може бути будь-яким, а команда навколо нього завжди однакова.", en: "The text can be anything, but the command around it is always the same." },
    },
    hints: [
      { ua: "Поставте курсор між двома лапками.", en: "Put the cursor between the two quotes." },
      { ua: "Має вийти так: `print(\"ваш текст\")`.", en: "It should look like this: `print(\"your text\")`." },
    ],
    similar: {
      kind: "code",
      prompt: { ua: "Розкажіть «Чайці», що бачите за склом. Виведіть будь-який інший текст.", en: "Tell Chaika what you see through the glass. Show any other text." },
      starter: { ua: 'print("")', en: 'print("")' },
      solution: { ua: 'print("Бачу корали")', en: 'print("I see corals")' },
      explanation: { ua: "Тепер ви можете вивести будь-що.", en: "Now you can show anything." },
    },
  },
  {
    id: "hello",
    title: { ua: "Перше слово станції", en: "The station’s first word" },
    task: {
      kind: "code",
      prompt: { ua: "Час надсилати. Виправте команду, щоб вийшло точно `Hello, world`: з комою та лапками.", en: "Time to send it. Fix the command so it shows exactly `Hello, world`, with the comma and the quotes." },
      starter: { ua: "print(Hello world)", en: "print(Hello world)" },
      expected: { ua: "Hello, world", en: "Hello, world" },
      solution: { ua: 'print("Hello, world")', en: 'print("Hello, world")' },
      explanation: { ua: "«Hello, world» означає «Привіт, світе». Сигнал готовий, можна надсилати.", en: "The signal is ready. You can send it." },
    },
    hints: [
      { ua: "Бракує трьох знаків: двох лапок і коми.", en: "Three characters are missing: two quotes and a comma." },
      { ua: "Машина порівнює кожен знак: велику літеру, кому й пробіл.", en: "The machine compares every character: the capital letter, the comma and the space." },
      { ua: "Перша половина така: `print(\"Hello, …`", en: "The first half is `print(\"Hello, …`" },
    ],
    similar: {
      kind: "code",
      prompt: { ua: "Виправте інше вітання, щоб вийшло `Hello, station`.", en: "Fix a different greeting so it shows `Hello, station`." },
      starter: { ua: "print(Hello station)", en: "print(Hello station)" },
      expected: { ua: "Hello, station", en: "Hello, station" },
      solution: { ua: 'print("Hello, station")', en: 'print("Hello, station")' },
      explanation: { ua: "Працює. Тепер «Світляк» може надіслати «Hello, world».", en: "It works. Now Svitliak can send “Hello, world”." },
    },
  },
];
