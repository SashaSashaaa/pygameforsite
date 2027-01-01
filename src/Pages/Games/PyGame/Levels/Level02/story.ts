import type { DialogueLine, LevelContent } from "../../types";

export const dialogue: DialogueLine[] = [
  {
    speaker: "terminal",
    text: {
      ua: "Зовнішній люк відчинено. Камера шлюзу повна води. Чекаю на команди.",
      en: "Outer hatch open. The airlock chamber is full of water. Waiting for commands.",
    },
  },
  {
    speaker: "mia",
    text: {
      ua: "Я вже в камері. Навпроти внутрішні двері, за ними сухий коридор. Відчиняю?",
      en: "I am inside the chamber. The inner door is ahead, with a dry corridor behind it. Shall I open it?",
    },
  },
  {
    speaker: "zakhar",
    text: {
      ua: "Стій! Відчиниш зараз, і вся ця вода піде на станцію. Разом із тобою.",
      en: "Stop! Open it now and all that water goes into the station. And you with it.",
    },
  },
  {
    speaker: "mia",
    text: {
      ua: "Тобто спершу люк, потім насос, потім тиск і аж тоді двері?",
      en: "So first the hatch, then the pump, then the pressure, and only then the door?",
    },
  },
  {
    speaker: "zakhar",
    text: {
      ua: "Саме так. Python виконує рядки **згори вниз** і не питає, чи ти не переплутала.",
      en: "Exactly. Python runs lines **from top to bottom** and never asks if you mixed them up.",
    },
  },
  {
    speaker: "mia",
    text: {
      ua: "У майстерні я чіпляю на деталі папірці з нотатками. У коді так можна?",
      en: "In the workshop I stick paper notes on parts. Can I do that in code?",
    },
  },
  {
    speaker: "zakhar",
    text: {
      ua: "Можна. Постав знак **#**, і Python цей рядок не чіпатиме. Він для людей.",
      en: "You can. Put a **#** sign and Python will leave that line alone. It is for people.",
    },
  },
];

export const cards: LevelContent["cards"] = {
  happened: {
    ua: "Мія в камері шлюзу. Навколо вода, а за внутрішніми дверима суха станція.",
    en: "Mia is in the airlock chamber. There is water all around, and a dry station behind the inner door.",
  },
  todo: {
    ua: "Скласти чотири команди по порядку й залишити нотатки через `#`.",
    en: "Put four commands in order and leave notes with `#`.",
  },
  why: {
    ua: "Програма йде згори вниз. Переставте два рядки, і двері відчиняться раніше, ніж спрацює насос.",
    en: "A program runs from top to bottom. Swap two lines and the door opens before the pump has done its work.",
  },
};

export const result: LevelContent["result"] = {
  action: { ua: "Запустити шлюз", en: "Run the airlock" },
  dialogue: [
    {
      speaker: "terminal",
      text: { ua: "Люк зачинено. Відкачую воду.", en: "Hatch closed. Pumping out the water." },
    },
    {
      speaker: "mia",
      text: { ua: "Вода йде вниз! Бачу підлогу. І вентиль на дверях крутиться сам.", en: "The water is going down! I can see the floor. And the wheel on the door is turning by itself." },
    },
    {
      speaker: "terminal",
      text: { ua: "Тиск вирівняно. Внутрішні двері відчинено.", en: "Pressure balanced. Inner door open." },
    },
    {
      speaker: "zakhar",
      text: { ua: "Є! Ти перша людина на станції за вісімнадцять днів. Що бачиш?", en: "Yes! You are the first person to enter the station in eighteen days. What do you see?" },
    },
    {
      speaker: "mia",
      text: { ua: "Коридор. Табло над дверима світяться, але замість назв якесь сміття.", en: "A corridor. The signs above the doors are lit, but they show garbage instead of names." },
    },
  ],
};
