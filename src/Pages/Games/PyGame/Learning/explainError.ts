import type { Localized } from "../types";

const explanations: { pattern: RegExp; text: (match: RegExpMatchArray) => Localized }[] = [
  {
    pattern: /NameError: name '(print\w*|Print|PRINT|prin|pint|prnt|pritn|prind)' is not defined/,
    text: ([, name]) => ({
      ua: `Python не знає команди \`${name}\`. Вона пишеться \`print\`, усі літери малі.`,
      en: `Python does not know the command \`${name}\`. It is spelled \`print\`, all in small letters.`,
    }),
  },
  {
    pattern: /NameError: name '([a-z_][a-z0-9_]*)' is not defined/,
    text: ([, name]) => ({
      ua: `Python ще не знає назви \`${name}\`. Якщо це змінна, спершу покладіть у неї значення й перевірте кожну літеру. Якщо це текст, візьміть його в лапки.`,
      en: `Python does not know the name \`${name}\` yet. If it is a variable, give it a value first and check every letter. If it is text, put it in quotes.`,
    }),
  },
  {
    pattern: /cannot assign to (literal|expression)/,
    text: () => ({
      ua: "Ліворуч від `=` має стояти назва змінної, без лапок. Значення пишуть праворуч.",
      en: "The left side of `=` must be the name of a variable, without quotes. The value goes on the right.",
    }),
  },
  {
    pattern: /NameError: name '([^']+)' is not defined/,
    text: ([, name]) => ({
      ua: `Python шукав річ з іменем \`${name}\` і не знайшов. Якщо це текст, візьміть його в лапки.`,
      en: `Python looked for something named \`${name}\` and did not find it. If it is text, put it in quotes.`,
    }),
  },
  {
    pattern: /'[^'"\n]*\p{L}'\p{L}[\s\S]*SyntaxError/u,
    text: () => ({
      ua: "Апостроф усередині слова закрив текст завчасно. Візьміть увесь текст у подвійні лапки `\"`.",
      en: "The apostrophe inside the word ended the text too early. Put the whole text in double quotes `\"`.",
    }),
  },
  {
    pattern: /"[^"\n]*"\p{L}[^\n]*"[\s\S]*SyntaxError/u,
    text: () => ({
      ua: "Лапки всередині закрили текст завчасно. Зовні поставте одинарні лапки `'`.",
      en: "The quotes inside ended the text too early. Use single quotes `'` on the outside.",
    }),
  },
  {
    pattern: /unterminated string literal/,
    text: () => ({
      ua: "Текст почався з лапок, але не закінчився ними. Додайте такі самі лапки в кінці.",
      en: "The text starts with a quote but does not end with one. Add the same quote at the end.",
    }),
  },
  {
    pattern: /'\(' was never closed/,
    text: () => ({
      ua: "Дужку відкрито, але не закрито. Додайте `)` в кінці команди.",
      en: "A bracket was opened but never closed. Add `)` at the end of the command.",
    }),
  },
  {
    pattern: /unmatched '\)'/,
    text: () => ({
      ua: "Є закривна дужка `)`, але немає відкривної. Поставте `(` одразу після `print`.",
      en: "There is a closing `)` but no opening one. Put `(` right after `print`.",
    }),
  },
  {
    pattern: /Missing parentheses in call to 'print'/,
    text: () => ({
      ua: "Після `print` потрібні дужки: `print(\"текст\")`.",
      en: "`print` needs brackets after it: `print(\"text\")`.",
    }),
  },
  {
    pattern: /invalid character/,
    text: () => ({
      ua: "У коді є символ, якого Python не розуміє. Часто це «ялинки» замість прямих лапок `\"`.",
      en: "There is a character Python does not understand. Often it is a curly quote instead of a straight `\"`.",
    }),
  },
  {
    pattern: /IndentationError/,
    text: () => ({
      ua: "Рядок починається із зайвих пробілів. Приберіть їх.",
      en: "The line starts with extra spaces. Remove them.",
    }),
  },
  {
    pattern: /SyntaxError/,
    text: () => ({
      ua: "Python не зміг прочитати команду. Перевірте дужки й лапки: їх має бути по дві.",
      en: "Python could not read the command. Check the brackets and quotes: each comes in a pair.",
    }),
  },
];

export function explainError(error: string): Localized {
  for (const { pattern, text } of explanations) {
    const match = error.match(pattern);
    if (match) return text(match);
  }
  return {
    ua: "Програма зупинилася через помилку. Останній рядок повідомлення каже, що саме сталося.",
    en: "The program stopped because of an error. The last line of the message says what happened.",
  };
}
