import type { Exercise } from "../../types";

export const exercises: Exercise[] = [
  {
    id: "save",
    title: { ua: "Збережіть тиск", en: "Save the pressure" },
    task: {
      kind: "mount",
      prompt: { ua: "Зберіть команду за зразком, але для тиску: число 12 має лягти в банку з наліпкою `pressure` (це «тиск»). Дві деталі зайві.", en: "Build a command like the example, but for the pressure: put the number 12 into the jar labelled `pressure`. Two pieces are extra." },
      pattern: { ua: "depth = 40", en: "depth = 40" },
      sockets: [{ ua: "наліпка", en: "label" }, { ua: "поклади", en: "put in" }, { ua: "число", en: "number" }],
      pieces: [{ ua: "pressure", en: "pressure" }, { ua: " = ", en: " = " }, { ua: "12", en: "12" }],
      extra: [{ ua: "print", en: "print" }, { ua: '"pressure"', en: '"pressure"' }],
      start: [2, 4, 1, 3, 0],
      explanation: { ua: "Тепер число 12 не зникне: воно лежить у банці `pressure`.", en: "Now the number 12 will not vanish: it is kept in the jar `pressure`." },
    },
    hints: [
      { ua: "Почніть із назви. Лапки їй не потрібні.", en: "Start with the name. It does not need quotes." },
      { ua: "Порядок такий: назва, знак `=`, значення.", en: "The order is: name, the `=` sign, value." },
    ],
    similar: {
      kind: "mount",
      prompt: { ua: "Тепер збережіть глибину: покладіть 40 у банку `depth`.", en: "Now save the depth: put 40 into the jar `depth`." },
      pattern: { ua: "pressure = 12", en: "pressure = 12" },
      sockets: [{ ua: "наліпка", en: "label" }, { ua: "поклади", en: "put in" }, { ua: "число", en: "number" }],
      pieces: [{ ua: "depth", en: "depth" }, { ua: " = ", en: " = " }, { ua: "40", en: "40" }],
      extra: [{ ua: '"depth"', en: '"depth"' }],
      start: [3, 2, 0, 1],
      explanation: { ua: "Форма та сама: назва, `=`, значення.", en: "The same shape: name, `=`, value." },
    },
  },
  {
    id: "jar",
    title: { ua: "З чого складається змінна", en: "The parts of a variable" },
    task: {
      kind: "match",
      prompt: { ua: "Перед вами рядок `pressure = 12`. Слово pressure означає «тиск». З'єднайте кожну частину з її роботою.", en: "Here is the line `pressure = 12`. Match each part with its job." },
      pairs: [
        { left: { ua: "pressure", en: "pressure" }, right: { ua: "назва на наліпці", en: "the name on the label" } },
        { left: { ua: "=", en: "=" }, right: { ua: "«поклади в банку»", en: "“put it in the jar”" } },
        { left: { ua: "12", en: "12" }, right: { ua: "те, що лежить усередині", en: "what is inside" } },
      ],
      start: [2, 0, 1],
      explanation: { ua: "Назва завжди ліворуч від `=`, а значення праворуч.", en: "The name is always on the left of `=`, and the value is on the right." },
    },
    hints: [
      { ua: "Уявіть банку. Що написано зовні, а що лежить усередині?", en: "Picture a jar. What is written outside, and what is inside?" },
      { ua: "Знак `=` тут означає дію, а не «дорівнює».", en: "The `=` sign here is an action, not “equals”." },
    ],
    similar: {
      kind: "match",
      prompt: { ua: "А тепер рядки `depth = 40` і `print(depth)`.", en: "Now the lines `depth = 40` and `print(depth)`." },
      pairs: [
        { left: { ua: "depth", en: "depth" }, right: { ua: "назва змінної", en: "the variable's name" } },
        { left: { ua: "40", en: "40" }, right: { ua: "збережене значення", en: "the saved value" } },
        { left: { ua: "print(depth)", en: "print(depth)" }, right: { ua: "показує, що всередині", en: "shows what is inside" } },
      ],
      start: [1, 2, 0],
      explanation: { ua: "Один рядок зберігає, другий показує.", en: "One line saves, the other shows." },
    },
  },
  {
    id: "quotes",
    title: { ua: "Слово замість числа", en: "A word instead of a number" },
    task: {
      kind: "code",
      prompt: { ua: "Пульт показує слово `temperature`, а має показати температуру, число 7. Виправте останній рядок.", en: "The console shows the word `temperature`, but it should show the temperature, the number 7. Fix the last line." },
      starter: { ua: 'temperature = 7\nprint("temperature")', en: 'temperature = 7\nprint("temperature")' },
      expected: { ua: "7", en: "7" },
      solution: { ua: "temperature = 7\nprint(temperature)", en: "temperature = 7\nprint(temperature)" },
      needs: "variable",
      explanation: { ua: "Без лапок Python бере назву змінної й показує значення з неї.", en: "Without quotes Python takes the variable's name and shows the value inside it." },
    },
    hints: [
      { ua: "Чим відрізняється назва змінної від тексту?", en: "How is a variable's name different from text?" },
      { ua: "Приберіть дві лапки в дужках.", en: "Remove the two quotes inside the brackets." },
    ],
    similar: {
      kind: "code",
      prompt: { ua: "Тут та сама помилка. Зробіть, щоб термінал показав 40.", en: "The same mistake here. Make the terminal show 40." },
      starter: { ua: 'depth = 40\nprint("depth")', en: 'depth = 40\nprint("depth")' },
      expected: { ua: "40", en: "40" },
      solution: { ua: "depth = 40\nprint(depth)", en: "depth = 40\nprint(depth)" },
      needs: "variable",
      explanation: { ua: "Лапки перетворюють назву на звичайний текст.", en: "Quotes turn a name into plain text." },
    },
  },
  {
    id: "replace",
    title: { ua: "Що тепер у банці?", en: "What is in the jar now?" },
    task: {
      kind: "choice",
      prompt: { ua: "Вгадайте, що покаже екран. Тоді програма запуститься, і ви побачите, що діється в банці.", en: "Guess what the screen will show. Then the program will run and you will see what happens in the jar." },
      code: { ua: "pressure = 12\npressure = 15\nprint(pressure)", en: "pressure = 12\npressure = 15\nprint(pressure)" },
      options: [
        { text: { ua: "12", en: "12" }, reply: { ua: "Число 12 було в банці, але другий рядок поклав туди 15.", en: "The number 12 was in the jar, but the second line put 15 there." } },
        { text: { ua: "12\n15", en: "12\n15" }, reply: { ua: "Команда `print` лише одна, і в банці лежить одне значення.", en: "There is only one `print`, and the jar holds one value." } },
        { text: { ua: "15", en: "15" }, correct: true, reply: { ua: "Так.", en: "Yes." } },
      ],
      explanation: { ua: "Нове значення замінило старе.", en: "The new value replaced the old one." },
    },
    hints: [
      { ua: "Скільки значень може лежати в одній змінній?", en: "How many values can one variable hold?" },
      { ua: "Дивіться, що поклали в `pressure` останнім перед `print`.", en: "See what was put into `pressure` last, just before `print`." },
    ],
    similar: {
      kind: "choice",
      prompt: { ua: "А тут команди стоять в іншому порядку. Що покаже термінал?", en: "Here the commands are in a different order. What will the terminal show?" },
      code: { ua: "depth = 40\nprint(depth)\ndepth = 55", en: "depth = 40\nprint(depth)\ndepth = 55" },
      options: [
        { text: { ua: "40", en: "40" }, correct: true, reply: { ua: "Так.", en: "Yes." } },
        { text: { ua: "55", en: "55" }, reply: { ua: "Число 55 поклали вже після команди `print`.", en: "The number 55 was put in after `print` had run." } },
      ],
      explanation: { ua: "`print` показує те, що лежить у змінній саме в цю мить.", en: "`print` shows what is in the variable at that moment." },
    },
  },
  {
    id: "early",
    title: { ua: "Чому програма зупинилася?", en: "Why did the program stop?" },
    task: {
      kind: "order",
      prompt: { ua: "Запустіть програму й подивіться, на якому рядку вона зупиниться. Тоді переставте рядки, щоб вона дійшла до кінця.", en: "Run the program and see which line stops it. Then move the lines so that it gets to the end." },
      start: [0, 1, 3, 2],
      items: [
        { code: { ua: "pressure = 15", en: "pressure = 15" }, early: { ua: "Цей рядок може стояти першим.", en: "This line can come first." }, after: [] },
        { code: { ua: "print(pressure)", en: "print(pressure)" }, early: { ua: "Програма просить `pressure`, а такої банки ще немає.", en: "The program asks for `pressure`, but there is no such jar yet." }, after: [0] },
        { code: { ua: "temperature = 7", en: "temperature = 7" }, early: { ua: "Цей рядок можна виконати й раніше.", en: "This line can run earlier." }, after: [] },
        { code: { ua: "print(temperature)", en: "print(temperature)" }, early: { ua: "Програма просить `temperature`, а такої банки ще немає. Python зупинився саме тут.", en: "The program asks for `temperature`, but there is no such jar yet. This is where Python stopped." }, after: [2] },
      ],
      explanation: { ua: "Спершу зберігаємо, потім показуємо. Python не заглядає вперед.", en: "First save, then show. Python does not look ahead." },
    },
    hints: [
      { ua: "Подивіться на полицю: якої банки бракує, коли програма зупиняється?", en: "Look at the shelf: which jar is missing when the program stops?" },
      { ua: "Рядок `temperature = 7` має стояти вище за `print(temperature)`.", en: "The line `temperature = 7` has to be above `print(temperature)`." },
    ],
    similar: {
      kind: "repair",
      prompt: { ua: "Тут інша помилка: у назві не та літера. Запустіть, знайдіть рядок і виправте.", en: "A different mistake here: a wrong letter in a name. Run it, find the line and fix it." },
      lines: [
        { code: { ua: "depth = 40", en: "depth = 40" }, reply: { ua: "Змінну створено правильно.", en: "The variable is created correctly." } },
        { code: { ua: "print(depht)", en: "print(depht)" }, reply: { ua: "Знайшли! На наліпці написано `depth`. Виправте назву.", en: "Found it! The label says `depth`. Fix the name." } },
        { code: { ua: 'print("Готово")', en: 'print("Done")' }, reply: { ua: "Це звичайний текст у лапках. Він працює.", en: "This is plain text in quotes. It works." } },
      ],
      wrong: 1,
      fixed: { ua: 'depth = 40\nprint(depth)\nprint("Готово")', en: 'depth = 40\nprint(depth)\nprint("Done")' },
      expected: { ua: "40\nГотово", en: "40\nDone" },
      explanation: { ua: "Для Python `depht` і `depth` — різні назви.", en: "To Python, `depht` and `depth` are different names." },
    },
  },
  {
    id: "memory",
    title: { ua: "Пам'ять пульта", en: "The console's memory" },
    task: {
      kind: "code",
      prompt: {
        ua: "Програма майже готова. Термінал має показати 15, 7 і `Насосна`. Змініть тиск із 12 на 15, візьміть назву відсіку в лапки, а в останні дужки впишіть змінну `room` (це «відсік»).",
        en: "The program is almost ready. The terminal should show 15, 7 and `Pumps`. Change the pressure from 12 to 15, put the name of the room in quotes, and type the variable `room` in the last brackets.",
      },
      starter: {
        ua: "pressure = 12\ntemperature = 7\nroom = Насосна\nprint(pressure)\nprint(temperature)\nprint()",
        en: "pressure = 12\ntemperature = 7\nroom = Pumps\nprint(pressure)\nprint(temperature)\nprint()",
      },
      expected: { ua: "15\n7\nНасосна", en: "15\n7\nPumps" },
      solution: {
        ua: 'pressure = 15\ntemperature = 7\nroom = "Насосна"\nprint(pressure)\nprint(temperature)\nprint(room)',
        en: 'pressure = 15\ntemperature = 7\nroom = "Pumps"\nprint(pressure)\nprint(temperature)\nprint(room)',
      },
      needs: "variable",
      explanation: { ua: "У змінній може лежати і число, і текст. Пульт тепер усе пам'ятає.", en: "A variable can hold a number or text. The console remembers everything now." },
    },
    hints: [
      { ua: "Ідіть згори вниз: спершу число в першому рядку.", en: "Go from the top: first the number on line one." },
      { ua: "Текст беруть у лапки: `room = \"Насосна\"`.", en: "Text goes in quotes: `room = \"Pumps\"`." },
      { ua: "Останній рядок: `print(room)`. Назва змінної без лапок.", en: "The last line is `print(room)`. The variable's name has no quotes." },
    ],
    similar: {
      kind: "code",
      prompt: {
        ua: "Менший пульт: термінал має показати 40 і `Шлюз`. Візьміть назву в лапки й впишіть `room` в останні дужки.",
        en: "A smaller console: the terminal should show 40 and `Airlock`. Put the name in quotes and type `room` in the last brackets.",
      },
      starter: { ua: "depth = 40\nroom = Шлюз\nprint(depth)\nprint()", en: "depth = 40\nroom = Airlock\nprint(depth)\nprint()" },
      expected: { ua: "40\nШлюз", en: "40\nAirlock" },
      solution: { ua: 'depth = 40\nroom = "Шлюз"\nprint(depth)\nprint(room)', en: 'depth = 40\nroom = "Airlock"\nprint(depth)\nprint(room)' },
      needs: "variable",
      explanation: { ua: "Працює. Великий пульт улаштований так само.", en: "It works. The big console is built the same way." },
    },
  },
];
