import maryna from "../assets/maryna.webp";
import mia from "../assets/mia.webp";
import zakhar from "../assets/zakhar.webp";
import type { CastId, Localized, Speaker } from "../types";

export const characters: Record<Speaker, { name: Localized; role: Localized; portrait?: string }> = {
  mia: { name: { ua: "Мія", en: "Mia" }, role: { ua: "це ви", en: "this is you" }, portrait: mia },
  zakhar: { name: { ua: "Захар", en: "Zakhar" }, role: { ua: "капітан «Чайки», по радіо", en: "captain of Chaika, by radio" }, portrait: zakhar },
  sign: { name: { ua: "Табло", en: "Door sign" }, role: { ua: "екран на станції", en: "a screen on the station" } },
  console: { name: { ua: "Пульт насосної", en: "Pump room console" }, role: { ua: "машина станції", en: "a machine on the station" } },
  terminal: { name: { ua: "Термінал шлюзу", en: "Airlock terminal" }, role: { ua: "машина станції", en: "a machine on the station" } },
};

export const cast: { id: CastId; name: Localized; place: Localized; about: Localized; portrait: string }[] = [
  {
    id: "mia",
    name: { ua: "Мія, це ви", en: "Mia, this is you" },
    place: { ua: "у батискафі «Світляк»", en: "in the bathyscaphe Svitliak" },
    about: { ua: "Механікиня, 19 років. Шукає старшу сестру й уперше вчиться Python.", en: "A mechanic, 19. She is looking for her older sister and learning Python for the first time." },
    portrait: mia,
  },
  {
    id: "maryna",
    name: { ua: "Марина, сестра", en: "Maryna, your sister" },
    place: { ua: "зникла на станції", en: "missing on the station" },
    about: { ua: "Дослідниця океану, керівниця експедиції на станції «Актинія». Мовчить уже 18 днів.", en: "An ocean researcher who leads the expedition on the station Aktyniia. Silent for 18 days." },
    portrait: maryna,
  },
  {
    id: "zakhar",
    name: { ua: "Захар, капітан", en: "Zakhar, captain" },
    place: { ua: "на судні «Чайка»", en: "on the ship Chaika" },
    about: { ua: "Привіз Мію до станції. Лишився нагорі й підказує по радіо.", en: "He brought Mia to the station, stayed up top and gives advice by radio." },
    portrait: zakhar,
  },
];
