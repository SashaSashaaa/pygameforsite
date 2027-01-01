import type { DialogueLine, LevelContent } from "../../types";

export const dialogue: DialogueLine[] = [
  {
    speaker: "zakhar",
    text: {
      ua: "«Світляк», це «Чайка». Бачу вас біля причалу. Міє, як там?",
      en: "Svitliak, this is Chaika. I see you at the dock. Mia, how does it look?",
    },
  },
  {
    speaker: "mia",
    text: {
      ua: "Темно. Шлюз зачинений, вентиль не крутиться. Повітря в мене на двадцять хвилин.",
      en: "Dark. The airlock is shut and the wheel will not turn. I have air for twenty minutes.",
    },
  },
  {
    speaker: "zakhar",
    text: {
      ua: "Вентиль не чіпай, зламаєш. Шлюзом керує **термінал** праворуч.",
      en: "Leave the wheel alone, you will break it. The **terminal** on the right runs the airlock.",
    },
  },
  {
    speaker: "mia",
    text: {
      ua: "На ньому напис: «Очікую повідомлення. 18 днів». І риска блимає.",
      en: "It says: “Waiting for a message. 18 days.” And a little line is blinking.",
    },
  },
  {
    speaker: "zakhar",
    text: {
      ua: "Він не знає, що зовні хтось є. Поки не отримає повідомлення, живлення шлюзу не ввімкне.",
      en: "It does not know anyone is out there. It will not power the airlock until it gets a message.",
    },
  },
  {
    speaker: "mia",
    text: {
      ua: "Я гайки кручу, а не з терміналами балакаю. Що йому сказати?",
      en: "I turn bolts, I do not chat with terminals. What do I tell it?",
    },
  },
  {
    speaker: "zakhar",
    text: {
      ua: "Одну команду мовою Python: **print**. Спершу потренуйся на пульті «Світляка», а тоді надішлеш.",
      en: "One command in Python: **print**. Practise on Svitliak’s console first, then send it.",
    },
  },
];

export const cards: LevelContent["cards"] = {
  happened: {
    ua: "Термінал шлюзу 18 днів чекає на повідомлення. Без нього він не вмикає живлення.",
    en: "The airlock terminal has waited 18 days for a message. Without one it keeps the power off.",
  },
  todo: {
    ua: "Навчитися виводити текст, а потім надіслати на станцію `Hello, world`.",
    en: "Learn to show text, then send `Hello, world` to the station.",
  },
  why: {
    ua: "Термінал не чує голосу. Він розуміє тільки Python, а `print` — це команда, яка показує текст.",
    en: "The terminal cannot hear a voice. It only understands Python, and `print` is the command that shows text.",
  },
};

export const result: LevelContent["result"] = {
  action: { ua: "Надіслати на станцію", en: "Send to the station" },
  message: { ua: "Hello, world", en: "Hello, world" },
  dialogue: [
    {
      speaker: "terminal",
      text: { ua: "Повідомлення отримано. Біля шлюзу є людина.", en: "Message received. There is a person at the airlock." },
    },
    {
      speaker: "mia",
      text: { ua: "Захаре, лампа! Вона загорілася. Він мене почув!", en: "Zakhar, the lamp! It came on. It heard me!" },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "Із «Hello, world» починають майже всі програмісти. Тепер і ти. Але двері ще зачинені.",
        en: "Almost every programmer starts with “Hello, world”. Now you have too. But the door is still shut.",
      },
    },
    {
      speaker: "terminal",
      text: { ua: "Щоб відчинити шлюз, надішліть команди по порядку.", en: "To open the airlock, send the commands in order." },
    },
  ],
};
