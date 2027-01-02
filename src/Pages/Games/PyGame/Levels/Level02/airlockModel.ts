import type { Localized } from "../../types";

export type Chamber = {
  hatch: boolean;
  inside: boolean;
  beam: boolean;
  water: boolean;
  pump: "off" | "on" | "late";
  pressure: boolean;
  door: boolean;
  flooded: boolean;
  lamp: boolean;
  siren: boolean;
  trouble: boolean;
  note: Localized | null;
};

type Change = Partial<Chamber> & { note: Localized };
type Command = { names: Localized; act: (now: Chamber) => Change };

const commands: Command[] = [
  {
    names: { ua: "Увімкнути прожектор", en: "Turn on the headlight" },
    act: () => ({ beam: true, note: { ua: "Прожектор світить. Видно стіни й люк.", en: "The headlight is on. You can see the walls and the hatch." } }),
  },
  {
    names: { ua: "Відчинити люк", en: "Open the hatch" },
    act: () => ({ hatch: true, note: { ua: "Люк відчинено. Шлях вільний.", en: "The hatch is open. The way is clear." } }),
  },
  {
    names: { ua: "Заплисти в шлюз", en: "Enter the airlock" },
    act: (now) => {
      if (!now.hatch) return { trouble: true, note: { ua: "Бум! Люк зачинений, «Світляк» стукнувся об нього.", en: "Bump! The hatch is shut and the Svitliak ran into it." } };
      if (!now.beam) return { trouble: true, note: { ua: "Темно! «Світляк» не бачить, куди пливти, і зупинився.", en: "It is dark! The Svitliak cannot see the way and has stopped." } };
      return { inside: true, note: { ua: "«Світляк» у шлюзі.", en: "The Svitliak is in the airlock." } };
    },
  },
  {
    names: { ua: "Зачинити люк", en: "Close the hatch" },
    act: (now) => {
      if (!now.inside) return { hatch: false, trouble: true, note: { ua: "Люк зачинено, а «Світляк» лишився в морі.", en: "The hatch is shut, and the Svitliak is still out at sea." } };
      return { hatch: false, note: { ua: "Люк зачинено. Море більше не тече.", en: "The hatch is shut. The sea stays out." } };
    },
  },
  {
    names: { ua: "Відкачати воду", en: "Pump out the water" },
    act: (now) => {
      if (now.flooded) return { pump: "late", trouble: true, note: { ua: "Насос запізнився: вода вже на станції.", en: "The pump is too late: the water is already in the station." } };
      if (now.hatch) return { pump: "late", trouble: true, note: { ua: "Насос качає, а море тече назад крізь відчинений люк.", en: "The pump is working, but the sea flows back in through the open hatch." } };
      return { pump: "on", water: false, note: { ua: "Вода пішла. У камері сухо.", en: "The water is gone. The chamber is dry." } };
    },
  },
  {
    names: { ua: "Вирівняти тиск", en: "Balance the pressure" },
    act: (now) =>
      now.water
        ? { trouble: true, note: { ua: "Не виходить: у камері ще вода.", en: "It does not work: there is still water in the chamber." } }
        : { pressure: true, note: { ua: "Тиск однаковий. Двері можна відчиняти.", en: "The pressure is equal. The door can open now." } },
  },
  {
    names: { ua: "Відчинити двері", en: "Open the door" },
    act: (now) => {
      if (now.water) return { door: true, flooded: true, trouble: true, note: { ua: "Вода хлинула на станцію!", en: "The water has burst into the station!" } };
      if (!now.pressure) return { trouble: true, note: { ua: "Двері не піддаються: тиск із двох боків різний.", en: "The door will not move: the pressure is different on each side." } };
      return { door: true, note: { ua: "Двері відчинено, і всюди сухо!", en: "The door is open, and everything is dry!" } };
    },
  },
  {
    names: { ua: "Увімкнути лампу", en: "Turn on the lamp" },
    act: () => ({ lamp: true, note: { ua: "У камері стало світло.", en: "It is light in the chamber now." } }),
  },
  {
    names: { ua: "СИРЕНА!", en: "SIREN!" },
    act: () => ({ siren: true, note: { ua: "Сирена виє, нічого не чути!", en: "The siren is wailing and drowns out everything!" } }),
  },
];

const silent = { ua: "Команда порожня, тому нічого не змінилося.", en: "The command is empty, so nothing has changed." };
const unknown = { ua: "Схема не знає такої команди. Перевірте кожну літеру.", en: "The model does not know this command. Check every letter." };

export function runAirlock(lines: string[], place: number) {
  const start: Chamber = {
    hatch: place > 0,
    inside: place > 0,
    beam: place > 0,
    water: true,
    pump: "off",
    pressure: false,
    door: false,
    flooded: false,
    lamp: false,
    siren: false,
    trouble: false,
    note: null,
  };
  return lines.reduce<Chamber>((now, line) => {
    const command = commands.find(({ names }) => names.ua === line.trim() || names.en === line.trim());
    return { ...now, ...(command ? { trouble: false, ...command.act(now) } : { trouble: true, note: line.trim() ? unknown : silent }) };
  }, start);
}
