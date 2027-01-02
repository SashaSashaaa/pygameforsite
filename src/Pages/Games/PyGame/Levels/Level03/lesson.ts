import type { LessonPart } from "../../types";

export const lesson: LessonPart[] = [
  {
    title: { ua: "✂️ Апостроф усередині", en: "✂️ An apostrophe inside" },
    body: [
      {
        ua: "Ви щойно бачили: з одними лапками табло працює, з іншими ні. Ось чому. Текст можна взяти в одинарні лапки `'` або в подвійні `\"`. Але апостроф у слові — це той самий знак, що й одинарна лапка. Python вирішує, що текст уже закінчився.",
        en: "You have just seen it: the sign works with some quotes and not with others. Here is why. Text can go in single quotes `'` or double quotes `\"`. But an apostrophe in a word is the same sign as a single quote. Python decides that the text is over.",
      },
      {
        ua: "Запустіть код і прочитайте помилку. Потім замініть зовнішні лапки на подвійні.",
        en: "Run the code and read the error. Then change the outer quotes to double ones.",
      },
    ],
    code: { ua: "print('Кімната зв'язку')", en: "print('Operator's room')" },
  },
  {
    title: { ua: "💬 Лапки всередині", en: "💬 Quotes inside" },
    body: [
      {
        ua: "Буває навпаки: подвійні лапки потрібні в самому написі. Тоді зовні ставимо одинарні.",
        en: "Sometimes it is the other way round: the words themselves need double quotes. Then put single ones on the outside.",
      },
      {
        ua: "Правило просте: зовні мають бути ті лапки, яких **немає всередині**.",
        en: "The rule is simple: on the outside use the quotes that are **not inside**.",
      },
    ],
    code: { ua: "print('Батискаф \"Світляк\"')", en: "print('Bathyscaphe \"Svitliak\"')" },
  },
  {
    title: { ua: "↩️ Новий рядок", en: "↩️ A new line" },
    body: [
      {
        ua: "Знак `\\n` у тексті каже: «далі з нового рядка». На екрані самого `\\n` не видно, видно лише перехід.",
        en: "The sign `\\n` in the text says: “go on from a new line”. You do not see `\\n` on the screen, only the line break.",
      },
      {
        ua: "Так одна команда `print` заповнює ціле табло. Запустіть, а тоді додайте третій рядок.",
        en: "This way one `print` command fills a whole sign. Run it, then add a third line.",
      },
    ],
    code: { ua: 'print("Склад\\nЗачинено")', en: 'print("Store\\nClosed")' },
    note: {
      ua: "Скісна риска `\\` нахилена вліво. Вона є на панелі символів під редактором.",
      en: "The backslash `\\` leans to the left. You can find it on the symbol panel under the editor.",
    },
  },
];
