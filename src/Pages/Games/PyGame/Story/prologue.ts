import type { Localized } from "../types";
import type { Mood, Place } from "./Stage/types";

type View = [x: number, y: number, zoom: number];
type Frame = {
  place: Place;
  mood: Mood;
  title: Localized;
  text: Localized;
  action?: Localized;
  view: View;
  phone: View;
};

export const newsWords: { headline: Localized; ticker: Localized; live: Localized } = {
  headline: { ua: "СТАНЦІЯ «АКТИНІЯ» ЗНИКЛА ЗІ ЗВ'ЯЗКУ", en: "STATION AKTYNIIA HAS GONE SILENT" },
  ticker: {
    ua: "Дев'ятеро людей повернулися на поверхню   •   Троє лишаються внизу   •   Фахівці не виключають комп'ютерного вірусу",
    en: "Nine people are back on the surface   •   Three are still below   •   Experts do not rule out a computer virus",
  },
  live: { ua: "НАЖИВО", en: "LIVE" },
};

export const prologue: Frame[] = [
  {
    place: "station",
    mood: "alive",
    title: { ua: "Станція «Актинія»", en: "The station Aktyniia" },
    text: {
      ua: "Глибоко під водою живе й працює невелика команда дослідників. Світлом, дверима й насосами тут керують комп'ютери.",
      en: "Deep under the sea, a small research crew lives and works. Computers run the lights, the doors and the pumps here.",
    },
    view: [0.66, 0.4, 1],
    phone: [0.7, 0.38, 1],
  },
  {
    place: "station",
    mood: "infected",
    title: { ua: "Одного вечора щось пішло не так", en: "One evening something went wrong" },
    text: {
      ua: "Екрани показували, що !!все гаразд!!. А світло гасло, частина за частиною.",
      en: "The screens said that !!everything was fine!!. But the lights were going out, section by section.",
    },
    view: [0.72, 0.38, 1.12],
    phone: [0.72, 0.38, 1.05],
  },
  {
    place: "home",
    mood: "quiet",
    title: { ua: "Ви — Мія", en: "You are Mia" },
    text: {
      ua: "Вам 19, ви механікиня й умієте полагодити майже все. Ваша старша сестра **Марина** працює на «[[Актинії]]» і дзвонить щовечора. Сьогодні дзвінка ще не було.",
      en: "You are 19, a mechanic who can repair almost anything. Your older sister **Maryna** works on [[Aktyniia]] and calls every evening. Today she has not called yet.",
    },
    view: [0.76, 0.42, 1.2],
    phone: [0.78, 0.42, 1],
  },
  {
    place: "home",
    mood: "news",
    title: { ua: "Термінові новини", en: "Breaking news" },
    text: {
      ua: "«Підводна станція “Актинія” не відповідає. Автоматика зачинила всі її відсіки. Це може бути великий збій або !!комп'ютерний вірус!!».",
      en: "“The underwater station Aktyniia is not responding. Its automatic system has closed every section. It may be a major failure or a !!computer virus!!.”",
    },
    action: { ua: "Подзвонити Марині", en: "Call Maryna" },
    view: [0.5, 0.25, 1.15],
    phone: [0.35, 0.2, 1],
  },
  {
    place: "home",
    mood: "calling",
    title: { ua: "Ви дзвоните Марині", en: "You are calling Maryna" },
    text: { ua: "Гудок. Ще гудок. Візьми слухавку, ну ж бо…", en: "It rings. It rings again. Come on, pick up…" },
    action: { ua: "Чекати далі", en: "Keep waiting" },
    view: [0.66, 0.7, 1.3],
    phone: [0.64, 0.76, 1.3],
  },
  {
    place: "home",
    mood: "silent",
    title: { ua: "Ніхто не відповідає", en: "Nobody answers" },
    text: {
      ua: "Марина та двоє її колег лишилися внизу. Чекати новин удома ви не будете.",
      en: "Maryna and two of her colleagues are still down there. You are not going to sit at home waiting for news.",
    },
    view: [0.74, 0.64, 1.2],
    phone: [0.72, 0.58, 1],
  },
  {
    place: "cabin",
    mood: "rescue",
    title: { ua: "Минуло 18 днів", en: "18 days later" },
    text: {
      ua: "Вас узяв на борт **Захар**, капітан судна «[[Чайка]]». «Рятувальників затримує шторм, вони будуть !!лише за шість днів!!. А ми вже просто над станцією».",
      en: "**Zakhar**, captain of the ship [[Chaika]], took you on board. “The storm is holding the rescuers up for !!at least six days!!. And we are right above the station.”",
    },
    view: [0.66, 0.36, 1.1],
    phone: [0.63, 0.28, 1],
  },
  {
    place: "cabin",
    mood: "virus",
    title: { ua: "Якщо це справді вірус", en: "If it really is a virus" },
    text: {
      ua: "«Тоді зламалися не гайки, Міє, а **код**. Машини станції розуміють мову Python, і лагодити їх доведеться нею». — «Отже, навчуся».",
      en: "“Then it is not bolts that broke, Mia, it is the **code**. The station’s machines understand Python, and that is how they must be repaired.” “Then I will learn.”",
    },
    view: [0.76, 0.56, 1.35],
    phone: [0.8, 0.6, 1.1],
  },
  {
    place: "descent",
    mood: "dive",
    title: { ua: "Ваше завдання", en: "Your mission" },
    text: {
      ua: "Ви самі в батискафі «[[Світляк]]», Захар на зв'язку по радіо. Увійдіть на станцію, поверніть світло й знайдіть Марину. Першу команду **Python** вивчимо просто біля дверей.",
      en: "You are alone in the bathyscaphe [[Svitliak]], with Zakhar on the radio. Get into the station, bring the lights back and find Maryna. You will learn your first **Python** command right at the door.",
    },
    view: [0.5, 0.4, 1],
    phone: [0.42, 0.42, 1],
  },
];
