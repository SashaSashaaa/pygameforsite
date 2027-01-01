import type { DialogueLine, Explore } from "../../types";

export const talks = {
  arrival: [
    {
      speaker: "zakhar",
      text: {
        ua: "Міє, це Захар із судна «[[Чайка]]». Ти вже на дні?",
        en: "Mia, this is Zakhar on the ship [[Chaika]]. Are you at the bottom yet?",
      },
    },
    {
      speaker: "mia",
      sound: "call",
      text: {
        ua: "Так, капітане! Мій батискаф «[[Світляк]]» стоїть біля самої станції. Темно… Ой! Знизу щось !!загуло!!.",
        en: "Yes, captain! My bathyscaphe [[Svitliak]] is right next to the station. It is dark… Oh! Something !!hummed!! down below.",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "Труби, мабуть.",
        en: "Pipes, I guess.",
      },
    },
    {
      speaker: "mia",
      text: {
        ua: "Труби так не гудуть. Але спершу сестра. Марина там, усередині, і !!мовчить уже 18 днів!!.",
        en: "Pipes do not hum like that. But my sister comes first. Maryna is in there, and she has been !!silent for 18 days!!.",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "Тоді вмикай **ліхтар**. Шукай, як сказати станції, що ти тут.",
        en: "Then turn on your **torch**. Look for a way to tell the station you are here.",
      },
    },
  ],
  command: [
    {
      speaker: "mia",
      text: {
        ua: "Термінал живий! Пише, що 18 днів тому спрацювала **система безпеки** й зачинила !!всі шість!! частин станції.",
        en: "The terminal is alive! It says the **safety system** went off 18 days ago and closed !!all six!! parts of the station.",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "Дивно. Вона мала зачинити лише одну, пошкоджену. Мабуть, у новинах кажуть правду: її програму змінив !!вірус!!.",
        en: "Odd. It should have closed only the damaged one. Maybe the news is right, and a !!virus!! has changed its program.",
      },
    },
    {
      speaker: "mia",
      text: {
        ua: "То як мені з нею говорити? Я гайки кручу, а не з машинами балакаю. 🔧",
        en: "So how do I talk to it? I turn bolts, I do not chat with machines. 🔧",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "Машини розуміють мову **Python**. Склади команду на пульті «[[Світляка]]», як гайки: деталь до деталі. Зразок я дам.",
        en: "Machines understand **Python**. Put a command together on the [[Svitliak]] console like bolts, part by part. I will give you an example.",
      },
    },
  ],
  valve: [
    {
      speaker: "mia",
      text: {
        ua: "Полетіло! І мої слова з'явилися в них на екрані!",
        en: "Off it went! And my words showed up on their screen!",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "Ти щойно написала першу програму. Команда **print** каже машині: «Покажи». Глянь, що робить кожна деталь.",
        en: "You have just written your first program. The **print** command tells a machine: “Show this”. See what each part does.",
      },
    },
  ],
  error: [
    {
      speaker: "terminal",
      text: {
        ua: "Отримано. Відповіді зсередини немає.",
        en: "Received. No answer from inside.",
      },
    },
    {
      speaker: "mia",
      text: {
        ua: "Надішлю більше повідомлень… Ой! Перше пройшло, а на другому все !!зупинилося!!.",
        en: "I will send more messages… Oh! The first one went through, but everything !!stopped!! at the second.",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "Не лякайся. Це **помилка**: машина каже, що саме полагодити. Найчастіше винні лапки.",
        en: "Do not panic. It is an **error**: the machine tells you what to repair. Most often it is the quotes.",
      },
    },
  ],
  check: [
    {
      speaker: "terminal",
      text: {
        ua: "Три повідомлення прочитано. Перевірка зв'язку: надішліть будь-який текст.",
        en: "Three messages read. Radio check: send any text.",
      },
    },
    {
      speaker: "mia",
      text: {
        ua: "Будь-який? О, це я вмію!",
        en: "Any text? Now that I can do!",
      },
    },
  ],
  greeting: [
    {
      speaker: "terminal",
      text: {
        ua: "Зв'язок є. Назвіть себе першим повідомленням.",
        en: "Radio works. Introduce yourself with a first message.",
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
        ua: "Захаре, лампи! Одна за одною! Станція мене почула!",
        en: "Zakhar, the lamps! One after another! The station heard me!",
      },
    },
    {
      speaker: "mia",
      sound: "call",
      text: {
        ua: "Стривай… Знову той звук. І він уже !!ближче!!.",
        en: "Wait… That sound again. And it is !!closer!! now.",
      },
    },
    {
      speaker: "terminal",
      text: {
        ua: "Шлюз можна відчинити. Надішліть команди по порядку.",
        en: "The airlock can be opened. Send the commands in order.",
      },
    },
  ],
} satisfies Record<string, DialogueLine[]>;

export const explore: Explore = {
  focus: 68,
  dark: true,
  spots: [
    {
      x: 57,
      y: 46,
      icon: "🔒",
      name: { ua: "Двері", en: "Door" },
      text: { ua: "Двері станції «[[Актинія]]». Вентиль не крутиться. Станція на запасному живленні: світла й сили на замок бракує.", en: "The door of the station [[Aktyniia]]. The wheel will not turn. The station runs on backup power: not enough for lights or the lock." },
    },
    {
      x: 77,
      y: 41,
      icon: "📟",
      name: { ua: "Термінал", en: "Terminal" },
      text: { ua: "Екран світиться! «Аварія 18 днів тому. Зачинено частин: 6 із 6. Чекаю повідомлення».", en: "The screen is on! “Alarm 18 days ago. Parts closed: 6 of 6. Waiting for a message.”" },
    },
    {
      x: 71.5,
      y: 28,
      icon: "💡",
      name: { ua: "Лампа", en: "Lamp" },
      text: { ua: "Не горить. Станція спить і !!не знає, що ви тут!!.", en: "It is off. The station is asleep and !!does not know you are here!!." },
    },
  ],
};
