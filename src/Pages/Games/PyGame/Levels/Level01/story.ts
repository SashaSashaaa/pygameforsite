import type { DialogueLine, Explore } from "../../types";

export const talks = {
  arrival: [
    {
      speaker: "zakhar",
      text: {
        ua: "Міє, це Захар. Я нагорі, на судні «[[Чайка]]». Чуєш мене?",
        en: "Mia, this is Zakhar. I am up top, on the ship [[Chaika]]. Can you hear me?",
      },
    },
    {
      speaker: "mia",
      text: {
        ua: "Чую, капітане! Я внизу, у батискафі «[[Світляк]]», просто біля дверей станції. Тут темно.",
        en: "I hear you, captain! I am down here in the bathyscaphe [[Svitliak]], right by the station door. It is dark.",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "18 днів тому там спрацювала **система безпеки**. Відтоді станція на резервному живленні: повітря й термінали працюють, решта спить.",
        en: "The **safety system** went off 18 days ago. Since then the station runs on backup power: air and terminals work, the rest is asleep.",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "І ось що дивно. Вона мала зачинити !!один!! пошкоджений відсік, а зачинила !!всі шість!!. Якщо в новинах кажуть правду, її програму змінив !!вірус!!.",
        en: "And here is the odd part. It should have closed !!one!! damaged section, but it closed !!all six!!. If the news is right, a !!virus!! has changed its program.",
      },
    },
    {
      speaker: "mia",
      text: {
        ua: "Там моя сестра Марина, і вона !!мовчить усі 18 днів!!. Чекати рятувальників я не буду. Гляну на двері.",
        en: "My sister Maryna is in there, and she has been !!silent for all 18 days!!. I am not waiting for the rescuers. Let me look at the door.",
      },
    },
  ],
  command: [
    {
      speaker: "mia",
      text: {
        ua: "Термінал чекає на повідомлення. А я гайки кручу, а не з машинами балакаю. 🔧 Що йому сказати?",
        en: "The terminal is waiting for a message. But I turn bolts, I do not chat with machines. 🔧 What do I tell it?",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "Одну команду мовою Python: **print**. Спершу спробуй її на пульті «[[Світляка]]».",
        en: "One command in Python: **print**. Try it on the [[Svitliak]] console first.",
      },
    },
  ],
  valve: [
    {
      speaker: "mia",
      text: {
        ua: "Ясно, як із вентилем: кожна деталь на своєму місці.",
        en: "Got it. It is like a valve: every part has its place.",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "Тоді збери команду сама. Спитай, чи є хтось на станції.",
        en: "Then put a command together yourself. Ask if anyone is on the station.",
      },
    },
  ],
  error: [
    {
      speaker: "mia",
      text: {
        ua: "Ніхто не відповідає. Прошу про допомогу ще раз… Ой, термінал показує !!помилку!!!",
        en: "No answer. I am asking for help again… Oh no, the terminal shows an !!error!!!",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "Не лякайся. Помилка каже, що саме полагодити. Глянь, як її читати.",
        en: "Do not panic. An error tells you what to repair. Let me show you how to read it.",
      },
    },
  ],
  check: [
    {
      speaker: "terminal",
      text: {
        ua: "Команду прочитано. Перевірка зв'язку: надішліть будь-який текст.",
        en: "Command understood. Radio check: send any text.",
      },
    },
  ],
  greeting: [
    {
      speaker: "terminal",
      text: {
        ua: "Зв'язок є. Чекаю на перше повідомлення для станції.",
        en: "Radio works. Waiting for the first message to the station.",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "Перше повідомлення у програмістів завжди однакове: **Hello, world**. Це «Привіт, світе».",
        en: "A programmer’s first message is always the same: **Hello, world**.",
      },
    },
  ],
  outcome: [
    {
      speaker: "terminal",
      text: {
        ua: "Повідомлення отримано. Біля шлюзу є людина.",
        en: "Message received. There is a person at the airlock.",
      },
    },
    {
      speaker: "mia",
      text: {
        ua: "Захаре, лампа! Вона загорілася. Він мене почув!",
        en: "Zakhar, the lamp! It came on. It heard me!",
      },
    },
    {
      speaker: "terminal",
      text: {
        ua: "Систему безпеки ввімкнено. Щоб відчинити шлюз, надішліть команди по порядку.",
        en: "The safety system is on. To open the airlock, send the commands in order.",
      },
    },
  ],
} satisfies Record<string, DialogueLine[]>;

export const explore: Explore = {
  spots: [
    {
      x: 53.5,
      y: 42,
      icon: "🔒",
      name: { ua: "Двері", en: "Door" },
      text: { ua: "Двері станції «[[Актинія]]». Вентиль не крутиться: резервного живлення на замок не вистачає.", en: "The door of [[Aktyniia]]. The wheel will not turn: backup power does not reach the lock." },
    },
    {
      x: 77,
      y: 41,
      icon: "📟",
      name: { ua: "Термінал", en: "Terminal" },
      text: { ua: "На екрані напис: «Очікую повідомлення. 18 днів». І блимає риска.", en: "The screen says: “Waiting for a message. 18 days.” And a little line is blinking." },
    },
    {
      x: 71.5,
      y: 23,
      icon: "💡",
      name: { ua: "Лампа", en: "Lamp" },
      text: { ua: "Не горить. Станція ніби спить і !!не знає, що ви тут!!.", en: "It is off. The station seems asleep and !!does not know you are here!!." },
    },
  ],
};
