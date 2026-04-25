// ─── Flask Curriculum ─────────────────────────────────────────────────────────
// Базується на GoITeens "Пайтон 2 Flask" (id=18409307)
// 24 уроки — веб-розробка на Python з Flask

import type { Lesson, Stage } from "./curriculum";

export const flaskStages: Stage[] = [
  {
    id: 1,
    name: "Flask: Перші кроки",
    description: "Архітектура веб-додатків, шаблони Jinja, робота з базою даних",
    emoji: "🌐",
    color: "#EF4444",
    range: "Уроки 1–8",
  },
  {
    id: 2,
    name: "Flask: Просунуті теми",
    description: "REST API, форми, Bootstrap, авторизація та проєкти",
    emoji: "⚡",
    color: "#F97316",
    range: "Уроки 9–19",
  },
  {
    id: 3,
    name: "Flask: Командний проєкт",
    description: "Від ідеї до запущеного сайту — командна робота і захист",
    emoji: "🚀",
    color: "#06B6D4",
    range: "Уроки 20–24",
  },
];

export const flaskLessons: Lesson[] = [
  // ════════════════════════════════════════════════════════
  // STAGE 1 — Flask Перші кроки (уроки 1–8)
  // ════════════════════════════════════════════════════════
  {
    id: 1,
    stage: 1,
    title: "Flask: Архітектура та перша програма",
    subtitle: "Flask — як маленький ресторан: є меню (маршрути), є кухня (Python) і є офіціант (сервер)",
    tech: ["Flask", "app.route()", "render_template()", "debug mode", "MVC"],
    difficulty: 3,
  },
  {
    id: 2,
    stage: 1,
    title: "GET і POST запити. Шаблонізатор Jinja",
    subtitle: "GET — питаємо сервер, POST — відправляємо дані. Jinja — як шаблон листівки з пропусками для заповнення",
    tech: ["GET/POST", "request.form", "Jinja2", "{{ }}", "{% %}", "render_template"],
    difficulty: 3,
  },
  {
    id: 3,
    stage: 1,
    title: "Jinja: фільтри, умови, цикли та макроси",
    subtitle: "Jinja вміє все що Python: цикли, умови, фільтри — прямо в HTML-шаблоні",
    tech: ["Jinja filters", "{% for %}", "{% if %}", "macros", "template inheritance", "extends"],
    difficulty: 3,
  },
  {
    id: 4,
    stage: 1,
    title: "Бази даних: SQLite та SQL основи",
    subtitle: "База даних — як шафа з ящиками: кожен ящик (таблиця) зберігає свій тип речей",
    tech: ["SQLite", "CREATE TABLE", "INSERT", "SELECT", "WHERE", "sqlite3"],
    difficulty: 3,
  },
  {
    id: 5,
    stage: 1,
    title: "Flask + SQLAlchemy: ORM",
    subtitle: "ORM — перекладач між Python і базою даних: пишеш Python-код, він перетворює його в SQL",
    tech: ["SQLAlchemy", "db.Model", "Column", "relationships", "query", "filter_by"],
    difficulty: 4,
  },
  {
    id: 6,
    stage: 1,
    title: "Парсинг даних та JSON",
    subtitle: "JSON — як анкета: поля і значення. Парсинг — читаємо дані з сайтів і перетворюємо у JSON",
    tech: ["requests", "BeautifulSoup", "json.loads()", "jsonify()", "API"],
    difficulty: 4,
  },
  {
    id: 7,
    stage: 1,
    title: "Flaskblog: пости ч.1 — створення і відображення",
    subtitle: "Будуємо блог де можна писати статті — як свій мінімалістичний Medium",
    tech: ["CRUD", "POST /create", "GET /posts", "SQLAlchemy", "flash messages"],
    difficulty: 4,
  },
  {
    id: 8,
    stage: 1,
    title: "Flaskblog: пости ч.2 — редагування та видалення",
    subtitle: "Додаємо редагування і видалення постів — повний CRUD цикл готовий",
    tech: ["PUT / PATCH", "DELETE", "redirect()", "url_for()", "confirm dialog"],
    difficulty: 4,
  },

  // ════════════════════════════════════════════════════════
  // STAGE 2 — Flask Просунуті теми (уроки 9–19)
  // ════════════════════════════════════════════════════════
  {
    id: 9,
    stage: 2,
    title: "Проєкт: Додаток 'Протестуй себе'",
    subtitle: "Повний Flask-додаток з квізами, рахунком і базою питань — Flask+SQLite+HTML+CSS+JS",
    tech: ["Flask", "SQLite", "JavaScript fetch", "dynamic content", "score tracking"],
    difficulty: 4,
  },
  {
    id: 10,
    stage: 2,
    title: "Проєкт: Сайт бронювання турів ч.1",
    subtitle: "Сайт де можна переглядати і бронювати тури — від дизайну до бази даних",
    tech: ["models", "relationships", "forms", "Bootstrap grid", "static files"],
    difficulty: 4,
  },
  {
    id: 11,
    stage: 2,
    title: "Проєкт: Сайт бронювання турів ч.2",
    subtitle: "Завершуємо сайт: фільтри, пошук, сторінка бронювання і підтвердження",
    tech: ["search query", "filter results", "booking flow", "email confirmation"],
    difficulty: 4,
  },
  {
    id: 12,
    stage: 2,
    title: "REST API: маршрути та ендпоінти",
    subtitle: "REST API — як меню ресторану для програм: список команд що розуміє сервер",
    tech: ["REST", "GET/POST/PUT/DELETE", "status codes", "Postman", "jsonify"],
    difficulty: 4,
  },
  {
    id: 13,
    stage: 2,
    title: "Форми Flask та Flask-WTF",
    subtitle: "Форми — як анкети: збираємо дані від користувача безпечно і зручно",
    tech: ["Flask-WTF", "WTForms", "CSRF", "validators", "form.validate_on_submit()"],
    difficulty: 4,
  },
  {
    id: 14,
    stage: 2,
    title: "PostgreSQL: від SQLite до реальної БД",
    subtitle: "PostgreSQL — як великий сейф замість шкільного замку: серйозна база для серйозних проєктів",
    tech: ["PostgreSQL", "psycopg2", "DATABASE_URL", "migrations", "DBeaver"],
    difficulty: 4,
  },
  {
    id: 15,
    stage: 2,
    title: "Bootstrap: адаптивний дизайн",
    subtitle: "Bootstrap — як готовий набір Lego для інтерфейсів: беремо готові блоки і збираємо сторінку",
    tech: ["Bootstrap 5", "grid system", "components", "navbar", "cards", "responsive"],
    difficulty: 3,
  },
  {
    id: 16,
    stage: 2,
    title: "Jinja: поглиблено — змінні, умови, цикли, фільтри",
    subtitle: "Закріплюємо Jinja: складні шаблони, вкладення, макроси і власні фільтри",
    tech: ["custom filters", "context processors", "template macros", "safe filter"],
    difficulty: 3,
  },
  {
    id: 17,
    stage: 2,
    title: "Проєкт Flask_travels: повний цикл",
    subtitle: "Збираємо все разом: Flask + SQLAlchemy + Jinja + Bootstrap у єдиний туристичний сайт",
    tech: ["full stack", "auth", "CRUD", "responsive UI", "deployment ready"],
    difficulty: 5,
  },
  {
    id: 18,
    stage: 2,
    title: "Міні-проєкт ч.1: планування та старт",
    subtitle: "Обираємо ідею, малюємо схему бази даних і розробляємо структуру Flask-додатку",
    tech: ["project planning", "ER-діаграма", "маршрути", "структура папок"],
    difficulty: 4,
  },
  {
    id: 19,
    stage: 2,
    title: "Міні-проєкт ч.2: реалізація та завершення",
    subtitle: "Дописуємо проєкт, виправляємо баги і готуємо до демонстрації",
    tech: ["debugging", "code review", "demo", "README"],
    difficulty: 4,
  },

  // ════════════════════════════════════════════════════════
  // STAGE 3 — Командний проєкт (уроки 20–24)
  // ════════════════════════════════════════════════════════
  {
    id: 20,
    stage: 3,
    title: "Фреймворк Angular: знайомство",
    subtitle: "Angular — фреймворк для фронтенду, який добре дружить з Flask API на бекенді",
    tech: ["Angular", "TypeScript", "компоненти", "HTTP client", "CORS"],
    difficulty: 5,
  },
  {
    id: 21,
    stage: 3,
    title: "Командний проєкт: старт",
    subtitle: "Розподіляємо ролі в команді, планємо архітектуру і налаштовуємо Git-репозиторій",
    tech: ["Git branches", "команда", "Trello / GitHub Issues", "Scrum"],
    difficulty: 4,
  },
  {
    id: 22,
    stage: 3,
    title: "Командний проєкт: розробка",
    subtitle: "Пишемо код командою, робимо pull requests і вирішуємо конфлікти злиття",
    tech: ["Git merge", "pull request", "code review", "командна робота"],
    difficulty: 4,
  },
  {
    id: 23,
    stage: 3,
    title: "Консультація перед захистом",
    subtitle: "Доопрацьовуємо командний проєкт і готуємо фінальну презентацію",
    tech: ["code review", "demo", "Q&A підготовка"],
    difficulty: 3,
  },
  {
    id: 24,
    stage: 3,
    title: "🎉 Презентація командного проєкту",
    subtitle: "Представляємо Flask-сайт, розповідаємо про архітектуру і труднощі — ти веб-розробник!",
    tech: ["демо", "презентація", "сертифікат", "портфоліо"],
    difficulty: 2,
  },
];
