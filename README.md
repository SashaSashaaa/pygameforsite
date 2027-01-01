# Кораліна

Сюжетна гра для вивчення Python на React, TypeScript і Vite.

```bash
npm ci
npm run dev
```

| Команда | Дія |
|---|---|
| `npm run dev` | локальний запуск |
| `npm run typecheck` | перевірка типів |
| `npm run build` | збірка в `dist` |
| `npm run preview` | перегляд збірки |

Гра відкривається за маршрутом `/py-game`. На статичному сервері потрібно налаштувати повернення `index.html` для цього маршруту.

Код гри лежить у `src/Pages/Games/PyGame`. Зараз це порожній шаблон: рівнів і вправ ще немає.

Документи: [сюжет](./docs/STORY.md) · [програма рівнів](./docs/CURRICULUM.md) · [технічні рішення](./docs/TECH.md)
