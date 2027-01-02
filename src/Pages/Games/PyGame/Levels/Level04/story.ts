import type { DialogueLine, Explore } from "../../types";

export const talks = {
  room: [
    {
      speaker: "mia",
      text: {
        ua: "Захаре, я в насосній! Тут два великі насоси й пульт на три шкали.",
        en: "Zakhar, I am in the pump room! There are two big pumps and a console with three gauges.",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "Насоси розганяють тепло по станції. Перш ніж їх вмикати, дізнайся **тиск**.",
        en: "The pumps move heat around the station. Before you start them, find out the **pressure**.",
      },
    },
    {
      speaker: "mia",
      text: {
        ua: "Не можу! Число блимне й зникає. Пульт нічого не !!запам'ятовує!!.",
        en: "I cannot! The number flashes and is gone. The console does not !!remember!! a thing.",
      },
    },
  ],
  jar: [
    {
      speaker: "mia",
      text: {
        ua: "У майстерні я сиплю гайки в банку й клею наліпку. Тоді нічого не губиться. 🍯",
        en: "In the workshop I drop the nuts into a jar and put a label on it. Then nothing gets lost. 🍯",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "У Python є такі самі банки. Датчик показав тиск: 12. Поклади це число в банку, і пульт його не забуде.",
        en: "Python has jars just like that. The sensor shows the pressure: 12. Put that number in a jar, and the console will not forget it.",
      },
    },
  ],
  saved: [
    {
      speaker: "mia",
      text: {
        ua: "Лежить! Стрілка стала на 12 і не падає.",
        en: "It is in there! The needle went to 12 and stays put.",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "Бачиш, нічого складного. Програмісти звуть таку банку **змінна**.",
        en: "See, nothing hard. Programmers call a jar like that a **variable**.",
      },
    },
  ],
  word: [
    {
      speaker: "console",
      text: {
        ua: "Тиск збережено: 12. Температура: temperature.",
        en: "Pressure saved: 12. Temperature: temperature.",
      },
    },
    {
      speaker: "mia",
      text: {
        ua: "Тиск пульт пам'ятає. А замість температури чомусь слово.",
        en: "The console remembers the pressure. But for the temperature it shows a word.",
      },
    },
  ],
  changed: [
    {
      speaker: "mia",
      text: {
        ua: "Тепер 7 градусів, як і має бути. Стривай, датчик тиску вже показує 15!",
        en: "Now it says 7 degrees, as it should. Wait, the pressure sensor shows 15 already!",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "То поклади в банку нове число. Глянь, що станеться зі старим.",
        en: "Then put the new number in the jar. See what happens to the old one.",
      },
    },
  ],
  stopped: [
    {
      speaker: "mia",
      text: {
        ua: "Я написала програму для пульта, а вона зупиняється. Що не так?",
        en: "I wrote a program for the console, but it stops. What is wrong?",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "Згадай шлюз: Python іде згори вниз. Чи все вже лежить у банках, коли ти його просиш?",
        en: "Remember the airlock: Python goes from top to bottom. Is everything in its jar by the time you ask for it?",
      },
    },
  ],
  full: [
    {
      speaker: "console",
      text: {
        ua: "Резервну пам'ять готово. Потрібні три значення: тиск, температура, відсік.",
        en: "Backup memory is ready. Three values needed: pressure, temperature, room.",
      },
    },
  ],
  outcome: [
    {
      speaker: "console",
      text: {
        ua: "Збережено. Тиск: 15. Температура: 7. Відсік: Насосна.",
        en: "Saved. Pressure: 15. Temperature: 7. Room: Pumps.",
      },
    },
    {
      speaker: "mia",
      text: {
        ua: "Усі три шкали світяться й не гаснуть!",
        en: "All three gauges are lit, and they stay lit!",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "Гарна робота. Та насосам замало резервного живлення. Пошукай акумулятори.",
        en: "Good work. But backup power is not enough for the pumps. Look for batteries.",
      },
    },
    {
      speaker: "mia",
      text: {
        ua: "Є три, і всі заряджені по-різному. Чи вистачить їх на насос і світло?",
        en: "There are three, each with a different charge. Will they be enough for a pump and the lights?",
      },
    },
  ],
} satisfies Record<string, DialogueLine[]>;

export const explore: Explore = {
  spots: [
    {
      x: 46.3,
      y: 38.7,
      icon: "⏱️",
      name: { ua: "Шкали", en: "Gauges" },
      text: { ua: "Три шкали: тиск, температура й назва відсіку. Число блимає на мить, і шкала знову **порожня**.", en: "Three gauges: pressure, temperature and the name of the room. A number flashes for a moment, and the gauge is **empty** again." },
    },
    {
      x: 59.5,
      y: 38.7,
      icon: "📟",
      name: { ua: "Екран пульта", en: "Console screen" },
      text: { ua: "Напис: «Датчики працюють. !!Пам'ять порожня!!». Отже, зламано не датчики, а програму.", en: "It says: “Sensors working. !!Memory empty!!.” So it is the program that is broken, not the sensors." },
    },
    {
      x: 29,
      y: 44,
      icon: "⚙️",
      name: { ua: "Насос", en: "Pump" },
      text: { ua: "Цілий, але стоїть. Вмикати його, не знаючи тиску, небезпечно: може луснути труба.", en: "It is in one piece, but not running. Starting it without knowing the pressure is risky: a pipe could burst." },
    },
  ],
};
