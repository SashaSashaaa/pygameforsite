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
    id: "name",
    title: { ua: "Згадайте команду", en: "Recall the command" },
    task: {
      kind: "fill",
      prompt: { ua: "Мія хоче спитати, чи є хтось на станції. Впишіть пропущену команду.", en: "Mia wants to ask if anyone is on the station. Type the missing command." },
      before: "",
      after: { ua: '("Є тут хтось?")', en: '("Is anyone here?")' },
      answer: "print",
      explanation: { ua: "`print` пишеться малими літерами. Для Python `Print` — уже інше слово.", en: "`print` is written in small letters. To Python, `Print` is a different word." },
    },
    hints: [
      { ua: "Захар назвав цю команду наприкінці розмови.", en: "Zakhar named this command at the end of the talk." },
      { ua: "П’ять літер, перша `p`, остання `t`.", en: "Five letters, the first is `p`, the last is `t`." },
    ],
    similar: {
      kind: "fill",
      prompt: { ua: "Тепер допоможіть Мії підписати повідомлення.", en: "Now help Mia sign her message." },
      before: "",
      after: { ua: '("Мія, механік")', en: '("Mia, mechanic")' },
      answer: "print",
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
      prompt: { ua: "Захар просить перевірити зв’язок. Напишіть команду повністю самі й виведіть будь-який текст.", en: "Zakhar asks for a radio check. Write the whole command yourself and show any text you like." },
      starter: { ua: "", en: "" },
      solution: { ua: 'print("Чайко, чую вас добре")', en: 'print("Chaika, I hear you well")' },
      explanation: { ua: "Текст може бути будь-яким, а команда навколо нього завжди однакова.", en: "The text can be anything, but the command around it is always the same." },
    },
    hints: [
      { ua: "Почніть із назви команди.", en: "Start with the command’s name." },
      { ua: "Після `print` ідуть дужки, у дужках лапки, у лапках текст.", en: "After `print` come brackets, inside them quotes, inside those the text." },
      { ua: "Форма така: `print(\"ваш текст\")`.", en: "The shape is `print(\"your text\")`." },
    ],
    similar: {
      kind: "code",
      prompt: { ua: "Розкажіть «Чайці», що бачите за склом. Виведіть будь-який інший текст.", en: "Tell Chaika what you see through the glass. Show any other text." },
      starter: { ua: "", en: "" },
      solution: { ua: 'print("Бачу корали")', en: 'print("I see corals")' },
      explanation: { ua: "Тепер ви можете вивести будь-що.", en: "Now you can show anything." },
    },
  },
  {
    id: "hello",
    title: { ua: "Перше слово станції", en: "The station’s first word" },
    task: {
      kind: "code",
      prompt: { ua: "Час надсилати. Виведіть точно `Hello, world`: велика H, кома, один пробіл.", en: "Time to send it. Show exactly `Hello, world`: a capital H, a comma, one space." },
      starter: { ua: "", en: "" },
      expected: { ua: "Hello, world", en: "Hello, world" },
      solution: { ua: 'print("Hello, world")', en: 'print("Hello, world")' },
      explanation: { ua: "«Hello, world» означає «Привіт, світе». Сигнал готовий, можна надсилати.", en: "The signal is ready. You can send it." },
    },
    hints: [
      { ua: "Це та сама команда, що й у попередній вправі, лише текст заданий.", en: "It is the same command as in the last exercise, only the text is given." },
      { ua: "Машина порівнює кожен знак: велику літеру, кому й пробіл.", en: "The machine compares every character: the capital letter, the comma and the space." },
      { ua: "`print(\"Hello, …\")` — допишіть друге слово.", en: "`print(\"Hello, …\")`: add the second word." },
    ],
    similar: {
      kind: "code",
      prompt: { ua: "Надішліть інше вітання, точно `Hello, station`.", en: "Send a different greeting, exactly `Hello, station`." },
      starter: { ua: "", en: "" },
      expected: { ua: "Hello, station", en: "Hello, station" },
      solution: { ua: 'print("Hello, station")', en: 'print("Hello, station")' },
      explanation: { ua: "Працює. Тепер «Світляк» може надіслати «Hello, world».", en: "It works. Now Svitliak can send “Hello, world”." },
    },
  },
];
