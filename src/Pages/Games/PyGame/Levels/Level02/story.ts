import type { DialogueLine, Explore } from "../../types";

export const talks = {
  rule: [
    {
      speaker: "terminal",
      text: {
        ua: "Систему безпеки ввімкнено. Двері відчиняться, якщо надіслати команди по порядку.",
        en: "The safety system is on. The doors will open if the commands come in order.",
      },
    },
    {
      speaker: "mia",
      text: {
        ua: "По порядку? Хіба це так важливо?",
        en: "In order? Does that matter so much?",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "Дуже. Ось **схема** шлюзу: спершу проганяй програму на ній, там нічого не зламаєш. Склади, як «[[Світляку]]» заплисти всередину.",
        en: "A lot. Here is a **model** of the airlock: try your program on it first, you cannot break anything there. Work out how the [[Svitliak]] gets inside.",
      },
    },
  ],
  gate: [
    {
      speaker: "terminal",
      text: {
        ua: "Порядок правильний. Відчиняю зовнішній люк.",
        en: "The order is right. Opening the outer hatch.",
      },
    },
    {
      speaker: "mia",
      text: {
        ua: "Захаре, відчиняються! Запливаю всередину просто на «[[Світляку]]».",
        en: "Zakhar, it is opening! I am sailing right in with the [[Svitliak]].",
      },
    },
  ],
  chamber: [
    {
      speaker: "mia",
      text: {
        ua: "Я в шлюзі! Це кімната між морем і станцією. Двері позаду мене відчинені, тому тут !!повно води!!.",
        en: "I am in the airlock! It is a room between the sea and the station. The door behind me is open, so it is !!full of water!!.",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "Так і має бути. Роздивися, що там є.",
        en: "That is how it should be. See what is in there.",
      },
    },
  ],
  plan: [
    {
      speaker: "mia",
      text: {
        ua: "За внутрішніми дверима суха станція. Відчиняю?",
        en: "The dry station is behind the inner door. Shall I open it?",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "!!Стій!!! Вода піде на станцію. Спершу зачини **люк**, тобто двері позаду, щоб море не текло. Тоді **насос**, за ним **тиск**, і аж тоді **двері**.",
        en: "!!Stop!!! The water will run into the station. First close the **hatch**, the door behind you, to keep the sea out. Then the **pump**, after it the **pressure**, and only then the **door**.",
      },
    },
  ],
  oldProgram: [
    {
      speaker: "terminal",
      text: {
        ua: "План прийнято. Люк зачинено. У пам'яті є стара програма шлюзу.",
        en: "Plan accepted. Hatch closed. There is an old airlock program in the memory.",
      },
    },
    {
      speaker: "mia",
      text: {
        ua: "Запускаю стару, так швидше! Чи… спершу перевірити, що в ній?",
        en: "Let me run the old one, it is faster! Or… should I check it first?",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "Молодець, що спитала. Якщо тут побував !!вірус!!, рядки могли помінятися місцями. Прожени її на схемі.",
        en: "Good thing you asked. If a !!virus!! has been here, the lines may have been swapped around. Run it on the model.",
      },
    },
  ],
  notes: [
    {
      speaker: "mia",
      text: {
        ua: "Насос працює, вода йде вниз! 💧 Але хто прийде після мене, той не знатиме, навіщо ці команди.",
        en: "The pump is running and the water is going down! 💧 But whoever comes after me will not know what these commands are for.",
      },
    },
    {
      speaker: "zakhar",
      text: {
        ua: "То залиш нотатку. Знак `#` годиться й для цього.",
        en: "Then leave a note. The `#` sign works for that too.",
      },
    },
  ],
  last: [
    {
      speaker: "terminal",
      text: {
        ua: "Води майже немає. Двері відчиняться після повної програми.",
        en: "The water is almost gone. The door will open after the full program.",
      },
    },
    {
      speaker: "mia",
      text: {
        ua: "Вона в мене майже готова. Лишилося дописати кілька місць.",
        en: "Mine is almost ready. I just have a few spots to finish.",
      },
    },
  ],
  outcome: [
    {
      speaker: "terminal",
      text: {
        ua: "Тиск вирівняно. Відмикаю внутрішні двері.",
        en: "Pressure balanced. Unlocking the inner door.",
      },
    },
    {
      speaker: "mia",
      text: {
        ua: "Сухо! Вилажу зі «[[Світляка]]». Дивись, вентиль крутиться сам! Я заходжу.",
        en: "It is dry! I am climbing out of the [[Svitliak]]. Look, the wheel is turning by itself! I am going in.",
      },
    },
  ],
  corridor: [
    {
      speaker: "zakhar",
      text: {
        ua: "Є! Ти перша, хто зайшов сюди після тривоги. Що бачиш?",
        en: "Yes! You are the first to enter since the alarm. What do you see?",
      },
    },
    {
      speaker: "mia",
      text: {
        ua: "Довгий коридор. Табло над дверима світяться, але замість назв якесь сміття.",
        en: "A long corridor. The signs above the doors are lit, but they show garbage instead of names.",
      },
    },
  ],
} satisfies Record<string, DialogueLine[]>;

export const explore: Explore = {
  spots: [
    {
      x: 50,
      y: 44,
      icon: "🚪",
      name: { ua: "Внутрішні двері", en: "Inner door" },
      text: { ua: "За ними сухий коридор станції. !!Поки в камері вода, відчиняти їх не можна!!.", en: "A dry station corridor is behind it. !!While there is water in the chamber, it must stay shut!!." },
    },
    {
      x: 24,
      y: 58,
      icon: "⚙️",
      name: { ua: "Насос", en: "Pump" },
      text: { ua: "Відкачує воду. Але якщо люк відчинений, море заливає камеру знову.", en: "It pumps the water out. But if the hatch is open, the sea fills the chamber again." },
    },
    {
      x: 89,
      y: 38,
      icon: "📟",
      name: { ua: "Пульт", en: "Console" },
      text: { ua: "Виконує команди Python **по одній, згори вниз**.", en: "It runs Python commands **one at a time, from top to bottom**." },
    },
  ],
};
