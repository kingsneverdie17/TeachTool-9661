# 🚀 Гайд: Запуск Python Curriculum локально

Цей документ описує як скачати, встановити й запустити проект на своєму комп'ютері.

---

## 📋 Вимоги

Перед початком переконайся що у тебе встановлено:

- **Node.js** (версія 18+) — [завантажити](https://nodejs.org/)
- **Bun** (менеджер пакетів, швидший за npm) — [завантажити](https://bun.sh)
  - Встановлення: `curl -fsSL https://bun.sh/install | bash`
- **Git** (для клонування репозиторію) — [завантажити](https://git-scm.com/)

**Перевір встановлення:**
```bash
node --version    # має бути v18 або вище
bun --version     # має бути 1.0+
git --version     # має бути 2.0+
```

---

## 📥 Крок 1: Скачай проект

Вибери одне з двох:

### Варіант А: Через Git (рекомендовано)
```bash
# Клонуй репозиторій (замінити на твій URL якщо є)
git clone <URL-проєкту> roblox-curriculum
cd roblox-curriculum
```

### Варіант Б: Скачай ZIP і розпакуй
1. Завантаж проект як ZIP
2. Розпакуй в улюблену папку
3. Відкрий терміналу в папці проєкту

---

## 📦 Крок 2: Встанови залежності

```bash
# Встанови всі пакети Node.js
bun install

# Або якщо хочеш використати npm:
npm install
```

**Скільки часу:** 1-3 хвилини залежно від швидкості інтернету.

---

## 🔧 Крок 3: Налаштування оточення (опційно)

Проект вже має `.env.local` файл, але якщо потрібно змінити налаштування:

```bash
# Переглянь приклад змінних оточення
cat .env.example

# Відредагуй свої змінні (опційно)
# На Windows: notepad .env.local
# На Mac/Linux: nano .env.local
```

**Основні змінні:**
- `DATABASE_URL` — підключення до БД (можна залишити як є для локальної розробки)
- `OPENAI_API_KEY` — якщо планується використовувати AI (опційно)

---

## 🎯 Крок 4: Запуск dev-сервера

```bash
# Запусти сервер розробки
bun run dev

# Або через npm:
npm run dev
```

**Очікуваний вивід:**
```
VITE v7.3.1  building for development...

  ➜  Local:   http://localhost:5173/
  ➜  press h + enter to show help
```

---

## 🌐 Крок 5: Відкрий в браузері

1. Натисни `Ctrl+Click` на посиланні `http://localhost:5173/` в терміналі
2. Або просто відкрий браузер й введи адресу вручну

**Готово! 🎉** Тепер бачиш Python курс локально. Сторінка автоматично оновлюється коли ти змінюєш код.

---

## 📝 Основні команди

```bash
# Розробка (автооновлення при змінах)
bun run dev

# Збудувати для продакшену
bun run build

# Попередній перегляд збудованого проєкту
bun run preview

# Проверка кода без помилок
bun run check

# Linting (перевірка стилю коду)
bun run lint

# Генерування типів від Cloudflare
bun run cf-typegen

# Робота з БД
bun run db:generate   # генерувати міграції
bun run db:migrate    # застосувати міграції
bun run db:studio     # відкрити Drizzle Studio
```

---

## 📂 Структура проекту

```
roblox-curriculum/
├── src/
│   ├── web/                    # React компоненти
│   │   ├── components/         # Переіспользуємі компоненти
│   │   ├── pages/             # Сторінки додатку
│   │   ├── data/              # curriculum-python.ts — весь навчальний план!
│   │   └── App.tsx            # Головний компонент
│   ├── index.ts               # Backend (Hono + Cloudflare Workers)
│   └── db/                    # Драйзл ORM схема
├── public/                    # Статичні файли (іконки, шрифти)
├── dist/                      # Зібраний проект (після `bun run build`)
├── node_modules/              # Встановлені пакети
├── package.json               # Конфіг проєкту
├── vite.config.ts             # Vite конфіг
├── tsconfig.json              # TypeScript конфіг
└── README.md                  # Основна документація
```

---

## 🔑 Важливо: Де знаходиться курс?

**Весь навчальний план урок за уроком — у одному файлі:**

```
src/web/data/curriculum-python.ts
```

Відкрий цей файл щоб:
- Додати новий урок
- Редагувати назву, описання, код
- Змінити послідовність уроків
- Додати нові `tech` теги

**Структура одного уроку:**
```typescript
{
  id: 1,
  stage: 1,
  title: "Привіт, Python!",
  subtitle: "Перший програм: hello world",
  tech: ["print()", "змінні", "типи даних"],
  difficulty: 1,
  detail: {
    goal: "...",
    prevLesson: null,
    nextLesson: 2,
    blocks: [
      { type: "soft", title: "...", duration: 10, content: "...", keyPoints: [...] },
      { type: "theory", ... },
      { type: "hard", ... },
      { type: "feedback", ... },
    ],
    pythonScript: `# код для учня...`,
    teacherTips: ["...", "...", "..."],
  }
}
```

---

## 🛠️ Розширена розробка

### Редагування уроків

1. Відкрий `src/web/data/curriculum-python.ts`
2. Знайди урок за ID
3. Змінити текст, додати код
4. Збережи (Ctrl+S)
5. Сторінка у браузері оновиться автоматично ✨

### Додавання нового уроку

Скопіюй останній урок і змінити:
- `id` (має бути унікальний, наступне число)
- Всі інші поля за необхідності

### Компіляція TypeScript

Якщо помилки:
```bash
bun run check
```

---

## 🐛 Troubleshooting

### Проблема: "Port 5173 already in use"
**Рішення:**
```bash
# Знайди і загаси процес що займає порт:
# Mac/Linux:
lsof -i :5173
kill -9 <PID>

# Або запусти на іншому порту:
bun run dev -- --port 3000
```

### Проблема: "Module not found"
**Рішення:**
```bash
# Переустанови пакети:
rm -rf node_modules bun.lock
bun install
```

### Проблема: "Cannot find tsgo"
**Рішення:** Встанови глобально:
```bash
bun install -g tsgo
```

### Проблема: Git помилки при pull
**Рішення:**
```bash
# Скинь локальні зміни і оновись
git reset --hard
git pull
```

---

## 🚀 Коли готово до деплою

```bash
# Збудуй для продакшену
bun run build

# Це створить folder `dist/` з готовим коду

# Перевір перед розгортанням
bun run check

# Розгорни на Cloudflare Workers (якщо налаштовано):
wrangler deploy
```

---

## 📚 Корисні ресурси

- **Vite документація:** https://vitejs.dev/
- **React документація:** https://react.dev/
- **Hono документація:** https://hono.dev/
- **Drizzle ORM:** https://orm.drizzle.team/
- **Tailwind CSS:** https://tailwindcss.com/

---

## ❓ Потрібна допомога?

1. Перевір що Node.js і Bun встановлені правильно
2. Спробуй `bun install` ще раз
3. Очисти кеш: `rm -rf .vite node_modules && bun install`
4. Перезавантаж терміналь і спробуй ще раз

---

**Готово! 🎉 Тепер можеш розробляти локально. Happy coding!** 🚀
