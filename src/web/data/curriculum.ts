// ─── Structured lesson plan block ───────────────────────────────────────────

export type LessonBlock = {
  time: string;        // e.g. "00–10 хв"
  type: "soft" | "theory" | "hard" | "feedback";
  label: string;       // e.g. "Soft Skills · Ретроспектива"
  content: string;     // markdown-like plain text, newlines = paragraphs
};

export type LessonDetail = {
  goal: string;                    // one-line lesson goal
  blocks: LessonBlock[];           // 4 timed blocks
  luaScript?: string;              // full commented Lua code
  pythonScript?: string;           // full commented Python code
  teacherTips: string[];           // advice when student is stuck
  prevLesson?: string;             // short recap of prev lesson
  nextLesson?: string;             // teaser for next lesson
};

export type Lesson = {
  id: number;
  stage: 1 | 2 | 3 | 4;
  title: string;
  subtitle: string;
  tech: string[];
  difficulty: 1 | 2 | 3 | 4 | 5;
  detail?: LessonDetail;           // full content (optional, filled progressively)
};

export type Stage = {
  id: 1 | 2 | 3 | 4;
  name: string;
  emoji: string;
  color: string;
  range: string;
  description: string;
};

export const stages: Stage[] = [
  {
    id: 1,
    name: "Prototype",
    emoji: "🏗️",
    color: "#FF6B35",
    range: "Уроки 1–18",
    description: "Створюємо ландшафт, архітектуру рівнів та базові механіки. Твоя гра оживає з першого уроку!"
  },
  {
    id: 2,
    name: "Scripting Essentials",
    emoji: "⚡",
    color: "#4ECDC4",
    range: "Уроки 19–36",
    description: "Пишемо перші скрипти на Lua. Платформи зникають, пастки спрацьовують, гра стає живою!"
  },
  {
    id: 3,
    name: "Advanced Systems",
    emoji: "🚀",
    color: "#A855F7",
    range: "Уроки 37–54",
    description: "Магазини, інвентар, валюта, Remote Events. Твоя гра перетворюється на справжній проєкт!"
  },
  {
    id: 4,
    name: "Polish & Publish",
    emoji: "🌟",
    color: "#F59E0B",
    range: "Уроки 55–72",
    description: "DataStore, Game Passes, VFX-ефекти та фінальний реліз. Публікуємо гру для всього світу!"
  }
];

export const lessons: Lesson[] = [
  // ── STAGE 1: PROTOTYPE (1–18) ──────────────────────────────────────────
  {
    id: 1,
    stage: 1,
    title: "Знайомство зі Studio та ідея гри",
    subtitle: "Відкриваємо Roblox Studio, обираємо жанр та ескіз майбутньої гри",
    tech: ["Roblox Studio Interface", "Explorer Panel", "Properties Panel"],
    difficulty: 1,
    detail: {
      goal: "Учень встановлює Roblox Studio, знайомиться з інтерфейсом та приймає перше і найважливіше рішення курсу — обирає жанр і концепцію власної гри, яку розвиватиме наступні 71 урок.",
      prevLesson: undefined,
      nextLesson: "Урок 2: почнемо будувати перший рівень твоєї гри за допомогою Terrain Editor — малюємо ландшафт, пагорби, воду.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Soft Skills · Знайомство та мрії",
          content: `Почни урок не з комп'ютера, а з аркуша паперу та питання: «Якщо б ти міг зробити будь-яку гру у світі — яка це була б гра?»

Дай учневі 3 хвилини намалювати або записати ідею. Не виправляй і не обмежуй — навіть «гра де можна бути котом, що їздить на ракеті» є чудовою відправною точкою.

Після цього поясни: «Саме цю ідею ми будемо перетворювати на реальну гру протягом усього курсу. Кожен урок — це новий шматочок твого проекту.»

Познайомся з учнем: запитай ім'я, вік, у які ігри грає, чи грав уже в Roblox. Це допоможе підібрати приклади під його інтереси.

Занотуй ідею гри — вона стане «паспортом проекту» і буде зберігатися в системі.`
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Теорія · Що таке Roblox Studio і як він влаштований",
          content: `Roblox Studio — це безкоштовний редактор, в якому створюються всі ігри Roblox. Він схожий на LEGO: є готові деталі, а ти з них будуєш що хочеш.

ГОЛОВНІ ПАНЕЛІ (покажи кожну пальцем):

Explorer (зазвичай праворуч зверху) — дерево всіх об'єктів сцени. Тут живе Workspace (сцена), Players (гравці), Lighting (освітлення), ServerScriptService (скрипти).

Properties (праворуч знизу) — властивості вибраного об'єкта: розмір, колір, чи проходить крізь нього персонаж тощо.

Toolbar (зверху) — інструменти: Select, Move, Scale, Rotate. Гарячі клавіші: Q (вибір), W (рух), E (обертання), R (масштаб).

Viewport (центр) — 3D-сцена. Навігація: затисни праву кнопку миші + WASD для польоту камерою.

Output (View → Output) — консоль. Тут з'являються помилки та результати print(). Відкривай його ЗАВЖДИ.

ВАЖЛИВА КОНЦЕПЦІЯ — Place vs Game:
Place — це один рівень/карта. Game — це весь проект, який може містити кілька Place. Ми починаємо з одного Place.`
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Hard Skills · Перший запуск + структура проекту",
          content: `КРОК 1 (5 хв) — Перший запуск Studio:
Відкрий Roblox Studio → вибери шаблон Baseplate (чиста платформа).
Подивись на сцену: є сіра плита (Baseplate) і SpawnLocation (жовтий блок — місце появи гравця).
Натисни Play (або F5) — персонаж з'явиться і можна походити. Натисни Stop.

КРОК 2 (5 хв) — Організуємо Explorer:
У Workspace клікни правою → Insert Object → Model. Назви його "_GameFolder".
Це буде головна папка твоєї гри. Усі об'єкти рівня житимуть тут.
Поясни: порядок в Explorer = порядок у голові. Хороший розробник завжди організовує файли.

КРОК 3 (10 хв) — Паспорт проекту (перший скрипт!):
У ServerScriptService → Insert Script → назви "GameConfig".
Це не справжня логіка, а конфігурація — місце де зберігаємо основні налаштування гри.
Впиши код (нижче) разом з учнем, пояснюючи кожен рядок.

КРОК 4 (10 хв) — Перший об'єкт гравця у сцені:
Залежно від жанру гри учня — поклади перший тематичний об'єкт:
Obby → кольорова платформа-старт
Tycoon → земельна ділянка (велика плита)
Simulator → маленький предмет для збирання (куб)
RPG → зона початку квесту (Part з позначкою)
Зроби це разом: Insert → Part → налаштуй розмір і колір.

КРОК 5 (5 хв) — Збереження:
File → Save to Roblox → дай назву своєй грі. Перша версія збережена!`
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Фідбек · Рефлексія та паспорт проекту",
          content: `Запитай учня:
1. «Як називається твоя гра?» — нехай придумає офіційну назву прямо зараз.
2. «Яка головна ціль гравця у твоїй грі? Що він має зробити?»
3. «Назви одну річ, яку ти сьогодні дізнався про Studio, якої не знав раніше.»

Разом зафіксуйте в системі:
- Ім'я учня
- Назва гри
- Жанр (Obby / Tycoon / Simulator / RPG тощо)
- Одне речення — головна ідея гри

Похвали за перший крок. Підкресли: «Сьогодні ти вже написав свій перший скрипт і зберіг свою першу гру на Roblox. Мало хто може сказати таке після першого уроку!»

Домашнє завдання: пограй у 2–3 ігри на Roblox та запиши — що тобі сподобалось, що хочеш у своїй грі зробити краще.`
        }
      ],
      luaScript: `-- ═══════════════════════════════════════════════════════════
-- УРОК 1: GameConfig — паспорт проекту
-- Розміщення: ServerScriptService → Script (назви "GameConfig")
-- ═══════════════════════════════════════════════════════════

-- Що таке коментар?
-- Рядок що починається з "--" — це коментар.
-- Lua його ігнорує. Це нотатки для себе і вчителя.

-- ── Інформація про гру ────────────────────────────────────
-- local = "локальна змінна". Це контейнер для збереження значення.
local GAME_NAME    = "Моя перша гра"   -- назва: змінити на свою!
local GAME_VERSION = "0.1"             -- версія проекту
local AUTHOR       = "Ім'я учня"       -- твоє ім'я

-- ── Налаштування гравця ───────────────────────────────────
-- Числа можна змінювати — одразу побачиш ефект у грі
local WALK_SPEED   = 16    -- стандартна швидкість ходьби (studs/сек)
local JUMP_POWER   = 50    -- сила стрибка (стандарт = 50)
local MAX_HEALTH   = 100   -- максимальне здоров'я

-- ── Налаштування рівня ────────────────────────────────────
local MAX_PLAYERS  = 10    -- максимум гравців одночасно
local ROUND_TIME   = 300   -- тривалість раунду у секундах (300 = 5 хвилин)

-- ── Вивід у консоль при старті ───────────────────────────
-- print() показує текст у вікні Output (View → Output)
-- .. — це оператор з'єднання рядків (конкатенація)
print("═══════════════════════════════")
print("  " .. GAME_NAME .. " v" .. GAME_VERSION)
print("  Автор: " .. AUTHOR)
print("═══════════════════════════════")
print("Гра запущена! Гравців макс: " .. MAX_PLAYERS)

-- ── Застосовуємо налаштування до нових гравців ────────────
-- Players — сервіс, що управляє всіма гравцями
local Players = game:GetService("Players")

-- PlayerAdded — подія, що спрацьовує коли входить новий гравець
Players.PlayerAdded:Connect(function(player)
    print("Гравець зайшов: " .. player.Name)

    -- CharacterAdded — спрацьовує коли з'являється персонаж гравця
    player.CharacterAdded:Connect(function(character)
        -- Humanoid — об'єкт що керує рухом та здоров'ям персонажа
        local humanoid = character:WaitForChild("Humanoid")

        -- Застосовуємо наші налаштування
        humanoid.WalkSpeed  = WALK_SPEED
        humanoid.JumpPower  = JUMP_POWER
        humanoid.MaxHealth  = MAX_HEALTH
        humanoid.Health     = MAX_HEALTH

        print(player.Name .. " готовий до гри!")
    end)
end)

-- ═══════════════════════════════════════════════════════════
-- ЩО МИ ВИКОРИСТАЛИ:
--   local variable     — оголошення змінної
--   print()            — виведення тексту в Output
--   ..                 — конкатенація (з'єднання рядків)
--   game:GetService()  — отримання вбудованого сервісу
--   Players.PlayerAdded:Connect()   — підписка на подію
--   player.CharacterAdded:Connect() — підписка на подію персонажа
--   character:WaitForChild()        — безпечне очікування об'єкта
--   humanoid.WalkSpeed / JumpPower  — властивості руху
-- ═══════════════════════════════════════════════════════════`,
      teacherTips: [
        "Учень не може знайти Explorer або Properties → View у верхньому меню → постав галочки Explorer та Properties. Якщо не допомогло — Window → Reset View.",
        "Помилка \"attempt to index nil\" у Output → найчастіше WaitForChild() не знайшов об'єкт. Перевір назву: Humanoid з великої літери, без пробілів.",
        "Учень хоче відразу писати складні речі → це чудово! Скажи: «Запиши ідею — ми дійдемо до неї на уроці X». Так ти і мотивуєш, і тримаєш фокус.",
        "Учень обрав нереалістичну ідею (хочу зробити GTA) → не відмовляй. Запитай: яка одна найважливіша механіка твоєї гри? — і починай з неї. Масштаб зменшиться природньо.",
        "Studio падає або гальмує → перевір системні вимоги. Мінімум: 4GB RAM, Windows 10 або macOS 10.13. Якщо слабкий ПК — вимкни ShadowMap у Lighting → Technology → Compatibility.",
        "Учень не розуміє різницю local і global → покажи аналогію: local — це зошит у твоєму рюкзаку (тільки ти бачиш), global — дошка в класі (всі бачать). На цьому уроці завжди використовуємо local."
      ]
    }
  },
  {
    id: 2,
    stage: 1,
    title: "Перший рівень: базовий ландшафт",
    subtitle: "Малюємо острів або карту з пагорбами та рівниною за допомогою Terrain Tools",
    tech: ["Terrain Editor", "Generate", "Paint Terrain"],
    difficulty: 1,
    detail: {
      goal: "Учень створює перший ландшафт своєї гри за допомогою Terrain Editor — формує рельєф (пагорби, рівнини, вода) відповідно до обраного жанру та залишає базу для майбутніх рівнів.",
      prevLesson: "Урок 1: ми обрали жанр гри, познайомились з інтерфейсом Studio та написали перший скрипт GameConfig з налаштуваннями гравця.",
      nextLesson: "Урок 3: почнемо ставити перші Parts (платформи, стіни, об'єкти) прямо на наш ландшафт — гра набере форми!",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Soft Skills · Ретроспектива + натхнення для карти",
          content: `Запитай: «Що ти запам'ятав з минулого уроку? Як називається твоя гра?»

Дай 2 хвилини пригадати без підказок. Якщо забув — не підказуй одразу, запитай: «Де можна подивитись?» (GameConfig скрипт).

Потім: «Покажи мені в уяві — якби твоя гра була реальним місцем, як би воно виглядало? Це острів? Місто? Ліс? Космос? Підземелля?»

Нехай учень намалює схематичну карту від руки — 2 хвилини. Просто форму: де старт, де фініш, що між ними. Це буде план ландшафту на сьогодні.

Підкресли зв'язок: «Ми будемо робити саме цю карту. Не якусь загальну — а твою.»`
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Теорія · Як працює Terrain у Roblox",
          content: `Terrain — це спеціальний вбудований об'єкт у Workspace, який генерує «живий» ландшафт. На відміну від звичайних Parts, Terrain — суцільний, плавний і дуже оптимізований.

ЯК ВІДКРИТИ TERRAIN EDITOR:
Home (або Model) у верхній панелі → кнопка Terrain Editor. З'явиться бокова панель із вкладками.

ВКЛАДКИ TERRAIN EDITOR:

Create — генерація з нуля (Generate, Fill, Replace).
Edit — малювання вручну (Add, Subtract, Smooth, Flatten, Paint).
Paint — лише зміна матеріалу без зміни форми.

МАТЕРІАЛИ TERRAIN (найважливіші):
Grass — трава (зелений), SmoothPlastic — рівний пластик (сірий), Sand — пісок (жовтий), Water — вода, Rock — скеля, Snow — сніг, Asphalt — асфальт.

ОДИНИЦІ ВИМІРУ — studs:
1 stud ≈ 28 см реального світу. Персонаж Roblox = 5–6 studs заввишки. Тримай це в голові при виборі розміру карти.

ПРО BASEPLATE:
Якщо Baseplate заважає — можна видалити (Delete) і малювати Terrain з нуля. Або залишити — вона не видна під Terrain.`
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Hard Skills · Малюємо ландшафт своєї гри",
          content: `КРОК 1 (5 хв) — Швидка генерація основи:
Terrain Editor → Create → Generate.
Встанови розмір: X=512, Y=100, Z=512 (середня карта).
Biome: обери відповідно до жанру учня:
Obby → Hills або Plains (рівнини з пагорбами)
Simulator → Plains (рівна земля, зручно розставляти об'єкти)
Tycoon → Plains або Mountains (велика відкрита ділянка)
RPG → Forests або Mountains (атмосферний рельєф)
Натисни Generate. Базовий ландшафт готовий за 3 секунди.

КРОК 2 (8 хв) — Редагування форми під карту учня:
Terrain Editor → Edit → Add (пензель додає землю).
Brush Size: 20–40 studs для великих змін, 5–10 для точної роботи.
Strength: 0.3–0.5 (не роби всі зміни на максимумі — важко контролювати).
Намалюй відповідно до схематичної карти учня:
- Де старт — зроби рівну ділянку (Flatten).
- Де перешкоди — підніми пагорби (Add).
- Де фініш — зроби помітну ділянку (пагорб або відкрите поле).
Add → Subtract → Smooth — тріо для будь-якого рельєфу.

КРОК 3 (7 хв) — Додаємо воду та деталі:
Terrain Editor → Edit → Add → матеріал Water.
Намалюй річку або озеро між зонами. Вода автоматично стає прозорою та анімованою.
Smooth (згладжування) — пройдися по краях пагорбів, де рельєф виглядає нерівно.

КРОК 4 (5 хв) — Фарбуємо (Paint Terrain):
Terrain Editor → Paint → обери матеріал.
Поверх трав'яних пагорбів — Rock (скеля на вершинах).
Берег води — Sand (пісок).
Доріжку від старту до фінішу — Asphalt або SmoothPlastic.
Це суто візуально, не впливає на фізику — але гра починає виглядати «своєю».

КРОК 5 (5 хв) — Перевірка камерою гравця:
Натисни Play. Пробіжись по карті від старту до орієнтовного фінішу.
Запитай учня: «Де тобі зручно? Що заважає? Що хочеш змінити?»
Зупини гру, внеси 1–2 виправлення прямо зараз.

ВАЖЛИВО — СКРИПТ ДЛЯ ВИДАЛЕННЯ BASEPLATE (якщо заважає):
Відкрий Command Bar (View → Command Bar) і введи один рядок:`,
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Фідбек · Перший скріншот та план карти",
          content: `Зроби скріншот карти з висоти птаха (відлети камерою вгору і назад).

Запитай учня:
1. «Чи схожа карта на те, що ти намалював на початку уроку?»
2. «Що вдалося найкраще? Що хочеш переробити потім?»
3. «Якщо твій гравець стоїть на старті — що він бачить попереду?»

Підкресли прогрес: «Дві уроки тому у тебе не було нічого. Тепер у тебе є ім'я гри, перший скрипт і карта. Це вже більше, ніж мають більшість людей, які "мріють зробити гру".»

Збережи (Ctrl+S або File → Save to Roblox).

Домашнє завдання: знайди в Roblox 2–3 ігри свого жанру та сфотографуй (скріншот) їхні карти для натхнення. На наступному уроці порівняємо.`
        }
      ],
      luaScript: `-- ═══════════════════════════════════════════════════════════
-- УРОК 2: Утиліти для роботи з картою
-- Розміщення: Command Bar (View → Command Bar) — рядки виконуються
-- по одному ОДРАЗУ, або ServerScriptService → Script "MapUtils"
-- ═══════════════════════════════════════════════════════════

-- ── Швидкі команди для Command Bar (виконуй по одній) ────

-- 1) Видалити Baseplate якщо заважає:
-- workspace.Baseplate:Destroy()

-- 2) Подивитись розмір усього Terrain:
-- print(workspace.Terrain:GetExtentsSize())

-- 3) Очистити весь Terrain і почати з нуля (ОБЕРЕЖНО!):
-- workspace.Terrain:Clear()

-- ── Повноцінний скрипт — збережи в MapUtils ──────────────

-- Отримуємо Terrain через Workspace
local Terrain = workspace.Terrain

-- ── Функція: заповнити прямокутну зону матеріалом ─────────
-- Використаємо для створення рівної стартової платформи
local function createFlatZone(centerX, centerZ, sizeX, sizeZ, material, height)
    -- CFrame — позиція + орієнтація в просторі
    -- Vector3 — вектор з трьох координат (X, Y, Z)
    local position = CFrame.new(centerX, height or 0, centerZ)
    local size     = Vector3.new(sizeX, 4, sizeZ)  -- товщина 4 studs

    -- FillBlock — заповнює прямокутну область вказаним матеріалом
    -- Enum.Material — перелік доступних матеріалів
    Terrain:FillBlock(position, size, Enum.Material.SmoothPlastic)
    print("Зона створена: " .. sizeX .. "x" .. sizeZ .. " studs")
end

-- ── Функція: створити водойму ──────────────────────────────
local function createWaterArea(centerX, centerZ, radius, depth)
    -- FillCylinder — заповнює циліндричну область
    -- Параметри: CFrame (позиція), висота, радіус, матеріал
    local position = CFrame.new(centerX, -(depth / 2), centerZ)
    Terrain:FillCylinder(position, depth, radius, Enum.Material.Water)
    print("Водойма створена: радіус " .. radius .. " studs")
end

-- ── Функція: розмістити SpawnLocation у потрібній точці ───
local function setSpawnPoint(x, y, z)
    -- Шукаємо SpawnLocation у Workspace
    local spawn = workspace:FindFirstChildOfClass("SpawnLocation")

    if spawn then
        -- Переміщуємо існуючий SpawnLocation
        -- CFrame.new(x, y, z) — нова позиція
        spawn.CFrame = CFrame.new(x, y + 2, z)
        print("SpawnLocation переміщено: " .. x .. ", " .. y .. ", " .. z)
    else
        -- Якщо нема — створюємо новий
        local newSpawn = Instance.new("SpawnLocation")
        newSpawn.Size     = Vector3.new(6, 1, 6)
        newSpawn.CFrame   = CFrame.new(x, y + 1, z)
        newSpawn.Material = Enum.Material.SmoothPlastic
        newSpawn.BrickColor = BrickColor.new("Bright yellow")
        newSpawn.Anchored = true    -- прив'язуємо до місця (не падає)
        newSpawn.Parent   = workspace
        print("SpawnLocation створено!")
    end
end

-- ── Виклик функцій (налаштуй координати під свою карту) ───
-- Стартова рівна зона: X=0, Z=0, розмір 40x40, матеріал SmoothPlastic
createFlatZone(0, 0, 40, 40, Enum.Material.SmoothPlastic, 0)

-- Водойма: центр X=80, Z=0, радіус 30, глибина 10
createWaterArea(80, 0, 30, 10)

-- SpawnPoint: ставимо на стартову зону
setSpawnPoint(0, 2, 0)

-- ═══════════════════════════════════════════════════════════
-- ЩО МИ ВИКОРИСТАЛИ:
--   workspace.Terrain          — об'єкт ландшафту
--   Terrain:FillBlock()        — заповнення прямокутної зони
--   Terrain:FillCylinder()     — заповнення циліндра
--   Terrain:Clear()            — очищення ландшафту
--   CFrame.new(x, y, z)        — позиція в просторі
--   Vector3.new(x, y, z)       — 3D-вектор розміру/позиції
--   Enum.Material.Grass        — перелік матеріалів
--   Instance.new("ClassName")  — створення нового об'єкту
--   obj.Anchored = true        — прив'язка об'єкту до місця
--   workspace:FindFirstChildOfClass() — пошук об'єкта за типом
-- ═══════════════════════════════════════════════════════════`,
      teacherTips: [
        "Generate зробив некрасивий ландшафт → це нормально! Generate — це тільки основа. Поясни: «Ми будемо його редагувати. Жоден художник не малює з першого мазка — він виправляє.»",
        "Учень хоче ідеальний ландшафт і застряг на деталях → постав таймер 5 хвилин на кожен крок. Скажи: «Зараз робимо «чернетку». Красивості додамо на уроці 9–11.»",
        "Terrain зник або карта порожня після Generate → можливо розмір був 0 або від'ємний. Перевір параметри: X, Y, Z мають бути додатніми числами (512, 100, 512).",
        "Учень видалив Baseplate і персонаж падає у порожнечу → Terrain ще не покриває стартову зону. Додай Flat Terrain під SpawnLocation або поверни Baseplate через Ctrl+Z.",
        "Функція FillBlock не працює в Command Bar → Command Bar виконує код в контексті LocalScript. Спробуй через Plugin або ServerScriptService → Script.",
        "Учень хоче зробити карту 'як у Minecraft' з блоків → поясни різницю: Terrain = плавний рельєф, Parts = окремі блоки. Обидва підходи правильні. Можна комбінувати — Terrain для землі, Parts для будівель.",
        "Вода не відображається як вода (виглядає як сіра маса) → Lighting → Technology змінити на ShadowMap або Future. У режимі Compatibility вода не анімована."
      ]
    }
  },
  {
    id: 3,
    stage: 1,
    title: "Будівельні блоки: Parts та моделі",
    subtitle: "Додаємо платформи, стіни та перші об'єкти. Вчимося трансформувати Parts",
    tech: ["BasePart", "Move/Scale/Rotate", "Anchor Property"],
    difficulty: 1,
    detail: {
      goal: "Учень навчиться створювати, переміщати, масштабувати та групувати Parts — основні будівельні блоки Roblox — і побудує першу тематичну споруду або зону свого рівня.",
      prevLesson: "Урок 2: ми намалювали ландшафт за допомогою Terrain Editor. Тепер наш рівень має форму землі — час почати ставити на неї об'єкти.",
      nextLesson: "Урок 4: зробимо наші Parts красивими — застосуємо матеріали, кольори та текстури, щоб рівень мав власний стиль.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Soft Skills · Ретроспектива + архітектурне мислення",
          content: `Запитай учня: «Подивись на карту з минулого уроку. Що там є зараз? А що ще має з'явитися, щоб гравець розумів, куди йти?»

Дай 2 хвилини роздивитися свій рівень у Studio (запусти, не редагуй).

Потім: «Назви три об'єкти, які МАЮТЬ бути у твоїй грі. Наприклад, якщо це Obby — платформи. Якщо Tycoon — будівля. Якщо RPG — будинки або ворота.»

Запиши три об'єкти. Сьогодні учень зробить хоча б один з них.

Ключова думка уроку: «У реальному геймдеві є поняття "blockout" — спершу ставлять сірі блоки, щоб перевірити, чи зручно грати. Краса — потім. Ми теж починаємо з blockout.»`
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Теорія · Parts, Anchored, Union та Model",
          content: `Part — це базовий 3D-об'єкт Roblox. Схожий на LEGO-цеглинку: має розмір, колір, матеріал і фізику.

ТИПИ PARTS:
Part (кубоїд) — найчастіший. Insert → Part.
WedgePart — клин (трикутний зріз). Для похилих поверхонь.
CornerWedgePart — кутовий клин.
Cylinder — циліндр (через Part → Shape property).
TrussPart — металева решітка (для стін і сходів).
MeshPart — складна форма з файлу (для досвідчених).

НАЙВАЖЛИВІША ВЛАСТИВІСТЬ — Anchored:
Якщо Anchored = true — Part не падає під дією гравітації. ЗАВЖДИ вмикай для об'єктів рівня, інакше все впаде при запуску гри.

ТРАНСФОРМАЦІЯ (гарячі клавіші):
W — Move (переміщення). Утримуй Ctrl для точного кроку.
E — Rotate (обертання). Snap to grid (кут кроку) в Model → Rotate.
R — Scale (масштаб). Утримуй Ctrl+Shift для масштабу від центру.
F — Frame (фокус камери на вибраному об'єкті).

MODEL — це папка для групування Parts:
Виділи кілька Parts → Ctrl+G → отримаєш Model.
Model не впливає на фізику, але організовує Explorer.

UNION (об'єднання форм):
Виділи 2+ Parts → Model → Union → отримаєш одну складну форму.
Корисно для арок, дірок у стінах, нестандартних форм.`
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Hard Skills · Будуємо першу зону рівня",
          content: `КРОК 1 (5 хв) — Перша платформа вручну:
Home → Part (з'явиться куб 4x1x2 в центрі сцени).
Натисни F — камера сфокусується на ньому.
W → перемісти на ландшафт. R → змасштабуй: довжина 20, ширина 20, висота 1.
Properties → Anchored = true (ОБОВ'ЯЗКОВО).
Це буде стартова платформа.

КРОК 2 (8 хв) — Будуємо тематичний об'єкт (залежно від жанру):
Obby: 5 платформ різного розміру ланцюжком — відстань 6-8 studs між ними.
Tycoon: прямокутна огорожа з 4 довгих Parts навколо ділянки.
Simulator: стіл або полиця — 1 горизонтальна + 4 вертикальних Parts.
RPG: ворота — 2 вертикальні стовпи + 1 горизонтальна перекладина.
Принцип: ЛЕГО! Все складне — це набір простих Parts.

КРОК 3 (5 хв) — Групуємо у Model:
Виділи всі Parts своєї споруди (Ctrl+клік або виділення рамкою).
Ctrl+G → Model. Назви модель по-своєму: "StartPlatform", "Gate", "Table".
Перевір в Explorer: усі Parts тепер всередині папки Model.

КРОК 4 (7 хв) — Скрипт для автоматичного створення Parts:
ServerScriptService → Insert Script → "BuilderUtils".
Цей скрипт допоможе розміщувати однакові платформи без ручної праці.
Впиши та розбери код нижче разом з учнем.

КРОК 5 (5 хв) — Playtest:
Запусти гру. Перевір: чи стоять всі Parts на місці? Чи не падають?
Якщо щось падає — зупини гру, знайди Part без Anchored, виправ.`
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Фідбек · Blockout готовий",
          content: `Зупини Playtest. Відлети камерою вгору та зроби скріншот всього рівня.

Запитай учня:
1. «Покажи, де старт і де має бути фініш. Це зрозуміло просто з вигляду карти?»
2. «Скільки Parts ти поставив сьогодні? (перевір в Explorer — порахуйте разом)»
3. «Що зі списку трьох об'єктів ти зробив? Що залишилось на потім?»

Похвали за конкретний результат: «Ти зробив blockout! Так роблять справжні game designers на початку кожного проекту.»

Збережи гру (Ctrl+S).

Домашнє завдання: намалюй на папері детальніший план рівня — де будуть перешкоди, де будівлі, де важливі зони. Принеси на наступний урок.`
        }
      ],
      luaScript: `-- ═══════════════════════════════════════════════════════════
-- УРОК 3: BuilderUtils — утиліти для розміщення Parts
-- Розміщення: ServerScriptService → Script "BuilderUtils"
-- ═══════════════════════════════════════════════════════════

-- Instance.new() — створює новий об'єкт заданого типу
-- Перший аргумент — тип об'єкту (рядок)
-- Parent — батьківський об'єкт (де з'явиться в дереві)

-- ── Функція створення одної платформи ────────────────────
local function createPlatform(x, y, z, sizeX, sizeY, sizeZ, color)
    local part = Instance.new("Part")

    -- Розмір: Vector3 з трьох чисел (X, Y, Z)
    part.Size     = Vector3.new(sizeX, sizeY, sizeZ)

    -- Позиція через CFrame (позиція + орієнтація)
    part.CFrame   = CFrame.new(x, y, z)

    -- Anchored = true — Part не падає під дією гравітації
    part.Anchored = true

    -- BrickColor — колір через назву або RGB
    part.BrickColor = BrickColor.new(color or "Medium stone grey")

    -- Material — матеріал поверхні
    part.Material = Enum.Material.SmoothPlastic

    -- Розміщуємо в Workspace
    part.Parent = workspace

    return part  -- повертаємо Part, щоб можна було змінити далі
end

-- ── Функція: ряд платформ (для Obby) ─────────────────────
local function createPlatformRow(startX, y, z, count, gap, sizeX, sizeZ)
    -- for i = 1, count do — цикл від 1 до count
    for i = 1, count do
        -- Кожна наступна платформа зсувається на (sizeX + gap) по X
        local x = startX + (i - 1) * (sizeX + gap)
        createPlatform(x, y, z, sizeX, 1, sizeZ, "Bright blue")
    end
    print("Створено " .. count .. " платформ у ряд")
end

-- ── Функція: огорожа (прямокутник з Part) ────────────────
local function createFence(centerX, centerZ, width, depth, wallHeight)
    local walls = {
        -- { зміщення X, зміщення Z, довжина стіни, товщина }
        {0,            -depth/2,  width, 1},   -- передня
        {0,             depth/2,  width, 1},   -- задня
        {-width/2,      0,        1, depth},   -- ліва
        { width/2,      0,        1, depth},   -- права
    }

    for _, w in ipairs(walls) do
        -- ipairs() — ітерація по масиву зі збереженням порядку
        local part = createPlatform(
            centerX + w[1],
            wallHeight / 2,
            centerZ + w[2],
            w[3], wallHeight, w[4],
            "Dark stone grey"
        )
        part.Name = "FenceWall"
    end
    print("Огорожа створена: " .. width .. "x" .. depth)
end

-- ── Функція: вежа зі ступенями ────────────────────────────
local function createStaircase(startX, startY, startZ, steps)
    for i = 1, steps do
        createPlatform(
            startX,
            startY + (i - 1) * 1.2,  -- кожен сходинок вище на 1.2
            startZ + (i - 1) * 2,    -- і далі на 2 studs
            8, 1, 2,
            "Bright yellow"
        )
    end
    print("Сходи: " .. steps .. " сходинок")
end

-- ── ВИКЛИКИ (налаштуй під свій жанр) ─────────────────────

-- Для Obby: ряд із 8 платформ починаючи з X=10
createPlatformRow(10, 5, 0, 8, 4, 6, 6)

-- Для Tycoon: огорожа 60x60 studs навколо ділянки
-- createFence(0, 0, 60, 60, 4)

-- Для RPG: сходи з 6 ступенів
-- createStaircase(0, 0, 20, 6)

-- ═══════════════════════════════════════════════════════════
-- ЩО МИ ВИКОРИСТАЛИ:
--   Instance.new("Part")      — створення нового Part
--   part.Size                 — розмір (Vector3)
--   part.CFrame               — позиція і орієнтація
--   part.Anchored             — фіксація від гравітації
--   part.BrickColor           — колір
--   part.Material             — матеріал поверхні
--   part.Parent               — де живе об'єкт
--   for i = 1, n do           — числовий цикл
--   ipairs()                  — ітерація масиву
--   функції з параметрами     — повторне використання коду
-- ═══════════════════════════════════════════════════════════`,
      teacherTips: [
        "Part з'являється в центрі сцени, а не там де треба → це нормально. Move (W) і переміщуй. Підказка: в Properties можна вписати точні координати CFrame або Position.",
        "Учень не може виділити кілька Parts → утримуй Ctrl і клікай по кожному. Або виділи рамкою: клікни на порожнє місце і потягни мишу.",
        "Ctrl+G не створює Model, а щось інше → переконайся що виділені саме Parts, а не Terrain або SpawnLocation. Model не може містити Terrain.",
        "Parts падають при Playtest → хтось забув поставити Anchored = true. Порада: виділи всі Parts у своїй Model, і в Properties встанови Anchored = true одразу для всіх.",
        "Union показує помилку або не працює → Parts мають перетинатися або торкатися. Якщо вони далеко одна від одної — Union не спрацює. Перевір також: жодна з Parts не може бути CornerWedge при Union.",
        "Учень хоче зробити складну будівлю і застряг → нагадай про blockout: спочатку прості блоки для форми, деталі додамо пізніше. Краще проста функціональна гра, ніж незакінчений шедевр.",
        "Скрипт BuilderUtils виконується але нічого не з'являється → перевір Output на помилки. Можливо Parts з'явились на Y=0 і занурились у ландшафт. Збільш Y-координату у виклику функції."
      ]
    }
  },
  {
    id: 4,
    stage: 1,
    title: "Матеріали та кольори об'єктів",
    subtitle: "Робимо рівень красивим: застосовуємо матеріали, кольори та текстури",
    tech: ["Material Property", "BrickColor", "SurfaceAppearance"],
    difficulty: 1,
    detail: {
      goal: "Учень опанує систему візуального оформлення Parts: матеріали, BrickColor, Color3, SurfaceAppearance та Decal — і застосує їх для формування унікального візуального стилю своєї гри.",
      prevLesson: "Урок 3: ми побудували перші Parts і зони рівня у стилі blockout — все сіре та однакове. Тепер дамо грі власне обличчя.",
      nextLesson: "Урок 5: налаштуємо точку старту гравця — SpawnLocation та стартову зону, щоб гравець завжди з'являвся там де треба.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Soft Skills · Ретроспектива + візуальний стиль",
          content: `Запитай учня: «Якщо твоя гра — це фільм, то в якому стилі вона знята? Темний трилер, яскравий мультфільм, реалістична пригода?»

Покажи 3 приклади на YouTube чи в Roblox (30 секунд кожен):
- Яскравий obby з неоновими кольорами
- Реалістичний survival із деревом та камінням
- Мультяшний simulator з пастельними кольорами

Нехай учень обере найближчий до своєї ідеї стиль.

Потім запитай: «Назви 3 кольори, які точно мають бути у твоїй грі.» Це стане кольоровою палітрою — ми будемо її дотримуватись весь урок.

Підкресли: «Гравці підсвідомо оцінюють гру за кольорами та стилем за перші 3 секунди. Гарне оформлення — це теж частина геймдизайну.»`
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Теорія · BrickColor, Color3, Material, SurfaceAppearance",
          content: `У Roblox є три рівні візуального оформлення Part:

РІВЕНЬ 1 — BrickColor (базовий):
137 фіксованих кольорів по іменах: "Bright red", "Bright blue", "Black" тощо.
В Properties → BrickColor — клік відкриває палітру.
Швидко, але обмежено.

РІВЕНЬ 2 — Color3 (точний):
Будь-який RGB колір (0–255 для кожного каналу, або 0–1 в Lua).
В Properties → Color — клік відкриває color picker.
У Lua: Color3.fromRGB(255, 100, 50) або Color3.new(1, 0.39, 0.2).

РІВЕНЬ 3 — Material (матеріал поверхні):
SmoothPlastic — гладкий пластик (за замовчуванням).
Wood — дерево з текстурою.
Brick — цегла.
Metal — метал із блиском.
Neon — світиться! Ідеально для sci-fi та ефектів.
ForceField — захисне поле (напівпрозоре).
Glass — скло (прозоре, потребує Transparency).

РІВЕНЬ 4 — SurfaceAppearance (просунутий):
Дочірній об'єкт Part із власними текстурами: ColorMap, NormalMap, RoughnessMap.
Insert Object → SurfaceAppearance → завантаж Asset ID текстури.
Ресурс: free textures на roblox.com/develop/library.

TRANSPARENCY:
Від 0 (непрозорий) до 1 (невидимий). 0.5 — напівпрозорий.
Використовується для скла, привидів, ефектів.

REFLECTANCE:
Від 0 до 1. Дзеркальність поверхні. Метал + Reflectance=0.5 = дзеркало.`
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Hard Skills · Стилізуємо рівень + Decal та SurfaceAppearance",
          content: `КРОК 1 (5 хв) — Кольорова палітра вручну:
Виділи StartPlatform або стартову зону.
Properties → Color → встанови перший колір з палітри учня.
Поміняй Material → SmoothPlastic або Wood.
Повтори для 3-4 ключових Parts, застосовуючи обрану палітру.

КРОК 2 (5 хв) — Neon-акцент:
Створи 1 тонку Part (розмір 20 x 0.2 x 20) прямо на StartPlatform.
Material → Neon. Color → яскравий колір акценту.
Це буде світна рамка/лінія — характерний елемент стилю.

КРОК 3 (8 хв) — Decal (зображення на поверхні):
Обери будь-яку велику Part (стіну, підлогу).
Правою кнопкою → Insert Object → Decal.
У Properties → Texture → вкажи Asset ID.
Безкоштовні Decals: roblox.com → Develop → Library → Decals.
Рекомендовані для уроку: трава, дерево, металева сітка.

КРОК 4 (7 хв) — Скрипт стилізації (нижче):
ServerScriptService → Script "StyleManager".
Скрипт автоматично фарбує всі Parts у Workspace за правилами.
Розбери кожну функцію разом з учнем.

КРОК 5 (5 хв) — Порівняльний Playtest:
Зроби скріншот ДО та ПІСЛЯ стилізації (можна в Studio, не запускаючи гру).
Порівняйте: «Що змінилось? Відчуваєш різницю?»`
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Фідбек · Перший візуальний стиль",
          content: `Запитай учня:
1. «Опиши свою гру трьома прикметниками, дивлячись на неї зараз.»
2. «Чи відповідають кольори обраному стилю (темний/яскравий/реалістичний)?»
3. «Яку одну деталь оформлення хочеш покращити наступного разу?»

Зафіксуй обрану кольорову палітру — вона знадобиться на всіх наступних уроках для нових об'єктів.

Важлива думка: «У великих студіях є цілий відділ Art Direction, що слідкує за єдиним стилем гри. Ти сьогодні сам виступив у цій ролі.»

Збережи гру. Домашнє завдання: знайди в інтернеті 3 гри або фільми зі схожою колірною палітрою — принеси скріншоти як referenceboard.`
        }
      ],
      luaScript: `-- ═══════════════════════════════════════════════════════════
-- УРОК 4: StyleManager — автоматична стилізація об'єктів
-- Розміщення: ServerScriptService → Script "StyleManager"
-- ═══════════════════════════════════════════════════════════

-- ── Кольорова палітра гри (змінюй під свій стиль) ────────
local PALETTE = {
    primary   = Color3.fromRGB(30,  120, 255),  -- основний: синій
    secondary = Color3.fromRGB(255, 200,  30),  -- другорядний: жовтий
    accent    = Color3.fromRGB(255,  60,  80),  -- акцент: червоний
    neutral   = Color3.fromRGB(60,   60,  70),  -- нейтральний: темно-сірий
    ground    = Color3.fromRGB(80,  160,  60),  -- земля: зелений
}

-- ── Правила стилізації по іменах Parts ───────────────────
-- Якщо назва Part містить ключове слово → застосовуємо стиль
local STYLE_RULES = {
    { keyword = "Platform",  color = PALETTE.primary,   material = Enum.Material.SmoothPlastic },
    { keyword = "Wall",      color = PALETTE.neutral,   material = Enum.Material.Brick          },
    { keyword = "Floor",     color = PALETTE.ground,    material = Enum.Material.Grass          },
    { keyword = "Danger",    color = PALETTE.accent,    material = Enum.Material.Neon            },
    { keyword = "Gate",      color = PALETTE.secondary, material = Enum.Material.Metal           },
    { keyword = "Fence",     color = PALETTE.neutral,   material = Enum.Material.Metal           },
}

-- ── Функція: перевірити чи рядок містить підрядок ─────────
-- string.find() повертає позицію або nil
local function contains(str, keyword)
    -- string.lower() — переводимо в нижній регістр для порівняння
    return string.find(string.lower(str), string.lower(keyword)) ~= nil
end

-- ── Функція: застосувати стиль до одного Part ─────────────
local function stylePartByName(part)
    if not part:IsA("BasePart") then return end  -- тільки для Parts

    for _, rule in ipairs(STYLE_RULES) do
        if contains(part.Name, rule.keyword) then
            part.Color    = rule.color
            part.Material = rule.material
            return  -- знайшли правило — виходимо з циклу
        end
    end
end

-- ── Функція: пройти по всіх нащадках об'єкта ─────────────
local function styleAllDescendants(parent)
    local count = 0

    -- :GetDescendants() — повертає таблицю ВСІХ нащадків
    for _, obj in ipairs(parent:GetDescendants()) do
        if obj:IsA("BasePart") then
            stylePartByName(obj)
            count = count + 1
        end
    end

    print("StyleManager: оброблено " .. count .. " Parts")
end

-- ── Функція: зробити Part прозорим/напівпрозорим ─────────
local function setTransparency(partName, value)
    local part = workspace:FindFirstChild(partName, true)  -- true = шукати рекурсивно
    if part and part:IsA("BasePart") then
        part.Transparency = value
        print("Transparency встановлено для: " .. partName)
    else
        warn("Part не знайдено: " .. partName)  -- warn() = жовте попередження в Output
    end
end

-- ── Функція: додати Neon-підсвітку до Part ────────────────
local function addNeonOutline(part, color, thickness)
    -- Створюємо SelectionBox — візуальну рамку навколо Part
    local box = Instance.new("SelectionBox")
    box.Adornee    = part           -- до якого Part прив'язана рамка
    box.Color3     = color          -- колір рамки
    box.LineThickness = thickness or 0.05
    box.Parent     = workspace
    return box
end

-- ── ВИКЛИКИ ───────────────────────────────────────────────

-- Стилізуємо всі Parts у Workspace за правилами
styleAllDescendants(workspace)

-- Приклад: зробити підлогу напівпрозорою (0.3 = 30% прозорість)
-- setTransparency("FloorBase", 0.3)

-- Приклад: додати неонову рамку до стартової платформи
-- local startPlatform = workspace:FindFirstChild("StartPlatform", true)
-- if startPlatform then
--     addNeonOutline(startPlatform, PALETTE.accent, 0.08)
-- end

-- ── Підписуємось на появу нових об'єктів ─────────────────
-- DescendantAdded — подія коли в Workspace з'являється новий об'єкт
workspace.DescendantAdded:Connect(function(obj)
    if obj:IsA("BasePart") then
        task.wait()  -- невелика затримка щоб Name встигло встановитись
        stylePartByName(obj)
    end
end)

-- ═══════════════════════════════════════════════════════════
-- ЩО МИ ВИКОРИСТАЛИ:
--   Color3.fromRGB(r, g, b)     — колір через RGB значення (0-255)
--   Enum.Material.SmoothPlastic — матеріал через Enum
--   part.Color                  — встановлення кольору
--   part.Material               — встановлення матеріалу
--   part.Transparency           — прозорість (0-1)
--   part:IsA("BasePart")        — перевірка типу об'єкта
--   string.find()               — пошук підрядка
--   string.lower()              — переведення в нижній регістр
--   parent:GetDescendants()     — всі нащадки об'єкта
--   workspace:FindFirstChild()  — пошук об'єкта за іменем
--   Instance.new("SelectionBox")— спеціальний візуальний об'єкт
--   workspace.DescendantAdded   — подія появи нового об'єкта
--   warn()                      — жовте попередження в Output
-- ═══════════════════════════════════════════════════════════`,
      teacherTips: [
        "Neon матеріал не світиться → переконайся що в Lighting → Technology стоїть ShadowMap або Future. У Compatibility Neon виглядає як звичайний кольоровий Part.",
        "Color3.fromRGB видає помилку → найчастіша причина: значення більше 255. RGB = 0-255. Якщо учень хоче скопіювати HEX-колір з інтернету, використай онлайн конвертер HEX to RGB.",
        "StyleManager стилізував не ті Parts → правило спрацьовує за substring у Name. Якщо Part має ім'я Part (стандартне) — жодне правило не спрацює. Перейменуй Parts: подвійний клік на імені в Explorer.",
        "Decal розтягнутий або виглядає погано → в Properties Decal є Face (яка грань), ZIndex (шар). Також можна змінити Transparency Decal незалежно від Part.",
        "Учень хоче завантажити власне зображення → поясни: безкоштовно можна завантажувати зображення через Asset Manager в Studio. Модерація займає до 24 годин. Поки що використовуємо ID з Library.",
        "GetDescendants повертає забагато об'єктів і гальмує → додай лічильник і виводь в print кожні 50 об'єктів. Якщо рівень справді великий — обмеж стилізацію конкретною Model замість усього workspace."
      ]
    }
  },
  {
    id: 5,
    stage: 1,
    title: "Spawn та точка старту",
    subtitle: "Встановлюємо точку появи гравця та налаштовуємо стартову зону",
    tech: ["SpawnLocation", "TeamColor", "Neutral Property"],
    difficulty: 1,
    detail: {
      goal: "Учень налаштує SpawnLocation — місце появи гравця, створить стартову зону з підказками, та напише скрипт що вітає нового гравця і телепортує його на правильну стартову позицію.",
      prevLesson: "Урок 4: ми оформили рівень кольорами та матеріалами. Тепер настав час зробити так, щоб гравець з'являвся в правильному місці і розумів, що йому робити.",
      nextLesson: "Урок 6: розплануємо повну архітектуру рівня — зони, маршрут гравця від старту до фінішу, і розставимо перші перешкоди.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Soft Skills · Ретроспектива + UX-мислення",
          content: `Запитай учня: «Коли ти заходиш у нову гру в Roblox — перші 10 секунд що ти робиш? Куди дивишся?»

Дай 2 хвилини обговорити. Типові відповіді: «Озираюсь навколо», «Шукаю куди йти», «Читаю підказки».

Введи поняття UX (User Experience): «UX — це те, як гравець почувається коли грає. Хороший UX: гравець одразу розуміє що робити. Поганий UX: гравець губиться і виходить.»

Запитай: «Якщо твій гравець з'явиться зараз у грі — він зрозуміє куди йти? Є якийсь знак, стрілка, ворота?»

Сьогодні ми вирішимо цю проблему: зробимо стартову зону так, щоб гравець одразу розумів напрямок руху.`
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Теорія · SpawnLocation, Teams та RespawnLocation",
          content: `SpawnLocation — спеціальний об'єкт Roblox, що визначає де гравець з'являється при вході або після смерті.

ВЛАСТИВОСТІ SpawnLocation:
Neutral (true/false) — якщо true, на цьому спавні може з'явитись гравець будь-якої команди. Якщо false — тільки члени команди TeamColor.
TeamColor — до якої команди належить цей спавн (для мультиплеєра).
Duration — час захисту від шкоди після появи (в секундах). За замовчуванням 10 с.
AllowTeamChangeOnTouch — якщо торкнутись, гравець перейде до цієї команди.

ДЕ ЖИВЕ SpawnLocation:
Завжди в Workspace. Може бути кілька SpawnLocation — гравець з'являється на випадковому або прив'язаному до команди.

RESPAWNLOCATION (Player):
Можна програмно задати де саме гравець з'явиться після смерті:
player.RespawnLocation = spawnObject

HUMANOIDROOTPART:
Це невидима частина персонажа — його центр. Щоб телепортувати гравця:
character.HumanoidRootPart.CFrame = CFrame.new(x, y, z)

СТАРТОВА ЗОНА — що в ній має бути:
1. SpawnLocation (жовтий блок).
2. Візуальний напрямок: стрілка, ворота або стіна позаду.
3. Підказка: TextLabel або Part з назвою.
4. Захисна зона: гравець не повинен одразу потрапити під небезпеку.`
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Hard Skills · Стартова зона + скрипт вітання",
          content: `КРОК 1 (5 хв) — Налаштовуємо SpawnLocation:
Знайди SpawnLocation в Explorer (або Home → SpawnLocation для нового).
Розміщуємо на стартовій платформі: перетягни у бажане місце.
Properties: Neutral = true, Duration = 10 (10 секунд захисту).
Переконайся: SpawnLocation знаходиться НАД платформою, не всередині.

КРОК 2 (8 хв) — Стартова зона:
Побудуй стартову зону навколо SpawnLocation:
- Широка платформа (розмір 20x1x20) під SpawnLocation.
- 2 невисокі стіни (4x3x1) позаду — гравець не побіжить назад.
- Велика стрілка-вказівник: Part з Decal зі стрілкою або 2 Parts у формі стрілки.
Alternatively для кожного жанру:
Obby → яскравий стартовий блок, стрілка вперед.
Tycoon → ворота на вхід у ділянку.
RPG → кам'яна арка або телепорт-портал.

КРОК 3 (5 хв) — BillboardGui підказка:
Правою кнопкою на SpawnLocation → Insert Object → BillboardGui.
В BillboardGui → Insert Object → TextLabel.
TextLabel → Text = «СТАРТ! Йди вперед!»
TextLabel → TextColor3 = білий, BackgroundTransparency = 1.
BillboardGui → Size = {0, 200, 0, 50}, StudsOffset = {0, 4, 0}.

КРОК 4 (7 хв) — Скрипт вітання та спавну:
ServerScriptService → Script "SpawnManager".
Скрипт вітає гравця в чаті та переміщує на правильну позицію.
Впиши код нижче разом з учнем.

КРОК 5 (5 хв) — Тест спавну:
Натисни Play. Перевір: де з'явився персонаж? Чи бачить він стрілку?
Чи є повідомлення у чаті? Обери з учнем — все правильно чи треба виправити.`
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Фідбек · Перший повноцінний старт гри",
          content: `Запусти Playtest і дай учневі 3 хвилини пограти самостійно без підказок.

Після — запитай:
1. «Якби ти вперше зайшов у цю гру — зрозумів би одразу куди йти?»
2. «Що тебе відволікало або заважало?»
3. «Що б ти змінив у стартовій зоні, якби був гравцем?»

Поясни: «Тест від першої особи — найкращий спосіб знайти UX-проблеми. Навіть великі студії роблять так само, тільки з незнайомими людьми.»

Збережи гру. Список прогресу:
Урок 1: ідея і структура. Урок 2: карта. Урок 3: об'єкти. Урок 4: стиль. Урок 5: старт гравця.
«П'ять уроків — і у тебе вже є справжня заготовка гри!»

Домашнє завдання: спробуй пройти свою гру 3 рази підряд і запиши — що дратує, що подобається.`
        }
      ],
      luaScript: `-- ═══════════════════════════════════════════════════════════
-- УРОК 5: SpawnManager — керування стартом гравця
-- Розміщення: ServerScriptService → Script "SpawnManager"
-- ═══════════════════════════════════════════════════════════

local Players      = game:GetService("Players")
local StarterGui   = game:GetService("StarterGui")  -- GUI інтерфейс

-- ── Налаштування старту ───────────────────────────────────
local SPAWN_CONFIG = {
    welcomeMessage = "Ласкаво просимо до гри!",  -- повідомлення у чаті
    spawnHeight    = 3,    -- висота над SpawnLocation (studs)
    protectTime    = 5,    -- секунди захисту після спавну (власна логіка)
    showTimer      = true, -- показувати зворотній відлік захисту
}

-- ── Знаходимо SpawnLocation у Workspace ──────────────────
-- :FindFirstChildOfClass() — шукає перший об'єкт заданого класу
local spawnLocation = workspace:FindFirstChildOfClass("SpawnLocation")

if not spawnLocation then
    warn("SpawnManager: SpawnLocation не знайдено у Workspace!")
end

-- ── Функція: відправити повідомлення у чат ────────────────
local function sendChatMessage(player, message)
    -- game:GetService("Chat") — сервіс чату
    local chatService = game:GetService("Chat")
    chatService:Chat(player.Character and player.Character:FindFirstChild("Head"),
                     message, Enum.ChatColor.Blue)
end

-- ── Функція: телепортувати гравця на стартову позицію ─────
local function teleportToSpawn(character, spawnCFrame)
    -- WaitForChild — чекаємо поки HumanoidRootPart завантажиться
    local rootPart = character:WaitForChild("HumanoidRootPart")
    local humanoid = character:WaitForChild("Humanoid")

    -- Невелика затримка перед телепортацією (0.1 сек)
    task.wait(0.1)

    -- Піднімаємо на SPAWN_CONFIG.spawnHeight над точкою спавну
    local spawnPos = spawnCFrame.Position + Vector3.new(0, SPAWN_CONFIG.spawnHeight, 0)
    rootPart.CFrame = CFrame.new(spawnPos)

    print("Гравець телепортований на старт: " .. tostring(spawnPos))
end

-- ── Функція: тимчасовий захист від шкоди ─────────────────
local function applySpawnProtection(character, duration)
    local humanoid = character:WaitForChild("Humanoid")

    -- ForceField — захисне поле (невидимий до удару)
    local forceField = Instance.new("ForceField")
    forceField.Visible = true   -- видиме поле під час захисту
    forceField.Parent  = character

    print("Захист активовано на " .. duration .. " секунд")

    -- Через duration секунд прибираємо захист
    task.delay(duration, function()
        if forceField and forceField.Parent then
            forceField:Destroy()
            print("Захист знятий для: " .. character.Name)
        end
    end)
end

-- ── Головна логіка: обробка входу гравця ─────────────────
Players.PlayerAdded:Connect(function(player)
    print("Гравець приєднався: " .. player.Name)

    -- CharacterAdded — спрацьовує кожен раз коли персонаж спавниться
    -- (при вході і після кожної смерті)
    player.CharacterAdded:Connect(function(character)
        task.wait(0.5)  -- чекаємо поки персонаж повністю завантажиться

        -- Телепортуємо на SpawnLocation (якщо знайдено)
        if spawnLocation then
            teleportToSpawn(character, spawnLocation.CFrame)
        end

        -- Активуємо захист від шкоди на SPAWN_CONFIG.protectTime секунд
        applySpawnProtection(character, SPAWN_CONFIG.protectTime)

        -- Відправляємо повідомлення у чат
        -- task.delay — виконати через X секунд без зупинки скрипта
        task.delay(1, function()
            sendChatMessage(player, SPAWN_CONFIG.welcomeMessage)
        end)
    end)
end)

-- ── Обробка виходу гравця ─────────────────────────────────
Players.PlayerRemoving:Connect(function(player)
    print("Гравець вийшов: " .. player.Name)
    -- Тут можна додати збереження прогресу (вивчимо на уроці 55-57)
end)

-- ═══════════════════════════════════════════════════════════
-- ЩО МИ ВИКОРИСТАЛИ:
--   Players.PlayerAdded:Connect()    — подія входу гравця
--   Players.PlayerRemoving:Connect() — подія виходу гравця
--   player.CharacterAdded:Connect()  — подія спавну персонажа
--   character:WaitForChild()         — безпечне очікування
--   HumanoidRootPart.CFrame          — позиція персонажа
--   CFrame.new(position)             — нова позиція
--   Vector3.new(x, y, z)             — вектор зміщення
--   Instance.new("ForceField")       — захисне поле
--   forceField:Destroy()             — видалення об'єкта
--   task.wait(seconds)               — пауза в секундах
--   task.delay(seconds, function)    — відкладений виклик
--   game:GetService("Chat")          — сервіс чату
--   print() / warn()                 — виведення в Output
-- ═══════════════════════════════════════════════════════════`,
      teacherTips: [
        "Гравець з'являється під підлогою або у повітрі → SpawnLocation або над поверхнею (потрібно), або занурений у Terrain. Переміщуй SpawnLocation: його нижня грань має торкатися платформи, не занурюватись.",
        "CharacterAdded не спрацьовує → переконайся що підписка йде через PlayerAdded → CharacterAdded. Якщо підписатись тільки на CharacterAdded без PlayerAdded — перший спавн може пропуститись бо подія вже відбулась.",
        "ForceField не знімається → task.delay виконується асинхронно. Якщо гравець вийшов до закінчення затримки, character може бути nil. Додай перевірку: if character and character.Parent then перед Destroy.",
        "BillboardGui не видно → перевір StudsOffset (має підіймати текст над Part), і переконайся що Size встановлено (наприклад UDim2.new(0, 200, 0, 50)). AlwaysOnTop = true зробить текст видимим крізь стіни.",
        "Учень хоче зробити кілька точок спавну для різних команд → чудова ідея для уроку 47 (Multiplayer). Зараз поясни що TeamColor = Bright red прив'язує SpawnLocation до команди Red, і тільки члени цієї команди спавняться там.",
        "sendChatMessage не виводить нічого → Chat:Chat() потребує Head гравця. Якщо персонаж ще не завантажений (Head = nil), нічого не виведеться. Перевір через task.wait(1) перед викликом або використай game:GetService('Chat'):Chat() з іншими параметрами."
      ]
    }
  },
  {
    id: 6,
    stage: 1,
    title: "Архітектура рівня: зони та шляхи",
    subtitle: "Планування маршруту гравця: start → middle → finish з різними зонами",
    tech: ["Model grouping", "Folder in Explorer", "WorkSpace structure"],
    difficulty: 2,
    detail: {
      goal: "Учень спроектує повну архітектуру рівня своєї гри: розіб'є простір на зони (старт, середина, фініш), організує Explorer за допомогою Folder та Model, і напише скрипт-менеджер зон який відслідковує де знаходиться гравець.",
      prevLesson: "Урок 5: ми налаштували SpawnLocation і стартову зону. Тепер нам треба розпланувати весь рівень — де буде середина, де фініш, і як гравець через це все пройде.",
      nextLesson: "Урок 7: маючи готову архітектуру, почнемо ставити реальні перешкоди — платформи-стрибки різної висоти та складності.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Soft Skills · Ретроспектива + level design мислення",
          content: `Запитай учня: «Згадай три гри, де рівні здавались справді цікавими. Чому? Що там було особливого?»

Дай 2 хвилини. Потім поясни концепцію драматичної дуги рівня:
Старт — гравець освоюється, все легко.
Середина — складність зростає, з'являються перешкоди.
Кульмінація — найважче місце, фінальний виклик.
Фініш — нагорода, полегшення, відчуття перемоги.

Запитай учня: «Якщо розбити твій рівень на три частини — що відбувається в кожній? Де найважче місце?»

Нехай відповість у 2-3 реченнях. Це буде основою для роботи сьогодні.

Ключова думка: «Рівень — це не просто карта. Це маршрут емоцій гравця. Ти режисер цього маршруту.»`
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Теорія · Folder, Model, WorkSpace structure та Zone-система",
          content: `Чистий Explorer = чистий код = менше багів. Це правило справжніх розробників.

СТРУКТУРА WORKSPACE (рекомендована):
Workspace/
  _Zones/
    Zone_Start/      — стартова зона
    Zone_Middle/     — середня зона
    Zone_End/        — фінальна зона
  _Environment/      — декорації, природа
  _Effects/          — частинки, звуки
  _Systems/          — невидимі trigger-зони

FOLDER vs MODEL:
Folder — просто контейнер для організації. Немає власної позиції, не рендериться.
Model — контейнер для 3D-об'єктів. Має PrimaryPart (опорний Part), можна переміщувати як єдине ціле через :SetPrimaryPartCFrame().

КОЛИ ВИКОРИСТОВУВАТИ:
Folder — для логічних груп: зони, категорії об'єктів.
Model — для фізичних об'єктів що рухаються разом: будинок, ворота, персонаж.

ZONE TRIGGER (невидима зона-тригер):
Part → CanCollide = false, Transparency = 1.
Touched:Connect() — спрацьовує коли гравець заходить у зону.
Використовується для зміни музики, показу підказок, телепортації.

NAMING CONVENTION (домовленість про назви):
_PrivateName — нижнє підкреслення означає системний об'єкт.
ZoneName_Type — зона та її тип.
Завжди використовуй PascalCase або snake_case — але дотримуйся одного стилю.`
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Hard Skills · Будуємо структуру рівня + Zone Manager",
          content: `КРОК 1 (5 хв) — Організуємо Explorer:
У Workspace: правою кнопкою → Insert Object → Folder. Назви "_Zones".
Всередині _Zones: ще 3 Folder: "Zone_Start", "Zone_Middle", "Zone_End".
Перетягни всі наявні Parts у відповідні зони через Explorer.
Додатково: Folder "_Environment" для декорацій, "_Systems" для невидимих тригерів.

КРОК 2 (8 хв) — Будуємо три зони рівня:
Zone_Start: стартова платформа вже є — переконайся що вона тут.
Zone_Middle: добудуй середню частину рівня. Залежно від жанру:
Obby → 5-7 нових платформ зі зростаючою відстанню між ними.
Tycoon → зона виробництва (кілька машин-заглушок).
Simulator → поле для збирання ресурсів (6-8 кольорових кубів).
RPG → дорога з NPC-заглушками (Parts зі шляпами).
Zone_End: позначи вихідну зону — великий яскравий Part або арка.

КРОК 3 (5 хв) — Trigger-зони між секціями:
В _Systems: створи 3 Part-тригери (CanCollide=false, Transparency=0.5):
"Trigger_EnterMiddle" — межа між Start та Middle.
"Trigger_EnterEnd" — межа між Middle та End.
"Trigger_Finish" — зона фінішу.
Зроби їх напівпрозорими (Transparency=0.5) поки ми не підключили скрипт.

КРОК 4 (7 хв) — ZoneManager скрипт:
ServerScriptService → Script "ZoneManager".
Скрипт відслідковує в якій зоні знаходиться кожен гравець.
Впиши та розбери код нижче.

КРОК 5 (5 хв) — Тест та перегляд:
Play → пробіжись по всьому рівню. Перевір: чи видно повідомлення в Output коли перетинаєш тригери?
Зроби скріншот повного рівня зверху — ми бачимо всі три зони.`
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Фідбек · Рівень як маршрут",
          content: `Відкрий Explorer і покажи учневі структуру.

Запитай:
1. «Тепер, дивлячись на Explorer, ти розумієш де що знаходиться? Чи стало краще ніж було?»
2. «Якщо я попрошу тебе знайти стартову платформу — скільки секунд це займе?»
3. «Де на твоєму рівні зараз найважча точка? Де найлегша?»

Обговори баланс складності: часто початківці роблять рівні або занадто легкими або нестерпно важкими. Гарний рівень = складність зростає поступово, є відчуття прогресу.

Збережи гру. Ключовий результат сьогодні: Explorer виглядає як документ, а не звалище об'єктів.

Домашнє завдання: намалюй блок-схему рівня — прямокутники для зон, стрілки для переходів. Як у схемах метро.`
        }
      ],
      luaScript: `-- ═══════════════════════════════════════════════════════════
-- УРОК 6: ZoneManager — система відслідковування зон
-- Розміщення: ServerScriptService → Script "ZoneManager"
-- ═══════════════════════════════════════════════════════════

local Players = game:GetService("Players")

-- ── Налаштування зон ──────────────────────────────────────
-- Словник: ім'я тригера → назва зони для відображення
local ZONE_NAMES = {
    ["Trigger_EnterMiddle"] = "Середня зона",
    ["Trigger_EnterEnd"]    = "Фінальна зона",
    ["Trigger_Finish"]      = "ФІНІШ!",
}

-- ── Стан гравців: де зараз кожен ─────────────────────────
-- Словник: player.Name → назва поточної зони
local playerZones = {}

-- ── Функція: отримати персонажа з торкнутого об'єкта ─────
-- Коли Part торкається тригера, part може бути HumanoidRootPart,
-- Leg, Arm тощо. Нам треба знайти персонажа (Model).
local function getPlayerFromPart(part)
    -- :FindFirstAncestorOfClass() — шукаємо батька заданого класу
    local character = part:FindFirstAncestorOfClass("Model")
    if not character then return nil end

    -- GetPlayerFromCharacter() — знаходимо гравця за персонажем
    return Players:GetPlayerFromCharacter(character)
end

-- ── Функція: підключити тригер ────────────────────────────
local function setupTrigger(triggerPart, zoneName)
    -- Переконуємось що Part не блокує рух
    triggerPart.CanCollide  = false
    triggerPart.Transparency = 0.8  -- майже невидимий

    -- Підписуємось на подію торкання
    triggerPart.Touched:Connect(function(hit)
        local player = getPlayerFromPart(hit)
        if not player then return end  -- торкнувся не гравець — ігноруємо

        -- Перевіряємо чи змінилась зона (уникаємо спам-повідомлень)
        if playerZones[player.Name] == zoneName then return end

        -- Оновлюємо стан
        playerZones[player.Name] = zoneName

        -- Виводимо повідомлення
        print(player.Name .. " увійшов у зону: " .. zoneName)

        -- Якщо це фініш — спеціальна реакція
        if zoneName == "ФІНІШ!" then
            onPlayerFinish(player)
        end
    end)
end

-- ── Функція: що відбувається коли гравець досяг фінішу ────
function onPlayerFinish(player)
    print("===================================")
    print(player.Name .. " пройшов рівень!")
    print("===================================")
    -- Тут пізніше додамо нагороди, збереження рекорду тощо
end

-- ── Ініціалізація: знаходимо всі тригери і підключаємо ───
local systemsFolder = workspace:FindFirstChild("_Systems")

if systemsFolder then
    -- :GetChildren() — таблиця прямих нащадків (не рекурсивно)
    for _, child in ipairs(systemsFolder:GetChildren()) do
        if child:IsA("BasePart") then
            local zoneName = ZONE_NAMES[child.Name]
            if zoneName then
                setupTrigger(child, zoneName)
                print("Тригер підключено: " .. child.Name .. " -> " .. zoneName)
            end
        end
    end
else
    warn("ZoneManager: папка _Systems не знайдена у Workspace")
end

-- ── Очищення стану при виході гравця ─────────────────────
Players.PlayerRemoving:Connect(function(player)
    playerZones[player.Name] = nil  -- nil = видалити ключ зі словника
    print("Стан гравця очищено: " .. player.Name)
end)

-- ── Публічна функція: дізнатись зону гравця ───────────────
-- Інші скрипти можуть використовувати це через ModuleScript (урок 53)
local function getPlayerZone(player)
    return playerZones[player.Name] or "Стартова зона"
end

-- ── Тест: показати зони всіх гравців кожні 30 секунд ─────
task.spawn(function()
    while true do
        task.wait(30)
        local count = 0
        for name, zone in pairs(playerZones) do
            print(name .. " знаходиться у: " .. zone)
            count = count + 1
        end
        if count == 0 then
            print("ZoneManager: наразі немає активних гравців")
        end
    end
end)

-- ═══════════════════════════════════════════════════════════
-- ЩО МИ ВИКОРИСТАЛИ:
--   part:FindFirstAncestorOfClass()     — пошук батька за класом
--   Players:GetPlayerFromCharacter()    — гравець з персонажа
--   triggerPart.Touched:Connect()       — подія торкання
--   playerZones = {}                    — словник для стану
--   playerZones[key] = nil              — видалення з словника
--   part:GetChildren()                  — прямі нащадки
--   task.spawn(function)                — запуск у паралельному потоці
--   pairs()                             — ітерація словника
--   Players.PlayerRemoving              — подія виходу гравця
-- ═══════════════════════════════════════════════════════════`,
      teacherTips: [
        "Тригер спрацьовує по кілька разів при одному перетині → це нормально для Touched — він спрацьовує на кожен Part персонажа (ноги, руки тощо). Ми це вирішили перевіркою playerZones[player.Name] == zoneName — якщо зона та сама, ігноруємо.",
        "Trigger_EnterMiddle не знайдено в Output → перевір що Part знаходиться саме в _Systems (а не в _Zones або просто в Workspace). GetChildren() шукає тільки прямих нащадків.",
        "Учень переплутав Folder і Model → проведи аналогію: Folder = папка на комп'ютері (просто контейнер), Model = zip-архів (можна рухати як одне). Folder не має CFrame, Model має через PrimaryPart.",
        "GetDescendants vs GetChildren — учень не розуміє різницю → GetChildren() = тільки прямі діти (глибина 1). GetDescendants() = всі нащадки рекурсивно (глибина необмежена). Покажи на прикладі в Explorer.",
        "task.spawn не зупиняє скрипт → поясни: task.spawn запускає функцію паралельно. Скрипт не чекає поки цикл while закінчиться (він нескінченний), а виконується далі.",
        "Учень хоче зробити більше 3 зон → чудово! Просто додай більше записів у ZONE_NAMES і відповідні тригери у _Systems. Система розрахована на будь-яку кількість зон."
      ]
    }
  },
  {
    id: 7,
    stage: 1,
    title: "Перешкоди: перші платформи-стрибки",
    subtitle: "Будуємо платформи для стрибків різної висоти та відстані",
    tech: ["BasePart sizing", "Collision", "CanCollide Property"],
    difficulty: 2,
    detail: {
      goal: "Учень навчиться проектувати та розміщувати платформи-перешкоди з урахуванням фізики гравця Roblox (висота стрибка, швидкість), і побудує першу секцію перешкод свого рівня з різними типами складності.",
      prevLesson: "Урок 6: ми розбили рівень на зони та організували Explorer. Тепер зона Middle порожня — настав час заповнити її перешкодами.",
      nextLesson: "Урок 8: додамо Finish Zone та перший Checkpoint — щоб гравець після смерті повертався не на самий початок.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Soft Skills · Ретроспектива + геймдизайн перешкод",
          content: `Запитай учня: «Яка перешкода в іграх тебе бісила найбільше? А яка здавалась чесною та цікавою?»

Дай 2 хвилини обговорити. Потім поясни різницю:
Погана перешкода: непередбачувана, занадто важка без підказок, карає занадто жорстко.
Хороша перешкода: зрозуміла логіка, гравець розуміє чому помер, є шанс спробувати ще раз.

Введи поняття «навчальна крива»: перешкоди мають спочатку вчити гравця правилам, а потім перевіряти ці правила.

Запитай: «Якщо твій гравець вперше грає в твою гру — яку першу перешкоду ти йому поставиш? Вона має навчити чи одразу перевірити?»

Відповідь стане першою перешкодою, яку побудуємо сьогодні.`
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Теорія · Фізика гравця та розрахунок дистанцій",
          content: `Перед тим як ставити платформи, треба знати можливості гравця. Інакше — або занадто легко, або неможливо.

СТАНДАРТНІ ПАРАМЕТРИ ГРАВЦЯ ROBLOX:
WalkSpeed = 16 studs/секунду (≈ 4.5 м/с).
JumpPower = 50 (висота стрибка ≈ 7-8 studs).
Висота персонажа = 5 studs.
Гравітація = 196.2 studs/с².

РОЗРАХУНОК МАКСИМАЛЬНОГО СТРИБКА:
Горизонтально: при розбігу гравець може перестрибнути 10-14 studs.
Вертикально: максимальний підйом ≈ 7 studs (без допомоги).
Безпечна дистанція між платформами: 6-10 studs (легко), 10-14 (важко).

CanCollide = false:
Гравець проходить крізь об'єкт. Використовується для:
- Декоративних об'єктів (трава, квіти).
- Тригерних зон (невидимі спрацьовувачі).
- Ефектів (дим, вогонь).

ANCHORED нагадування:
Завжди true для платформ. Інакше — фізичний рух при зіткненні.

ТИПИ ПЛАТФОРМ ЗА СКЛАДНІСТЮ:
Рівень 1 (навчальний): велика (10x1x10), ніяких хитрощів.
Рівень 2 (базовий): середня (6x1x6), дистанція 6-8 studs.
Рівень 3 (складний): мала (3x1x3), дистанція 10-12 studs.
Рівень 4 (експерт): дуже мала (2x1x2), дистанція 13-14 studs.

Правило дизайну: починай легко, закінчуй важко. Не навпаки.`
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Hard Skills · Будуємо секцію перешкод",
          content: `КРОК 1 (5 хв) — Навчальна платформа:
У Zone_Middle: постав першу платформу розміром 12x1x12 прямо після стартової зони.
Відстань від стартової зони: 4-5 studs (щоб перестрибнути було дуже легко).
Колір: яскравий, помітний — гравець одразу бачить куди стрибати.
Це "навчальна платформа" — гравець розуміє механіку стрибка.

КРОК 2 (8 хв) — Серія платформ із зростаючою складністю:
Постав 5-6 платформ ланцюжком, де кожна наступна:
Трошки менша за попередню (12 → 10 → 8 → 6 → 4 studs).
Трошки далі від попередньої (5 → 7 → 9 → 11 studs).
Можна додати невеликий перепад висот (1-2 studs вниз або вгору).
Не змінюй більше одного параметра за раз — гравець адаптується поступово.

КРОК 3 (5 хв) — Небезпечна зона (Kill Brick попередник):
Між деякими платформами постав Parts знизу (CanCollide = true).
Material = Neon, Color = яскравий червоний або жовтий.
Ці Parts поки що не вбивають (скрипт додамо на уроці 14) — але гравець вже бачить небезпеку.

КРОК 4 (7 хв) — Скрипт перевірки фізики:
ServerScriptService → Script "PlatformPhysicsTest".
Скрипт показує в Output відстань між платформами і чи вона в межах норми.
Це інструмент геймдизайнера для балансування рівня.

КРОК 5 (5 хв) — Тест стрибків:
Play → пройди всю секцію самостійно.
Запитай учня: «Де найважче? Де хочеться кинути? Де занадто легко?»
Відрегулюй 1-2 платформи прямо зараз на основі відчуттів.`
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Фідбек · Баланс складності",
          content: `Пройди секцію перешкод разом з учнем — він показує, ти граєш (або навпаки).

Запитай після проходження:
1. «Яка платформа здалась найбільш задоволеною коли перестрибнув?»
2. «Де ти помирав найчастіше? Це чесно чи несправедливо?»
3. «Якби ти був гравцем, а не розробником — скинув би гру після якої перешкоди?»

Поясни концепцію «rage quit» — коли гравець кидає гру від фрустрації. Завдання дизайнера: максимально складно, але ніколи не несправедливо.

Збережи гру. Порахуйте разом скільки Parts у Zone_Middle (Explorer → Model → рахуємо).

Домашнє завдання: пройди 5 різних Obby в Roblox і запиши — яка перша перешкода в кожній, яка складність першої хвилини.`
        }
      ],
      luaScript: `-- ═══════════════════════════════════════════════════════════
-- УРОК 7: PlatformPhysicsTest — перевірка дистанцій між платформами
-- Розміщення: ServerScriptService → Script "PlatformPhysicsTest"
-- ═══════════════════════════════════════════════════════════

-- ── Константи фізики гравця Roblox ────────────────────────
local PLAYER_PHYSICS = {
    walkSpeed    = 16,    -- studs/секунду
    jumpPower    = 50,    -- сила стрибка
    maxJumpHeight = 7.5,  -- максимальна висота стрибка (studs)
    maxJumpDist  = 14,    -- максимальна горизонтальна дистанція (studs)
    safeJumpDist = 10,    -- комфортна дистанція для більшості гравців
}

-- ── Пороги складності ─────────────────────────────────────
local DIFFICULTY = {
    easy   = 8,   -- до 8 studs — легко
    medium = 11,  -- 8-11 studs — середньо
    hard   = 14,  -- 11-14 studs — важко
    -- більше 14 studs — неможливо без буста швидкості
}

-- ── Функція: отримати горизонтальну відстань між двома Parts ──
local function getDistance2D(partA, partB)
    local posA = partA.Position
    local posB = partB.Position

    -- Враховуємо тільки X та Z (горизонталь), ігноруємо Y (висоту)
    -- math.sqrt — квадратний корінь
    -- ^ — оператор піднесення до степеня
    local dx = posB.X - posA.X
    local dz = posB.Z - posA.Z
    return math.sqrt(dx^2 + dz^2)
end

-- ── Функція: перепад висот між платформами ────────────────
local function getHeightDiff(partA, partB)
    return partB.Position.Y - partA.Position.Y
end

-- ── Функція: оцінити складність стрибка ──────────────────
local function evaluateJump(dist, heightDiff)
    -- Якщо треба стрибати вгору — ефективна дистанція більша
    local effectiveDist = dist + math.max(0, heightDiff) * 1.5

    if effectiveDist <= DIFFICULTY.easy then
        return "ЛЕГКО", "✓"
    elseif effectiveDist <= DIFFICULTY.medium then
        return "СЕРЕДНЬО", "~"
    elseif effectiveDist <= DIFFICULTY.hard then
        return "ВАЖКО", "!"
    else
        return "НЕМОЖЛИВО", "✗"
    end
end

-- ── Функція: аналіз усіх платформ у папці ────────────────
local function analyzePlatforms(folder)
    -- Збираємо всі BasePart у папці
    local platforms = {}
    for _, obj in ipairs(folder:GetDescendants()) do
        if obj:IsA("BasePart") and obj.Anchored then
            table.insert(platforms, obj)  -- table.insert — додати до масиву
        end
    end

    -- Сортуємо за позицією X (зліва направо)
    -- table.sort — сортування масиву з функцією порівняння
    table.sort(platforms, function(a, b)
        return a.Position.X < b.Position.X
    end)

    print("=== АНАЛІЗ ПЛАТФОРМ (" .. #platforms .. " шт.) ===")
    -- #platforms — кількість елементів у масиві

    -- Аналізуємо стрибки між сусідніми платформами
    for i = 1, #platforms - 1 do
        local a = platforms[i]
        local b = platforms[i + 1]

        local dist       = getDistance2D(a, b)
        local heightDiff = getHeightDiff(a, b)
        local difficulty, icon = evaluateJump(dist, heightDiff)

        -- string.format — форматований рядок (як printf в інших мовах)
        print(string.format(
            "%s [%d -> %d]: відстань=%.1f studs, висота=%+.1f, складність=%s %s",
            icon, i, i+1,
            dist, heightDiff,
            difficulty, icon
        ))
    end

    print("==========================================")
end

-- ── Функція: перевірити розмір платформи ─────────────────
local function checkPlatformSizes(folder)
    print("=== РОЗМІРИ ПЛАТФОРМ ===")
    for _, obj in ipairs(folder:GetDescendants()) do
        if obj:IsA("BasePart") and obj.Anchored then
            local size = obj.Size
            -- Мінімальний розмір для нормального приземлення: 3x3
            if size.X < 3 or size.Z < 3 then
                warn("Платформа занадто мала: " .. obj.Name ..
                     " (" .. size.X .. "x" .. size.Z .. ")")
            else
                print("OK: " .. obj.Name .. " (" .. size.X .. "x" .. size.Z .. ")")
            end
        end
    end
end

-- ── ВИКЛИКИ ───────────────────────────────────────────────
local middleZone = workspace:FindFirstChild("_Zones")
    and workspace._Zones:FindFirstChild("Zone_Middle")

if middleZone then
    analyzePlatforms(middleZone)
    checkPlatformSizes(middleZone)
else
    warn("PlatformPhysicsTest: Zone_Middle не знайдено")
    -- Якщо структура ще не готова — аналізуємо весь Workspace
    print("Аналізую весь Workspace...")
    analyzePlatforms(workspace)
end

-- ═══════════════════════════════════════════════════════════
-- ЩО МИ ВИКОРИСТАЛИ:
--   math.sqrt()              — квадратний корінь
--   ^ оператор               — піднесення до степеня
--   math.max(a, b)           — більше з двох чисел
--   table.insert(t, value)   — додати до масиву
--   table.sort(t, func)      — сортування з компаратором
--   #array                   — кількість елементів масиву
--   string.format()          — форматований рядок
--   part:GetDescendants()    — всі нащадки
--   workspace:FindFirstChild() — пошук нащадка
--   warn()                   — жовте попередження
-- ═══════════════════════════════════════════════════════════`,
      teacherTips: [
        "Гравець не може перестрибнути — відстань здається нормальною → перевір висоту платформи. Якщо наступна платформа на 3+ studs вище — ефективна дистанція стрибка зменшується. Скрипт враховує це через effectiveDist.",
        "Платформи зникають під час Playtest → Anchored = false. Виділи всі платформи секції, у Properties встанови Anchored = true одразу для всіх виділених.",
        "Учень хоче зробити платформи що рухаються → це урок 25 (TweenService). Зараз запиши ідею і скажи: рухомі платформи додамо після того як вивчимо Tween — тоді вони будуть справді хорошими.",
        "CanCollide = false застосовано до платформи і гравець падає крізь → CanCollide = false прибирає колізію. Для платформ обов'язково CanCollide = true. CanCollide = false тільки для декорацій і тригерів.",
        "PlatformPhysicsTest показує НЕМОЖЛИВО для існуючих платформ → реальна відстань між платформами більша 14 studs. Зменш відстань або збільш WalkSpeed гравця в GameConfig (урок 1). Але спочатку — спробуй самостійно: можливо просто треба скоротити відстань.",
        "Учень хоче зробити рівень за 5 хвилин і перейти далі → похвали ентузіазм, але поясни: якісний level design = найважливіша частина гри. Погано збалансований рівень відштовхне гравців. Краще зробити 10 хороших платформ ніж 50 нудних."
      ]
    }
  },
  {
    id: 8,
    stage: 1,
    title: "Finish Zone та Checkpoint",
    subtitle: "Додаємо зону фінішу та перший чекпоінт (тимчасовий без скрипта)",
    tech: ["Part with Color marker", "Touched (intro)", "BoolValue placeholder"],
    difficulty: 2,
    detail: {
      goal: "Учень створить повноцінну Finish Zone з візуальними ефектами та систему Checkpoint — гравець після смерті повертатиметься до останньої збереженої точки, а не на самий початок.",
      prevLesson: "Урок 7: ми побудували секцію платформ-стрибків із зростаючою складністю. Тепер нам потрібен фініш — нагорода за проходження — і чекпоінти, щоб гравець не проходив все з початку після кожної смерті.",
      nextLesson: "Урок 9: прикрасимо рівень деревами, камінням і водою з Toolbox, щоб він виглядав живим, а не порожнім полем.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Soft Skills · Ретроспектива + психологія нагороди",
          content: `Запитай учня: «Що ти відчуваєш коли проходиш важкий рівень у грі? А що відчуваєш коли після смерті повертаєшся на самий початок і треба все робити знову?»

Дай 2 хвилини поговорити. Типові відповіді на перше: радість, полегшення, гордість. На друге: злість, фрустрація, бажання закрити гру.

Поясни: «Checkpoint і Finish Zone — це два найважливіші елементи для утримання гравця. Без чекпоінту — rage quit після кожної смерті. Без фінішу — гравець не розуміє навіщо намагатись.»

Запитай: «Де у твоєму рівні логічно поставити чекпоінт? Після якої найважчої ділянки гравець заслуговує на збереження?»

Нехай учень покаже місце на своїй карті — це і буде перший чекпоінт сьогодні.`
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Теорія · Touched event, BoolValue та RespawnLocation",
          content: `ПОДІЯ Touched:
Part.Touched:Connect(function(hit)) — спрацьовує щоразу коли будь-який об'єкт торкається Part.
hit — це Part який торкнувся (може бути нога, рука або тулуб персонажа).
Щоб дізнатись гравця: шукаємо Humanoid серед батьків hit.

ВАЖЛИВО — Touched спрацьовує багато разів:
Кожен крок гравця = кілька спрацювань підряд.
Вирішення: дебаунс (debounce) — флаг який блокує повторні спрацювання.

BoolValue — зберігає true/false всередині об'єкта:
Instance.new("BoolValue") → назви "CheckpointReached" → Parent = player.
Перевіряємо: if boolValue.Value == false then — ще не торкались.
Встановлюємо: boolValue.Value = true — вже торкались.

RespawnLocation:
player.RespawnLocation = checkpointPart — після смерті гравець з'явиться тут.
Це вбудована властивість Player, не потребує додаткових скриптів для базового respawn.

FINISH ZONE — що має бути:
Велика яскрава Part як тригер.
Particle Emitter або BillboardGui з текстом "FINISH!".
Звуковий ефект (Sound:Play()).
Блокування повторного спрацювання (дебаунс або BoolValue).
Нагорода: монети, повідомлення, телепорт до лобі (поки заглушка).`
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Hard Skills · Будуємо Checkpoint та Finish Zone",
          content: `КРОК 1 (5 хв) — Finish Zone (візуальна частина):
У Zone_End: постав велику Part (20x10x2) вертикально — як арка або ворота.
Color = яскравий зелений або золотий. Material = Neon.
Назви Part "FinishTrigger".
Поряд постав декоративні стовпи (2 Parts) і напис BillboardGui з текстом "FINISH!".
Зроби сам тригер трохи прозорим (Transparency = 0.5) щоб виглядало як портал.

КРОК 2 (5 хв) — Checkpoint (візуальна частина):
Знайди місце після найважчої секції у Zone_Middle.
Part розміром 4x6x1 (вертикальна плита), Color = помаранчевий, Material = Neon.
Назви "Checkpoint_1".
Додай BillboardGui з TextLabel "Checkpoint" щоб гравець бачив.
Якщо хочеш більше одного чекпоінту — постав Checkpoint_2 після наступної важкої секції.

КРОК 3 (5 хв) — Структура в Explorer:
У _Systems постав обидва тригери (FinishTrigger та Checkpoint_1) або посилання.
Фактично Parts лежать у Zone_Middle та Zone_End, але скрипт знаходить їх за іменем.

КРОК 4 (10 хв) — CheckpointManager скрипт:
ServerScriptService → Script "CheckpointManager".
Скрипт обробляє торкання чекпоінтів і фінішу.
Впиши та розбери код нижче разом з учнем.

КРОК 5 (5 хв) — Тест:
Play → пройди до чекпоінту → навмисно зістрибни з платформи (смерть).
Перевір: де з'явився після смерті? Якщо у чекпоінті — все правильно.
Потім дійди до фінішу — перевір повідомлення в Output.`
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Фідбек · Повний цикл гри",
          content: `Перший раз запусти гру і пройди повний цикл: старт → перешкоди → чекпоінт → фініш.

Запитай учня:
1. «Тепер у твоїй грі є початок і кінець. Як це відчувається порівняно з тим що було на початку курсу?»
2. «Де ти хочеш поставити ще один чекпоінт? Чи достатньо одного?»
3. «Що має відбутись після фінішу? Гравець телепортується? Отримує нагороду? Рівень починається знову?»

Відповідь на третє питання — це план для уроків 37-40 (GUI та нагороди). Занотуй ідею.

Підкресли прогрес: «Після 8 уроків твоя гра має старт, рівень із перешкодами, чекпоінт і фініш. Це повноцінний game loop — те, що є в кожній успішній грі!»

Збережи. Домашнє завдання: намалюй на папері — що побачить гравець на екрані після досягнення фінішу? Текст? Анімація? Перехід? Це ми зробимо у розділі GUI.`
        }
      ],
      luaScript: `-- ═══════════════════════════════════════════════════════════
-- УРОК 8: CheckpointManager — чекпоінти та фініш
-- Розміщення: ServerScriptService → Script "CheckpointManager"
-- ═══════════════════════════════════════════════════════════

local Players = game:GetService("Players")

-- ── Налаштування ─────────────────────────────────────────
local CONFIG = {
    checkpointColor  = BrickColor.new("Bright orange"),   -- колір активованого CP
    checkpointGlow   = BrickColor.new("Neon orange"),     -- колір після активації
    finishMessage    = "Вітаємо! Ти пройшов рівень!",
    respawnDelay     = 0,  -- затримка перед respawn (секунди, 0 = миттєво)
}

-- ── Стан гравців ─────────────────────────────────────────
-- Зберігаємо: яку кількість чекпоінтів досяг кожен гравець
local playerProgress = {}  -- { [playerName] = { checkpoints = {}, finished = false } }

-- ── Ініціалізація стану нового гравця ────────────────────
local function initPlayer(player)
    playerProgress[player.Name] = {
        checkpoints = {},   -- масив досягнутих чекпоінтів
        finished    = false,
    }
end

-- ── Дебаунс: захист від багаторазового спрацювання ────────
-- Зберігаємо час останнього спрацювання для кожного гравця+тригера
local debounce = {}

local function canTrigger(player, triggerName)
    local key = player.Name .. "_" .. triggerName
    local now = tick()  -- tick() = поточний час у секундах

    -- Якщо минуло менше 2 секунд — блокуємо
    if debounce[key] and (now - debounce[key]) < 2 then
        return false
    end
    debounce[key] = now
    return true
end

-- ── Отримати гравця з частини персонажа ──────────────────
local function getPlayer(hit)
    local character = hit:FindFirstAncestorOfClass("Model")
    if not character then return nil end
    return Players:GetPlayerFromCharacter(character)
end

-- ── Активація чекпоінту ───────────────────────────────────
local function activateCheckpoint(player, checkpointPart)
    if not canTrigger(player, checkpointPart.Name) then return end

    local progress = playerProgress[player.Name]
    if not progress then return end

    -- Перевіряємо чи вже активовано цей чекпоінт
    for _, name in ipairs(progress.checkpoints) do
        if name == checkpointPart.Name then return end  -- вже є
    end

    -- Зберігаємо чекпоінт у прогресі
    table.insert(progress.checkpoints, checkpointPart.Name)

    -- Встановлюємо RespawnLocation — гравець після смерті з'явиться тут
    player.RespawnLocation = checkpointPart

    -- Візуальний фідбек: змінюємо колір чекпоінту
    checkpointPart.BrickColor = CONFIG.checkpointGlow
    checkpointPart.Material   = Enum.Material.Neon

    -- Повідомлення у Output
    local count = #progress.checkpoints
    print(player.Name .. " активував чекпоінт " .. checkpointPart.Name ..
          " (всього: " .. count .. ")")

    -- Відправляємо сигнал клієнту (пізніше підключимо GUI-повідомлення)
    -- Remote Events вивчимо на уроці 41
end

-- ── Обробка фінішу ────────────────────────────────────────
local function onPlayerFinish(player)
    local progress = playerProgress[player.Name]
    if not progress or progress.finished then return end

    if not canTrigger(player, "Finish") then return end

    progress.finished = true

    print("╔══════════════════════════════╗")
    print("║  " .. player.Name .. " ПРОЙШОВ РІВЕНЬ!")
    print("║  Чекпоінтів зібрано: " .. #progress.checkpoints)
    print("╚══════════════════════════════╝")

    -- TODO (урок 39): нарахувати монети та досвід
    -- TODO (урок 55): зберегти рекорд у DataStore
    -- TODO (урок 63): телепортувати до лобі
end

-- ── Підключення тригерів ──────────────────────────────────
local function connectTrigger(part)
    if not part:IsA("BasePart") then return end

    local name = part.Name

    -- Чекпоінти: ім'я починається з "Checkpoint"
    if string.sub(name, 1, 10) == "Checkpoint" then
        -- string.sub(str, start, end) — підрядок
        part.Touched:Connect(function(hit)
            local player = getPlayer(hit)
            if player then activateCheckpoint(player, part) end
        end)
        print("Підключено чекпоінт: " .. name)

    -- Фініш: ім'я містить "Finish"
    elseif string.find(name, "Finish") then
        part.Touched:Connect(function(hit)
            local player = getPlayer(hit)
            if player then onPlayerFinish(player) end
        end)
        print("Підключено фініш: " .. name)
    end
end

-- ── Сканування всього Workspace ───────────────────────────
for _, obj in ipairs(workspace:GetDescendants()) do
    connectTrigger(obj)
end

-- Підключаємо нові об'єкти що з'являться пізніше
workspace.DescendantAdded:Connect(function(obj)
    task.wait()  -- чекаємо поки Name встановиться
    connectTrigger(obj)
end)

-- ── Ініціалізація гравців ─────────────────────────────────
Players.PlayerAdded:Connect(function(player)
    initPlayer(player)
    player.CharacterAdded:Connect(function()
        -- При кожному respawn перевіряємо прогрес
        task.wait(1)
        local progress = playerProgress[player.Name]
        if progress and #progress.checkpoints > 0 then
            print(player.Name .. " respawn: останній CP = " ..
                  progress.checkpoints[#progress.checkpoints])
        end
    end)
end)

Players.PlayerRemoving:Connect(function(player)
    playerProgress[player.Name] = nil
end)

-- ═══════════════════════════════════════════════════════════
-- ЩО МИ ВИКОРИСТАЛИ:
--   tick()                    — поточний час (для дебаунсу)
--   string.sub(s, i, j)       — підрядок від позиції i до j
--   string.find(s, pattern)   — пошук підрядка
--   table.insert(t, v)        — додати до масиву
--   #table                    — довжина масиву
--   player.RespawnLocation    — точка respawn гравця
--   part.BrickColor           — колір Part
--   workspace.DescendantAdded — подія появи нового об'єкта
--   part.Touched:Connect()    — подія торкання
--   debounce pattern          — захист від повторних спрацювань
-- ═══════════════════════════════════════════════════════════`,
      teacherTips: [
        "RespawnLocation не спрацьовує, гравець повертається на початок → перевір що Part встановлений як SpawnLocation або просто Part (player.RespawnLocation приймає будь-який BasePart або SpawnLocation). Також перевір: чекпоінт не повинен бути в повітрі — гравець з'явиться прямо на ньому.",
        "Touched спрацьовує навіть коли гравець просто стоїть на чекпоінті → це нормально, Touched спрацьовує постійно при контакті. Дебаунс на 2 секунди вирішує це. Якщо хочеш одноразове спрацювання — використовуй BoolValue і перевіряй before/after.",
        "Колір чекпоінту змінюється у всіх гравців одночасно → це правильно для сервер-скрипту. Якщо хочеш індивідуальний колір (тільки для того хто активував) — потрібен LocalScript і Remote Event (урок 41).",
        "string.sub(name, 1, 10) == 'Checkpoint' не спрацьовує → перевір назву: рівно 'Checkpoint' (велика C, без пробілів). Або спрости перевірку: string.find(name, 'Checkpoint') ~= nil.",
        "Учень хоче зберігати чекпоінти між сесіями → чудова ідея! Це DataStore — урок 55-57. Зараз прогрес скидається при виході. Занотуйте цю мету для фінального блоку курсу.",
        "Фініш спрацьовує але нічого не відбувається візуально → правильно, поки що тільки Output. GUI-повідомлення і телепорт додамо на уроках 37-40 і 63. Поясни учню: зараз ми будуємо логіку, потім — красу."
      ]
    }
  },
  {
    id: 9,
    stage: 1,
    title: "Декорації: дерева, вода, каміння",
    subtitle: "Збагачуємо ландшафт декоративними елементами з Toolbox",
    tech: ["Toolbox Models", "Toolbox Library", "Model import"],
    difficulty: 1,
    detail: {
      goal: "Учень навчиться знаходити, імпортувати та правильно розміщувати готові декоративні моделі з Toolbox, а також написати скрипт-розподільник що автоматично розставляє об'єкти по карті без накладання.",
      prevLesson: "Урок 8: ми додали чекпоінти та фініш — тепер гра має повний цикл. Але рівень виглядає порожньо. Час зробити його живим!",
      nextLesson: "Урок 10: налаштуємо освітлення та атмосферу — час доби, туман, Atmosphere object. Після цього рівень матиме справжній настрій.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Soft Skills · Ретроспектива + атмосфера місця",
          content: `Запитай учня: «Закрий очі й уяви свою гру через 3 уроки: яскраво чи темно? Пахне лісом чи морем? Чути вітер чи музику?»

Дай 30 секунд уяви, потім нехай опише словами. Не обов'язково все реалізовувати — важливо щоб учень думав про атмосферу як про самостійний елемент дизайну.

Потім поясни: «Декорації — це не просто краса. Вони розповідають гравцеві де він знаходиться, підкріплюють жанр і стиль. Ліс навколо замку = фентезі. Неонові знаки навколо будівель = cyberpunk.»

Покажи 2 приклади в Roblox (30 секунди кожен): одна гра з гарними декораціями і одна без. Запитай: «В якій хочеться залишитись довше?»

Сьогодні ми перетворимо порожню карту на місце з атмосферою.`
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Теорія · Toolbox, Asset ID та оптимізація декорацій",
          content: `TOOLBOX — бібліотека готових 3D-моделей:
View → Toolbox (або Ctrl+T).
Вкладки: Inventory (твої assets), Marketplace, Models, Audio, Videos, Plugins.
Пошук: вводь «tree», «rock», «house», «fence» тощо.
Завжди перевіряй Creator і кількість скачувань — беремо тільки від перевірених авторів.

ASSET ID:
Кожна модель, зображення, звук в Roblox має унікальний ID.
rbxassetid://1234567 — формат ID у скриптах.
У Properties → MeshId або TextureId вказується цей ID.

ВАЖЛИВО перед імпортом:
Завжди переглядай модель перед розміщенням.
Уникай моделей зі скриптами всередині (Script або LocalScript) — безпека!
Після імпорту перевір в Explorer: немає чужих Script всередині?

ОПТИМІЗАЦІЯ декорацій:
Занадто багато полігонів = гра гальмує.
Level of Detail (LOD): Roblox автоматично спрощує далекі моделі.
Правило: не більше 50-100 складних моделей на сцені.
Anchored = true для всіх декорацій (щоб не розліталися).
CanCollide = false для дрібних декорацій (трава, квіти) — щоб не заважали руху.

UNION для оптимізації:
Кілька простих Parts → Union → одна деталь = менше навантаження.
Але: Union не можна редагувати після створення без сепарації.`
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Hard Skills · Імпорт декорацій + скрипт розподілу",
          content: `КРОК 1 (5 хв) — Організуємо папку декорацій:
У Workspace: знайди або створи Folder "_Environment".
Всередині: Folder "Trees", Folder "Rocks", Folder "Misc".
Всі декорації будуть тут — не в _Zones, не в _Systems.

КРОК 2 (8 хв) — Імпорт 3 типів декорацій з Toolbox:
Toolbox → пошук "low poly tree" → обери з рейтингом >1000 скачувань.
Постав 1 дерево → перевір Explorer (немає чужих скриптів?) → Anchored = true.
Перетягни у Folder "Trees".
Повтори для "rock formation" і ще одного об'єкту за жанром гри:
Obby → "floating island" або "crystal".
Tycoon → "factory" або "conveyor belt".
Simulator → "gem" або "collectible coin".
RPG → "ancient ruins" або "village house".

КРОК 3 (5 хв) — Ручне розміщення ключових декорацій:
Постав 5-7 дерев вздовж периметру карти.
2-3 каменів як природних орієнтирів між зонами.
Один великий декоративний об'єкт у Zone_End як фінальний акцент.

КРОК 4 (7 хв) — Скрипт автоматичного розподілу:
ServerScriptService → Script "DecorationSpawner".
Скрипт клонує декорації і розставляє їх в межах заданої зони.
Впиши та розбери код нижче з учнем.

КРОК 5 (5 хв) — Playtest:
Запусти гру, пробіжись по рівню.
Перевір: чи не заважають декорації проходженню? Чи не перекривають платформи?
Виправ 1-2 позиції якщо треба.`
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Фідбек · Рівень з атмосферою",
          content: `Відкрий Screenshot Tool (View → Screenshot) та зроби 3 скріншоти рівня з різних кутів.

Запитай учня:
1. «Як змінився вигляд рівня порівняно з минулим уроком? Де найбільша різниця?»
2. «Чи є місця де декорацій занадто багато і це заважає? Де занадто мало?»
3. «Якби ти показав ці скріншоти другу — він зрозумів би що це за жанр гри?»

Поясни концепцію «environmental storytelling»: декорації самі по собі розповідають гравцеві де він і що тут відбувається, без тексту і підказок.

Збережи гру. Дев'ять уроків пройдено — рівень виглядає як справжня гра!

Домашнє завдання: знайди в Toolbox 3 нові декорації що ідеально підходять до теми твоєї гри, але ще не використані. Принеси їх AssetID на наступний урок.`
        }
      ],
      luaScript: `-- ═══════════════════════════════════════════════════════════
-- УРОК 9: DecorationSpawner — автоматичне розміщення декорацій
-- Розміщення: ServerScriptService → Script "DecorationSpawner"
-- ═══════════════════════════════════════════════════════════

-- ── Налаштування ─────────────────────────────────────────
local CONFIG = {
    spreadRadius  = 80,    -- радіус розміщення від центру (studs)
    minSpacing    = 8,     -- мінімальна відстань між деревами (studs)
    groundOffset  = 0,     -- зміщення по Y відносно Terrain
    maxAttempts   = 50,    -- максимум спроб знайти вільне місце
}

-- ── Де шукати шаблони для клонування ─────────────────────
local envFolder = workspace:FindFirstChild("_Environment")

-- ── Зберігаємо позиції вже розміщених об'єктів ───────────
local placedPositions = {}

-- ── Функція: перевірити чи позиція вільна ────────────────
local function isPositionFree(pos, minDist)
    for _, existing in ipairs(placedPositions) do
        local dx = pos.X - existing.X
        local dz = pos.Z - existing.Z
        -- Відстань у 2D (ігноруємо Y)
        local dist = math.sqrt(dx^2 + dz^2)
        if dist < minDist then
            return false  -- занадто близько до існуючого
        end
    end
    return true
end

-- ── Функція: знайти висоту поверхні у точці ──────────────
local function getTerrainHeight(x, z)
    -- Raycast вниз з висоти 200 studs
    -- Знаходить першу поверхню під точкою (x, z)
    local origin    = Vector3.new(x, 200, z)
    local direction = Vector3.new(0, -400, 0)  -- вниз на 400 studs

    -- workspace:Raycast() — кидає промінь і повертає результат
    local rayParams = RaycastParams.new()
    rayParams.FilterType = Enum.RaycastFilterType.Exclude
    rayParams.FilterDescendantsInstances = { envFolder }  -- ігноруємо самі декорації

    local result = workspace:Raycast(origin, direction, rayParams)

    if result then
        return result.Position.Y  -- висота поверхні
    else
        return 0  -- якщо нічого не знайдено — повертаємо 0
    end
end

-- ── Функція: отримати випадкову позицію у зоні ───────────
local function getRandomPosition(centerX, centerZ, radius)
    -- math.random(min, max) — ціле число від min до max
    -- Для дробових: math.random() повертає від 0 до 1
    local angle  = math.random() * math.pi * 2  -- випадковий кут (0 до 2π)
    local dist   = math.random() * radius        -- випадкова відстань

    local x = centerX + math.cos(angle) * dist
    local z = centerZ + math.sin(angle) * dist

    return x, z
end

-- ── Функція: клонувати та розмістити модель ───────────────
local function spawnDecoration(templateModel, centerX, centerZ, targetFolder)
    for attempt = 1, CONFIG.maxAttempts do
        local x, z = getRandomPosition(centerX, centerZ, CONFIG.spreadRadius)

        -- Перевіряємо чи позиція вільна
        if isPositionFree(Vector3.new(x, 0, z), CONFIG.minSpacing) then
            local y = getTerrainHeight(x, z) + CONFIG.groundOffset

            -- :Clone() — створює копію об'єкта з усіма нащадками
            local clone = templateModel:Clone()

            -- Отримуємо PrimaryPart моделі (якщо є)
            if clone.PrimaryPart then
                clone:SetPrimaryPartCFrame(CFrame.new(x, y, z))
            else
                -- Якщо PrimaryPart немає — переміщуємо через перший BasePart
                local firstPart = clone:FindFirstChildOfClass("BasePart")
                if firstPart then
                    firstPart.CFrame = CFrame.new(x, y, z)
                end
            end

            -- Всі Parts у клоні — Anchored = true
            for _, part in ipairs(clone:GetDescendants()) do
                if part:IsA("BasePart") then
                    part.Anchored = true
                end
            end

            clone.Parent = targetFolder
            table.insert(placedPositions, Vector3.new(x, 0, z))

            return true  -- успішно розміщено
        end
    end

    warn("DecorationSpawner: не вдалось знайти вільне місце за " .. CONFIG.maxAttempts .. " спроб")
    return false
end

-- ── Функція: розмістити N копій моделі ───────────────────
local function spawnMultiple(folderName, modelName, count, centerX, centerZ)
    if not envFolder then
        warn("_Environment folder не знайдено")
        return
    end

    local subfolder = envFolder:FindFirstChild(folderName)
    if not subfolder then
        warn("Subfolder не знайдено: " .. folderName)
        return
    end

    local template = subfolder:FindFirstChild(modelName)
    if not template then
        warn("Шаблон не знайдено: " .. modelName)
        return
    end

    -- Папка для клонів
    local outputFolder = workspace:FindFirstChild("_Decorations")
    if not outputFolder then
        outputFolder = Instance.new("Folder")
        outputFolder.Name = "_Decorations"
        outputFolder.Parent = workspace
    end

    local placed = 0
    for i = 1, count do
        if spawnMultiple ~= nil then  -- перевірка що функція існує
            local success = spawnDecoration(template, centerX, centerZ, outputFolder)
            if success then placed = placed + 1 end
        end
    end

    print("DecorationSpawner: розміщено " .. placed .. "/" .. count .. " " .. modelName)
end

-- ── ПРИКЛАДИ ВИКЛИКУ (замінити на свої назви моделей) ─────
-- Дерева: 20 штук навколо центру карти (X=0, Z=0)
-- spawnMultiple("Trees", "LowPolyTree", 20, 0, 0)

-- Камені: 10 штук
-- spawnMultiple("Rocks", "RockFormation", 10, 0, 0)

print("DecorationSpawner: готовий до роботи")
print("Виклич spawnMultiple(folderName, modelName, count, centerX, centerZ)")

-- ═══════════════════════════════════════════════════════════
-- ЩО МИ ВИКОРИСТАЛИ:
--   math.random()             — випадкове число (0 до 1)
--   math.random(min, max)     — ціле від min до max
--   math.cos() / math.sin()   — тригонометрія для кола
--   math.pi                   — константа π (3.14159...)
--   math.sqrt()               — квадратний корінь
--   workspace:Raycast()       — промінь для пошуку поверхні
--   RaycastParams.new()       — параметри для Raycast
--   model:Clone()             — копія об'єкта
--   model:SetPrimaryPartCFrame() — переміщення моделі
--   model.PrimaryPart         — опорна Part моделі
--   part:GetDescendants()     — всі нащадки
--   table.insert(t, v)        — додати до масиву
-- ═══════════════════════════════════════════════════════════`,
      teacherTips: [
        "Модель з Toolbox містить скрипти всередині → УВАГА! Це потенційно небезпечно. Перед використанням: розгорни модель в Explorer, перевір на наявність Script/LocalScript. Якщо є — видали або використай іншу модель.",
        "Після Clone декорації падають крізь Terrain → Raycast не знаходить поверхню або groundOffset некоректний. Перевір: Terrain існує в Workspace? Спробуй збільшити origin Y до 500 і direction до -600.",
        "SetPrimaryPartCFrame не працює → у моделі не встановлено PrimaryPart. Відкрий модель в Explorer, клікни правою на будь-який BasePart → Set as PrimaryPart. Або використовуй запасний варіант через FindFirstChildOfClass.",
        "Занадто багато декорацій і гра гальмує → зменш count у spawnMultiple. Правило: до 30 складних моделей, до 100 простих Parts. Використовуй LOD: Roblox автоматично спрощує далекі об'єкти якщо вони в межах StreamingEnabled.",
        "math.random() завжди дає однакову послідовність → додай math.randomseed(tick()) на початку скрипту. tick() = поточний час = завжди різний seed.",
        "Учень хоче розмістити декорації тільки на траві, не на воді → додай перевірку матеріалу після Raycast: if result.Material == Enum.Material.Water then пропустити. Це розширення завдання для просунутих."
      ]
    }
  },
  {
    id: 10,
    stage: 1,
    title: "Освітлення та атмосфера",
    subtitle: "Налаштовуємо час доби, туман та загальне освітлення сцени",
    tech: ["Lighting Service", "Atmosphere", "ClockTime", "Ambient"],
    difficulty: 2,
    detail: {
      goal: "Учень навчиться керувати системою освітлення Roblox Studio — налаштовувати час доби, туман, атмосферу та колір ambient-світла через сервіс Lighting, а також написати перший скрипт автоматичної зміни часу доби.",
      prevLesson: "Урок 9: ми наповнили рівень деревами, водою та камінням з Toolbox. Тепер рівень має форму — саме час зробити його живим через правильне освітлення.",
      nextLesson: "Урок 11: додаємо Skybox та ефекти хмар, завершуємо візуальний стиль нашої гри.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Soft Skills · Ретроспектива та натхнення",
          content: `Почни з питання до учня: «Яка гра або фільм мають найкрасивіше освітлення, яке ти пам'ятаєш?»

Дай 2–3 хвилини подумати. Типові відповіді: Minecraft (sunset), Roblox Obby з туманом, Fortnite. Усе підходить — мета розбудити візуальне мислення.

Потім запитай: «Якщо твоя гра — це жанр [Obby / Tycoon / RPG], — який час доби підходить найкраще: ранок, день, захід, ніч?»

Нехай учень одразу вирішить концепцію освітлення своєї гри. Це рішення вони прийматимуть самостійно — ти лише фасилітуєш.

Занотуй відповідь — наприкінці уроку учень побачить, чи вдалося втілити свою ідею в Studio.`
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Теорія · Як працює Lighting у Roblox",
          content: `Roblox має спеціальний сервіс Lighting — він живе в Explorer поряд із Workspace і керує всім освітленням сцени.

ГОЛОВНІ ВЛАСТИВОСТІ Lighting:
• ClockTime (0–24) — час доби. 6 = ранок, 12 = полудень, 18 = захід, 0 = північ.
• Brightness (0–10) — загальна яскравість сонця.
• Ambient (Color3) — колір тіней. Темно-синій = ніч, помаранчевий = захід.
• OutdoorAmbient (Color3) — колір відкритого неба.
• FogEnd / FogStart (studs) — де починається та закінчується туман.
• FogColor (Color3) — колір туману.

ОБ'ЄКТ Atmosphere (дочірній до Lighting):
• Density (0–1) — густота повітря, розсіювання світла.
• Offset (0–1) — зміщення горизонту.
• Color (Color3) — відтінок атмосфери.
• Decay (Color3) — загасання далеких об'єктів.
• Glare (0–1) — сонячний блиск.
• Haze (0–1) — серпанок на горизонті.

ВАЖЛИВО для учнів: Lighting — це не звичайна папка, це сервіс. До нього звертаємось через game:GetService("Lighting"), а не через workspace.`
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Hard Skills · Налаштування освітлення + скрипт циклу дня",
          content: `КРОК 1 (5 хв) — Ручне налаштування через Properties:
В Explorer знайди Lighting → клікни → Properties.
Зміни ClockTime на 14 (день). Подивись на сцену. Тепер 6 (ранок). Тепер 20 (ніч).
Нехай учень обере свій ClockTime для гри та зафіксує значення.

КРОК 2 (5 хв) — Додати Atmosphere:
Клік правою на Lighting → Insert Object → Atmosphere.
Пограй з Density (0.3 — легкий туман, 0.8 — густий).
Спробуй Haze = 0.5 для казкового серпанку.

КРОК 3 (5 хв) — Туман:
Встанови FogStart = 100, FogEnd = 400, FogColor = сірий або блакитний.
Поясни: об'єкти ближче 100 studs видно чітко, далі 400 — повністю в тумані.

КРОК 4 (15 хв) — Пишемо скрипт циклу дня:
В Explorer → ServerScriptService → Insert Script → назви DayCycle.
Скопіюй та розбери код разом з учнем (повний скрипт нижче).

КРОК 5 (5 хв) — Кастомізація:
Учень змінює SPEED під свій проект. Для страшної гри — повільний темний цикл. Для веселого obby — швидкий яскравий день.`
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Фідбек · Аналіз та рефлексія",
          content: `Запусти Playtest (натисни Play) і дай учневі пробігтись по рівню в реальному освітленні.

Питання для обговорення:
1. «Чи збіглось те, що ти уявляв на початку уроку, з тим, що вийшло?»
2. «Яке освітлення тобі подобається більше — статичне чи цикл дня?»
3. «Що б ти змінив — колір туману, швидкість циклу, атмосферу?»

Нехай учень сам відрегулює 1–2 параметри після обговорення.

Підсумок: сьогодні ти вперше написав скрипт, який змінює гру в реальному часі через цикл while. Це основа для всіх майбутніх ігрових механік!

Домашнє завдання (за бажанням): спробуй додати кольоровий туман у нічний час доби.`
        }
      ],
      luaScript: `-- ═══════════════════════════════════════════════════════════
-- УРОК 10: Цикл дня та ночі
-- Розміщення: ServerScriptService → Script (назви "DayCycle")
-- ═══════════════════════════════════════════════════════════

-- Отримуємо сервіс освітлення
local Lighting = game:GetService("Lighting")

-- ── Налаштування (учень змінює ці значення) ──────────────
local SPEED = 0.5       -- швидкість циклу: 1 = реальний час, 0.5 = вдвічі повільніше
local START_TIME = 6    -- початковий час доби (6 = ранок)

-- ── Кольори для різного часу доби ─────────────────────────
local function getAmbientColor(clockTime)
    if clockTime >= 5 and clockTime < 7 then
        -- Ранковий розсвіт: тепло-рожевий
        return Color3.fromRGB(80, 60, 90)
    elseif clockTime >= 7 and clockTime < 17 then
        -- День: нейтральний синій
        return Color3.fromRGB(70, 70, 100)
    elseif clockTime >= 17 and clockTime < 19 then
        -- Захід: помаранчево-червоний
        return Color3.fromRGB(110, 60, 40)
    else
        -- Ніч: темно-синій
        return Color3.fromRGB(20, 20, 50)
    end
end

-- ── Налаштовуємо атмосферу в Lighting ─────────────────────
-- Якщо Atmosphere ще не додано — додамо скриптом
local atmosphere = Lighting:FindFirstChildOfClass("Atmosphere")
if not atmosphere then
    atmosphere = Instance.new("Atmosphere")
    atmosphere.Parent = Lighting
end

atmosphere.Density = 0.3    -- легка димка
atmosphere.Haze    = 0.4    -- серпанок на горизонті
atmosphere.Glare   = 0.1    -- невеликий сонячний блиск

-- ── Встановлюємо початковий час ───────────────────────────
Lighting.ClockTime = START_TIME

-- ── Головний цикл дня та ночі ─────────────────────────────
-- while true do — нескінченний цикл, що виконується кожен кадр
while true do
    -- task.wait() без аргументу = чекаємо один кадр (≈ 1/60 сек)
    task.wait()

    -- Збільшуємо час на маленький крок (SPEED визначає швидкість)
    -- 24 * 60 = 1440 хвилин на добу; ділимо на 60 fps = 24 одиниці/сек
    Lighting.ClockTime = (Lighting.ClockTime + SPEED / 60) % 24

    -- Оновлюємо колір тіней залежно від часу доби
    Lighting.Ambient = getAmbientColor(Lighting.ClockTime)

    -- Яскравість: вдень максимальна, вночі мінімальна
    -- math.sin повертає значення від -1 до 1 залежно від кута
    local dayProgress = math.sin((Lighting.ClockTime / 24) * math.pi * 2 - math.pi / 2)
    -- Перетворюємо -1..1 на діапазон 0.2..2.5 (мін. та макс. яскравість)
    Lighting.Brightness = 0.2 + (dayProgress + 1) / 2 * 2.3

    -- Туман: вночі густіший, вдень рідший
    if Lighting.ClockTime >= 20 or Lighting.ClockTime < 6 then
        -- Ніч
        Lighting.FogEnd   = 200
        Lighting.FogStart = 80
    else
        -- День
        Lighting.FogEnd   = 600
        Lighting.FogStart = 300
    end
end

-- ═══════════════════════════════════════════════════════════
-- ЩО МИ ВИКОРИСТАЛИ:
--   game:GetService("Lighting")  — доступ до сервісу освітлення
--   Lighting.ClockTime           — час доби (0–24)
--   Lighting.Ambient             — Color3 колір тіней
--   Lighting.Brightness          — яскравість (0–10)
--   Lighting.FogEnd / FogStart   — дистанція туману
--   Instance:FindFirstChildOfClass() — пошук об'єкта за типом
--   Instance.new("Atmosphere")   — створення нового об'єкту
--   math.sin()                   — синусоїда для плавного переходу
--   % 24                         — оператор % (modulo): скидає на 0 після 24
--   task.wait()                  — пауза один кадр
-- ═══════════════════════════════════════════════════════════`,
      teacherTips: [
        "Учень не бачить змін → перевір, чи Script знаходиться в ServerScriptService, а не в Workspace. Scripts у Workspace теж працюють, але це погана практика — поясни різницю.",
        "ClockTime не змінюється → мабуть, є синтаксична помилка. Відкрий Output (View → Output) і пошукай червоний рядок. Найчастіша помилка: пропущена дужка або неправильна назва сервісу (\"lighting\" замість \"Lighting\").",
        "Цикл зависає Studio → учень видалив task.wait() або поставив task.wait(0). Без паузи while true do блокує потік. Поясни: task.wait() — це «дихання» циклу.",
        "Учень хоче тільки захід, без циклу → це чудово! Видаліть цикл while, залиште тільки Lighting.ClockTime = 18 та налаштування Atmosphere. Статичне освітлення теж валідне рішення.",
        "Атмосфера не відображається → можливо, увімкнений Future lighting замість Compatibility. В Lighting → Technology змінити на ShadowMap або Future (Future краще виглядає, але важче для слабких ПК).",
        "Учень хоче різні кольори туману вдень і вночі → відмінна ідея! Підкажи додати Lighting.FogColor = Color3.fromRGB(...) всередині блоку if для ночі та дня.",
        "Складно пояснити math.sin → скажи: «Уяви годинникову стрілку. Вона йде по колу. Синус — це висота стрілки: вдень вона вгорі (яскраво), вночі внизу (темно)». Потім покажи графік на дошці чи телефоні."
      ]
    }
  },
  {
    id: 11,
    stage: 1,
    title: "Небо та погода",
    subtitle: "Додаємо небо (Skybox) та базові ефекти погоди для атмосфери гри",
    tech: ["Sky object", "Clouds", "SunRaysEffect", "BloomEffect"],
    difficulty: 2,
    detail: {
      goal: "Налаштувати атмосферу рівня: Skybox, хмари та пост-ефекти Bloom і SunRays.",
      prevLesson: "Урок 10: динамічна зміна дня та ночі через скрипт DayCycle.",
      nextLesson: "Урок 12: типи камери та Viewport для оптимального огляду сцени.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Атмосфера як настрій гри",
          content: "Показуємо приклади: одна і та ж карта виглядає по-різному з різним небом. Обговорюємо: яке небо підходить для вашого жанру — похмуре, сонячне, фентезійне? Учні записують 2–3 слова-асоціації до свого рівня."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Sky, Clouds та Lighting-ефекти",
          content: "Структура Lighting у Explorer: де живуть Sky і Atmosphere. Властивості Sky: SkyboxBk/Dn/Ft/Lf/Rt/Up — 6 текстур куба. Clouds — об'єкт у Workspace, Cover (0–1), Density. Lighting-ефекти: BloomEffect (Intensity, Threshold), SunRaysEffect (Intensity, Spread). Показуємо live-демо у Studio."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: налаштовуємо небо свого рівня",
          content: "Крок 1: вставити Sky у Lighting, підібрати або завантажити 6 текстур (або використати стандартний Roblox Skybox). Крок 2: додати Clouds у Workspace, поекспериментувати з Cover/Density. Крок 3: додати BloomEffect та SunRaysEffect у Lighting, відрегулювати Intensity так, щоб ефект відчувався, але не засліплював. Крок 4: запустити плейтест і порівняти вигляд зранку/вдень/ввечері (якщо DayCycle активний)."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Скріншот-порівняння: до і після",
          content: "Кожен учень робить два скріншоти: без ефектів і з ефектами. Показуємо клас — голосування: чиє небо найбільш відповідає жанру гри? Обговорюємо, що можна ще покращити."
        }
      ],
      luaScript: `-- SkyManager: динамічно змінює Skybox залежно від часу доби
-- Вставити як Script у ServerScriptService (потребує DayCycle з уроку 10)

local Lighting = game:GetService("Lighting")
local sky = Lighting:FindFirstChildOfClass("Sky")

local function updateSky(hour: number)
  if not sky then return end
  if hour >= 6 and hour < 18 then
    -- День: яскраві тони
    Lighting.Brightness = 2
    Lighting.Ambient = Color3.fromRGB(100, 100, 120)
  elseif hour >= 18 and hour < 21 then
    -- Захід: тепло-оранжеві
    Lighting.Brightness = 1
    Lighting.Ambient = Color3.fromRGB(150, 80, 50)
  else
    -- Ніч: темно-синій
    Lighting.Brightness = 0.3
    Lighting.Ambient = Color3.fromRGB(20, 20, 50)
  end
end

-- Підписуємось на зміну часу (якщо DayCycle змінює ClockTime)
game:GetService("RunService").Heartbeat:Connect(function()
  updateSky(Lighting.ClockTime)
end)`,
      teacherTips: [
        "Skybox не завантажується → перевір, чи TextureId для всіх 6 граней заповнені (порожній ID = чорний квадрат).",
        "Bloom засвічує весь екран → знизь Intensity до 0.3–0.5 та підніми Threshold до 0.9.",
        "Хмари не видно → переконайся, що Clouds вставлені у Workspace, а не у Lighting; збільш Cover до 0.6+.",
        "SunRays мерехтять → це нормально при ClockTime біля 6 або 18; зменш Spread до 0.5.",
        "Учень хоче \"космічне\" небо → запропонуй чорний Skybox та зменшити Ambient майже до нуля."
      ]
    }
  },
  {
    id: 12,
    stage: 1,
    title: "Камера та Viewport: налаштування огляду",
    subtitle: "Знайомство з типами камери, вид від третьої особи та вид зверху",
    tech: ["Camera Service", "CameraType", "CurrentCamera"],
    difficulty: 2,
    detail: {
      goal: "Навчитися керувати камерою через LocalScript: зафіксувати вид зверху або слідкувати за персонажем.",
      prevLesson: "Урок 11: налаштування Skybox та атмосферних ефектів Bloom/SunRays.",
      nextLesson: "Урок 13: параметри руху персонажа — WalkSpeed та JumpPower.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Які ігри ви знаєте з видом зверху?",
          content: "Коротка дискусія: Among Us, Minecraft (ізометрія), шутери від першої особи. Чому камера впливає на жанр? Записуємо 3 різновиди: Follow (стандарт Roblox), Fixed, Scriptable."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "CameraType та CurrentCamera",
          content: "workspace.CurrentCamera — єдина активна камера. CameraType: Custom (стандартний follow), Fixed (нерухома), Scriptable (повний контроль через скрипт). CFrame камери: позиція + орієнтація. LookAt() — зручна функція для напряму. LocalScript живе в StarterPlayerScripts або StarterCharacterScripts."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: вид зверху для tower-defense або огляду карти",
          content: "Крок 1: створити LocalScript у StarterPlayerScripts. Крок 2: отримати CurrentCamera, встановити CameraType = Enum.CameraType.Scriptable. Крок 3: розмістити камеру над центром карти (CFrame.new(Vector3) * CFrame.Angles(math.rad(-90),0,0)). Крок 4: додати плавне обертання через RunService.RenderStepped. Крок 5 (за бажанням): кнопка перемикання між видом зверху та стандартним."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Рефлексія: який вид підходить вашій грі?",
          content: "Кожен учень демонструє свій вид камери (скріншот або live). Голосуємо: вид зверху чи стандартний для їхнього жанру? Обговорюємо плюси та мінуси кожного підходу."
        }
      ],
      luaScript: `-- CameraManager: перемикання між стандартною та видом зверху
-- LocalScript у StarterPlayerScripts

local UserInputService = game:GetService("UserInputService")
local RunService = game:GetService("RunService")
local camera = workspace.CurrentCamera

local isTopDown = false
local TOP_HEIGHT = 120  -- висота камери над картою
local MAP_CENTER = Vector3.new(0, 0, 0)

local function setTopDown()
  camera.CameraType = Enum.CameraType.Scriptable
  camera.CFrame = CFrame.new(MAP_CENTER + Vector3.new(0, TOP_HEIGHT, 0))
    * CFrame.Angles(math.rad(-90), 0, 0)
end

local function setFollow()
  camera.CameraType = Enum.CameraType.Custom
end

-- Клавіша T — перемикач
UserInputService.InputBegan:Connect(function(input, processed)
  if processed then return end
  if input.KeyCode == Enum.KeyCode.T then
    isTopDown = not isTopDown
    if isTopDown then
      setTopDown()
    else
      setFollow()
    end
  end
end)

-- Утримуємо вид зверху (камера не скидається автоматично)
RunService.RenderStepped:Connect(function()
  if isTopDown then
    setTopDown()
  end
end)`,
      teacherTips: [
        "Камера скидається після смерті → перенеси скрипт у StarterCharacterScripts, щоб він перезапускався разом з персонажем.",
        "Вид зверху крутиться сам → прибери або закоментуй рядок з CFrame.Angles по осі Y.",
        "CameraType не перемикається → переконайся, що код у LocalScript, а не Script (сервер не керує камерою гравця).",
        "Учень хоче ізометрію → змінити кут з -90 на -45 та зсунути Z на 60 одиниць.",
        "Камера тремтить → усі оновлення CFrame роби лише у RenderStepped, не в Heartbeat."
      ]
    }
  },
  {
    id: 13,
    stage: 1,
    title: "Базовий рух персонажа",
    subtitle: "Вивчаємо стандартні параметри руху: швидкість, висота стрибка, гравітація",
    tech: ["Humanoid.WalkSpeed", "Humanoid.JumpPower", "StarterCharacter"],
    difficulty: 2,
    detail: {
      goal: "Налаштувати WalkSpeed та JumpPower через StarterCharacterScripts; зрозуміти роль Humanoid у моделі персонажа.",
      prevLesson: "Урок 12: керування камерою через LocalScript та CameraType.",
      nextLesson: "Урок 14: перший небезпечний об'єкт — Kill Brick з подією Touched.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Яка швидкість у твого героя?",
          content: "Запускаємо стандартну гру Roblox — WalkSpeed = 16. Питання: у яких іграх персонаж рухається повільно (хоррор), у яких швидко (паркур)? Учні називають 2–3 приклади. Гіпотеза: як змінити швидкість у коді?"
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Humanoid: серце персонажа",
          content: "Модель персонажа: HumanoidRootPart, Head, Torso, Humanoid. Humanoid.WalkSpeed (default 16), Humanoid.JumpPower (default 50), Humanoid.MaxHealth (default 100). StarterCharacterScripts — скрипти, що вставляються в персонажа при spawn. LocalScript тут = виконується на клієнті. Чому не можна просто змінити у Properties вручну — зміни не зберігаються між сесіями."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: CharacterConfig — налаштування під жанр",
          content: "Крок 1: StarterCharacterScripts → новий LocalScript CharacterConfig. Крок 2: знайти Humanoid через character:WaitForChild(). Крок 3: задати WalkSpeed та JumpPower відповідно до жанру (паркур: 22/70; хоррор: 10/30; стандарт: 16/50). Крок 4: тест — порівняти відчуття. Крок 5 (бонус): додати sprint (Shift → WalkSpeed * 2) через UserInputService."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Feel-тест: рухаємось по рівню",
          content: "Учні тестують рівень із новими параметрами. Запитуємо: чи стало зручніше? Чи не занадто швидко/повільно? Записуємо фінальні значення WalkSpeed/JumpPower для проекту."
        }
      ],
      luaScript: `-- CharacterConfig: базові параметри руху персонажа
-- LocalScript у StarterCharacterScripts

local Players = game:GetService("Players")
local UserInputService = game:GetService("UserInputService")

local player = Players.LocalPlayer
local character = player.Character or player.CharacterAdded:Wait()
local humanoid = character:WaitForChild("Humanoid")

-- ── Базові параметри (змінюй під жанр) ──
local BASE_SPEED  = 16   -- стандарт Roblox
local SPRINT_SPEED = 28  -- при утриманні Shift
local JUMP_POWER   = 55

humanoid.WalkSpeed = BASE_SPEED
humanoid.JumpPower = JUMP_POWER

-- ── Sprint ──
UserInputService.InputBegan:Connect(function(input, processed)
  if processed then return end
  if input.KeyCode == Enum.KeyCode.LeftShift then
    humanoid.WalkSpeed = SPRINT_SPEED
  end
end)

UserInputService.InputEnded:Connect(function(input)
  if input.KeyCode == Enum.KeyCode.LeftShift then
    humanoid.WalkSpeed = BASE_SPEED
  end
end)`,
      teacherTips: [
        "Humanoid не знайдено → використовуй :WaitForChild(\"Humanoid\") замість прямого звернення; персонаж може ще не завантажитись.",
        "Sprint не вимикається після смерті → скрипт перезапускається при respawn, WalkSpeed скидається автоматично.",
        "WalkSpeed занадто великий (>50) → гравець проходить крізь тонкі стіни через tunnel effect; обмеж до 40.",
        "JumpPower 0 → гравець не стрибає; переконайся, що Humanoid.JumpEnabled = true (default).",
        "Учень хоче double jump → поясни, що це складніша механіка для Stage 2; поки записуємо ідею до backlog."
      ]
    }
  },
  {
    id: 14,
    stage: 1,
    title: "Зона небезпеки: Kill Brick",
    subtitle: "Перший скрипт: торкнувся — помер. Вводимо поняття Script та події Touched",
    tech: ["Script", "Touched event", "Humanoid:TakeDamage()", "Part.Touched:Connect()"],
    difficulty: 3,
    detail: {
      goal: "Написати перший серверний Script: частина-убивця через подію Touched та Humanoid:TakeDamage(100).",
      prevLesson: "Урок 13: WalkSpeed та JumpPower — базова конфігурація руху персонажа.",
      nextLesson: "Урок 15: телепортація гравця через CFrame при торканні об'єкта.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Лава, шипи, ями — навіщо небезпека?",
          content: "Обговорення: назвіть ігри з небезпечними зонами (лава, отрута, електрика). Чому це робить гру цікавішою? Записуємо ключове: небезпека = виклик = задоволення від подолання. Показуємо мету уроку — червона плитка вбиває."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Events у Roblox: Touched та Connect",
          content: "Що таке подія (Event)? Аналогія: дзвінок у двері → ти відкриваєш. Part.Touched:Connect(function(hit)) — підписуємось на подію. hit — це об'єкт, що торкнувся. Як дістати Humanoid: hit.Parent:FindFirstChildOfClass(\"Humanoid\"). TakeDamage(100) — знімає 100 HP = миттєва смерть. Script (серверний) живе у ServerScriptService або прямо в Part."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: Kill Brick з debounce",
          content: "Крок 1: створити червону Part (лава/шип). Крок 2: вставити Script у Part. Крок 3: написати базовий Touched-обробник з Humanoid:TakeDamage(100). Крок 4: проблема — спрацьовує 10+ разів за секунду → додати debounce (змінна touched = false, wait(1), touched = false знову). Крок 5: зробити кілька kill-зон на рівні."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Огляд: де ще можна застосувати Touched?",
          content: "Учні показують Kill Brick у дії. Мозковий штурм: що ще можна зробити через Touched? (монети, телепорт, відкрити двері, дати зброю). Записуємо список ідей для наступних уроків."
        }
      ],
      luaScript: `-- KillBrick: миттєва смерть при торканні
-- Script всередині самої Part (або ServerScriptService)

local part = script.Parent  -- Part, у якій лежить цей Script
local COOLDOWN = 1          -- секунди між спрацьовуваннями на одного гравця

local touching = {}         -- debounce-таблиця по UserId

part.Touched:Connect(function(hit)
  local character = hit.Parent
  local humanoid = character:FindFirstChildOfClass("Humanoid")
  if not humanoid then return end

  -- Отримуємо гравця для debounce
  local player = game.Players:GetPlayerFromCharacter(character)
  if not player then return end

  local userId = player.UserId
  if touching[userId] then return end  -- вже обробляємо

  touching[userId] = true
  humanoid:TakeDamage(100)            -- миттєва смерть

  task.wait(COOLDOWN)
  touching[userId] = nil              -- знімаємо блокування
end)`,
      teacherTips: [
        "Спрацьовує на інструменти або NPC → перед TakeDamage перевіряй Players:GetPlayerFromCharacter(hit.Parent) ~= nil.",
        "Гравець не вмирає → перевір MaxHealth (може бути 200 за замовчуванням у деяких шаблонах); використай humanoid.Health = 0.",
        "Debounce не працює → переконайся, що touching — локальна таблиця скрипта, а не змінна всередині функції.",
        "Частина реагує на свою ж модель → додай перевірку: if character == part.Parent then return end.",
        "Учень хоче анімацію вибуху → поясни, що PartEffect та ParticleEmitter — бонус уроку 20+."
      ]
    }
  },
  {
    id: 15,
    stage: 1,
    title: "Телепорт між зонами",
    subtitle: "Скрипт телепортації гравця з однієї точки в іншу при торканні об'єкта",
    tech: ["CFrame", "HumanoidRootPart.CFrame", "Vector3"],
    difficulty: 3,
    detail: {
      goal: "Реалізувати телепортацію гравця через CFrame.HumanoidRootPart при торканні пади-телепорту.",
      prevLesson: "Урок 14: Kill Brick — подія Touched та debounce для серверних скриптів.",
      nextLesson: "Урок 16: Sound-об'єкти та SoundService — додаємо аудіо до подій.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Телепорт у відеоіграх — де ви зустрічали?",
          content: "Портали в Portal 2, телепади в Mario, warp zones. Чим телепорт корисний для дизайну рівня? (скорочення шляху, секретні зони, пастки). Формулюємо задачу: зробити \"синю паду\" — наступив → переніс на іншу платформу."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "CFrame: позиція + орієнтація в одному",
          content: "CFrame = координати + поворот. CFrame.new(x, y, z) — просто позиція. HumanoidRootPart — фізичний центр персонажа; змінюємо саме його CFrame. Чому не Position? Position не переміщує всього персонажа. Приклад: root.CFrame = CFrame.new(0, 50, 0). +Vector3.new(0,3,0) — підняти трохи вгору, щоб не провалитись у підлогу."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: двостороннє телепортування",
          content: "Крок 1: розмістити дві пади TelepadA та TelepadB на протилежних кінцях рівня. Крок 2: Script у TelepadA → при Touched телепортує до позиції TelepadB. Крок 3: такий само Script у TelepadB → телепортує до TelepadA. Крок 4: debounce 2 секунди (щоб гравець не телепортував туди-назад нескінченно). Крок 5 (бонус): додати BillboardGui з підписом \"TELEPORT\" над кожною падою."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Карта з телепортами: де розмістити?",
          content: "Учні тестують телепорти на своєму рівні. Обговорення: куди ще можна поставити (обхід небезпечної зони, секретна кімната, швидкий повернення на старт). Записуємо позиції у нотатки проекту."
        }
      ],
      luaScript: `-- TeleportPad: телепортує гравця до цільової точки при торканні
-- Script у ServerScriptService; пади TelepadA та TelepadB у Workspace

local workspace = game.Workspace
local COOLDOWN = 2

-- Отримуємо пади та цілі точки
local padA = workspace:WaitForChild("TelepadA")
local padB = workspace:WaitForChild("TelepadB")

local touching = {}

local function teleport(character, targetPad)
  local root = character:FindFirstChild("HumanoidRootPart")
  if not root then return end
  -- Ставимо трохи вище центру пади, щоб не застрягти
  root.CFrame = targetPad.CFrame + Vector3.new(0, 4, 0)
end

local function setupPad(pad, target)
  pad.Touched:Connect(function(hit)
    local character = hit.Parent
    local humanoid = character:FindFirstChildOfClass("Humanoid")
    if not humanoid then return end

    local player = game.Players:GetPlayerFromCharacter(character)
    if not player then return end

    local uid = player.UserId
    if touching[uid] then return end

    touching[uid] = true
    teleport(character, target)

    task.wait(COOLDOWN)
    touching[uid] = nil
  end)
end

setupPad(padA, padB)
setupPad(padB, padA)`,
      teacherTips: [
        "Гравець падає крізь підлогу після телепорту → збільш Y-зміщення: + Vector3.new(0, 5, 0) або вище.",
        "Нескінченне телепортування → перевір debounce; COOLDOWN має бути >= 1.5 сек.",
        "WaitForChild зависає → назви пади у Workspace точно як у скрипті: TelepadA / TelepadB (регістр важливий).",
        "Телепорт не зберігає напрям погляду → щоб зберегти орієнтацію: root.CFrame = CFrame.new(target.Position + Vector3.new(0,4,0)) * (root.CFrame - root.CFrame.Position).",
        "Учень хоче телепорт між місцями (scenes) → поясни TeleportService для cross-place; це Stage 4."
      ]
    }
  },
  {
    id: 16,
    stage: 1,
    title: "Звуки у грі",
    subtitle: "Додаємо звукові ефекти: фонова музика, звук стрибка, звук смерті",
    tech: ["Sound object", "Sound:Play()", "SoundService", "Volume property"],
    difficulty: 2,
    detail: {
      goal: "Додати фонову музику та звукові ефекти на події (торкання kill brick, телепорт) через Sound-об'єкти.",
      prevLesson: "Урок 15: телепортація через CFrame — Touched + debounce.",
      nextLesson: "Урок 17: плейтест всього рівня — знаходимо та виправляємо баги.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Звук як емоція",
          content: "Чим відрізняється та сама гра зі звуком і без? Демонстрація: відкриваємо YouTube-відео геймплею та вимикаємо звук. Обговорення: музика задає темп, ефекти підтверджують дії. Учні вирішують: яка музика для їхнього жанру (динамічний drum-bass, атмосферний ambient, жахи)?"
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Sound object та SoundService",
          content: "Sound — об'єкт, що живе в SoundService (глобально), Workspace (3D-звук у просторі), або Part (прив'язаний до позиції). SoundId — посилання на аудіо Roblox (rbxassetid://...). Volume (0–10), Looped, RollOffMaxDistance (для 3D). Sound:Play() / Sound:Stop() / Sound:Pause(). SoundService.RespectFilteringEnabled — завжди true."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: музика + ефекти на події",
          content: "Крок 1: SoundService → новий Sound \"BackgroundMusic\", Looped = true, Volume = 0.5, вставити SoundId. Крок 2: Script у ServerScriptService → грає музику при старті гри. Крок 3: у Kill Brick Script — додати Sound:Play() для звуку смерті. Крок 4: у TeleportPad Script — звук телепортації. Крок 5: 3D-звук — вставити Sound прямо у Part (наприклад, фонтан дзюрчить)."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Звуковий паспорт рівня",
          content: "Учні заповнюють таблицю: подія → звук → Volume. Порівнюємо: у кого найбільш виважений баланс гучності? Обговорюємо: чому фонова музика має бути тихіше за ефекти (правило -6 dB)."
        }
      ],
      luaScript: `-- SoundManager: фонова музика та ефекти подій
-- Script у ServerScriptService

local SoundService = game:GetService("SoundService")

-- ── Фонова музика ──
local bgMusic = Instance.new("Sound")
bgMusic.SoundId = "rbxassetid://1843444315"  -- замінити на свій трек
bgMusic.Volume = 0.4
bgMusic.Looped = true
bgMusic.Parent = SoundService
bgMusic:Play()

-- ── Утиліта: грати звук у SoundService (без 3D) ──
local function playEffect(soundId: string, volume: number?)
  local sfx = Instance.new("Sound")
  sfx.SoundId = soundId
  sfx.Volume = volume or 0.7
  sfx.Parent = SoundService
  sfx:Play()
  -- Видаляємо після завершення
  sfx.Ended:Connect(function() sfx:Destroy() end)
end

-- ── Приклад: звук смерті через KillBrick ──
-- Виклик у KillBrick Script:
-- playEffect("rbxassetid://131070686")

-- ── 3D-звук у Part (наприклад, фонтан) ──
local fountain = workspace:FindFirstChild("Fountain")
if fountain then
  local waterSound = Instance.new("Sound")
  waterSound.SoundId = "rbxassetid://130818250"
  waterSound.Volume = 0.3
  waterSound.Looped = true
  waterSound.RollOffMaxDistance = 40
  waterSound.Parent = fountain
  waterSound:Play()
end`,
      teacherTips: [
        "Музика не грає → перевір SoundId (rbxassetid://ЧИСЛО); завантаж аудіо у Toolbox та скопіюй ID.",
        "Звук грає лише на сервері, гравець не чує → фонова музика в SoundService чутна всім; для клієнтських ефектів використовуй LocalScript.",
        "Забагато SoundId не знаходиться → використовуй Roblox Audio Marketplace або дефолтні ID: 131070686 (explosion), 130818250 (water).",
        "3D-звук чути скрізь → знизь RollOffMaxDistance до 20–30 одиниць.",
        "Учень хоче музику, що змінюється залежно від зони → це Module Pattern; запиши ідею для Stage 3."
      ]
    }
  },
  {
    id: 17,
    stage: 1,
    title: "Плейтест та виправлення помилок",
    subtitle: "Тестуємо рівень від початку до кінця, знаходимо баги та виправляємо",
    tech: ["Playtest mode", "Output window", "Error reading"],
    difficulty: 2,
    detail: {
      goal: "Провести повний playtest-сесію рівня, навчитися читати Output-помилки та виправляти типові баги.",
      prevLesson: "Урок 16: Sound — фонова музика та звукові ефекти для подій.",
      nextLesson: "Урок 18: фінальний огляд прототипу та перший запис до портфоліо.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Чому тестування — це частина розробки, а не кінець",
          content: "Факт: навіть великі студії витрачають 30–40% часу на QA. Що таке баг? Баг = різниця між тим, що задумано, і тим, що відбувається. Показуємо смішні баги у відомих іграх (Skyrim, FIFA). Висновок: знайти баг — не провал, це прогрес."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Інструменти діагностики у Roblox Studio",
          content: "Output Window: червоний = Error (зупиняє скрипт), жовтий = Warning (продовжує), білий = print(). Читаємо стек помилки: Script.Name:рядок: повідомлення. Часті помилки: attempt to index nil (об'єкт не знайдено), infinite yield (WaitForChild не знаходить), stack overflow (нескінченна рекурсія). Playtest режими: Play (один гравець), Play Here, Run (без персонажа)."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: Bug Hunt Checklist",
          content: "Учні проходять свій рівень за чеклістом: 1) Старт — персонаж з'являється у правильному місці? 2) Kill Brick — вбиває і відроджує? Debounce не спамить? 3) Телепорт — переносить коректно? Не застрягає? 4) Звуки — грають без затримок? 5) Небо та DayCycle — анімуються? 6) Камера — не проходить крізь геометрію? Кожен баг записується у таблицю: Опис / Відтворення / Причина / Виправлення."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Bug Report: ділимось знахідками",
          content: "Кожен учень презентує 1–2 найцікавіші знайдені баги та як їх виправив. Голосування: найкумедніший баг / найскладніший баг. Обговорення: які баги залишились і чому (технічний борг)."
        }
      ],
      luaScript: `-- DebugHelper: інструменти для playtest-сесії
-- LocalScript у StarterPlayerScripts (тільки для тестування, видали перед публікацією)

local Players = game:GetService("Players")
local UserInputService = game:GetService("UserInputService")
local player = Players.LocalPlayer

-- F1: показати позицію персонажа у Output
UserInputService.InputBegan:Connect(function(input, processed)
  if processed then return end

  if input.KeyCode == Enum.KeyCode.F1 then
    local char = player.Character
    if char then
      local root = char:FindFirstChild("HumanoidRootPart")
      if root then
        print(string.format(
          "[DEBUG] Позиція: X=%.1f Y=%.1f Z=%.1f",
          root.Position.X, root.Position.Y, root.Position.Z
        ))
      end
    end

  elseif input.KeyCode == Enum.KeyCode.F2 then
    -- F2: список усіх Sound-об'єктів та їх статус
    for _, sound in ipairs(game:GetDescendants()) do
      if sound:IsA("Sound") then
        print(string.format(
          "[SOUND] %s | Playing: %s | Volume: %.1f",
          sound:GetFullName(), tostring(sound.IsPlaying), sound.Volume
        ))
      end
    end
  end
end)

print("[DebugHelper] F1 = позиція, F2 = звуки. Видали перед публікацією!")`,
      teacherTips: [
        "attempt to index nil → об'єкт не знайдено: перевір назву (регістр!), використай WaitForChild або FindFirstChild з перевіркою.",
        "infinite yield → WaitForChild чекає об'єкт, якого немає: перевір правопис назви об'єкта у Explorer.",
        "Script не виконується взагалі → перевір, чи Script не Disabled (властивість Disabled = true).",
        "Гравець застрягає після телепорту → додай task.wait(0.1) перед зміною CFrame, щоб фізика встигла оновитись.",
        "Output порожній → переконайся, що View → Output відкрито та фільтр не приховує повідомлення."
      ]
    }
  },
  {
    id: 18,
    stage: 1,
    title: "Прототип готовий: презентація рівня",
    subtitle: "Фінальний огляд Prototype-версії гри, скріншот та опис для портфоліо",
    tech: ["Screenshot tool", "Game settings", "Place description"],
    difficulty: 1,
    detail: {
      goal: "Завершити Stage 1: опублікувати прототип, зробити скріншот обкладинки та написати перший запис у портфоліо.",
      prevLesson: "Урок 17: playtest-сесія — знайдені та виправлені баги рівня.",
      nextLesson: "Урок 19: Stage 2 — глибоке занурення в Lua: змінні, типи, умови.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Що таке прототип і чому ним варто пишатись",
          content: "Прототип — перша робоча версія гри. Показуємо приклади ранніх прототипів відомих ігор (Minecraft alpha, Among Us beta). Ключова думка: прототип — це доказ, що ідея працює. Обговорюємо, що встигли зробити за 17 уроків."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Публікація та Game Settings у Roblox",
          content: "File → Publish to Roblox. Game Settings: назва, опис, жанр, вік, обкладинка (thumbnail). Privacy: Public / Private / Friends. Badges та Game Passes — знайомство (повноцінно у Stage 4). Creator Hub — де живе ваша гра онлайн. Версії: кожна публікація = нова версія, можна відкотитись."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: публікація + портфоліо-картка",
          content: "Крок 1: зробити красивий скріншот рівня (F12 у Studio або Screenshot tool). Крок 2: написати Game Description: 3–5 речень — жанр, механіки, що особливого. Крок 3: опублікувати гру (Private або Friends). Крок 4: скласти Портфоліо-картку: Назва гри / Жанр / Механіки (список) / Скріншот / Посилання / Дата. Крок 5 (бонус): розмістити картку у Google Slides або Notion."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Презентація прототипів: Show & Tell",
          content: "Кожен учень (1–2 хвилини): показує скріншот, називає гру, розповідає про одну улюблену механіку. Клас ставить одне питання або дає одну пораду. Вчитель підсумовує: що попереду в Stage 2 — глибокий Lua та нові ігрові системи."
        }
      ],
      luaScript: `-- PortfolioSnapshot: збирає технічні дані прототипу для портфоліо
-- Script у ServerScriptService; виконується один раз при старті сервера

local function countInstances(className: string): number
  local count = 0
  for _, obj in ipairs(workspace:GetDescendants()) do
    if obj:IsA(className) then count += 1 end
  end
  return count
end

local function countScripts(): number
  local count = 0
  for _, obj in ipairs(game:GetDescendants()) do
    if obj:IsA("Script") or obj:IsA("LocalScript") or obj:IsA("ModuleScript") then
      count += 1
    end
  end
  return count
end

-- Виводимо статистику у Output
print("═══════════════════════════════")
print("  PROTOTYPE STATS — Stage 1")
print("═══════════════════════════════")
print("  Parts:    " .. countInstances("BasePart"))
print("  Models:   " .. countInstances("Model"))
print("  Scripts:  " .. countScripts())
print("  Sounds:   " .. countInstances("Sound"))
print("  Lights:   " .. countInstances("Light"))
print("═══════════════════════════════")
print("  Скопіюй у своє портфоліо!")`,
      teacherTips: [
        "Гра публікується як Private → це нормально для прототипу; можна змінити на Friends або Public пізніше.",
        "Thumbnail не оновлюється → після публікації зміна thumbnail займає до 10 хвилин.",
        "Учень хоче додати ще функцій перед публікацією → нагади про MVP: краще опублікувати мінімальну робочу версію, ніж перфекціонізувати нескінченно.",
        "Портфоліо-картка занадто коротка → мінімум: назва + жанр + 3 механіки + 1 скріншот + посилання.",
        "Учень соромиться показувати гру → поясни, що всі відомі розробники починали з \"поганих\" прототипів; головне — зробити і показати."
      ]
    }
  },

  // ── STAGE 2: SCRIPTING ESSENTIALS (19–36) ─────────────────────────────
  {
    id: 19,
    stage: 2,
    title: "Введення в Lua: змінні та типи даних",
    subtitle: "Вчимо перші рядки Lua: number, string, boolean, nil на прикладах із гри",
    tech: ["local variable", "print()", "type()", "Script"],
    difficulty: 2,
    detail: {
      goal: "Зрозуміти 4 типи даних у Lua і написати свій перший скрипт, який виводить інформацію про гравця.",
      prevLesson: "Урок 18: ми опублікували перший прототип — є робоча карта.",
      nextLesson: "Урок 20: навчимо гру приймати рішення через if/then/else.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Змінна — це коробка",
          content: "Уяви коробку з наклейкою. Наклейка — це ім'я, а всередині — значення. Коробка 'здоров'я' містить число 100. Коробка 'ім'я гравця' містить текст 'Hero'. Коробка 'чи живий' містить відповідь так або ні. А коробка 'клан' поки порожня. Питаємо клас: що може зберігати кожна з коробок? Записуємо 4 відповіді на дошці."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Чотири типи: число, текст, так/ні, нічого",
          content: "local — слово яке каже: ця коробка тільки моя, нікому не позичати. number — будь-яке число: 16, 3.14, -5. string — текст у лапках: 'Hero' або \"Roblox\". Два тексти склеюємо через ..: 'Привіт, ' .. name. boolean — тільки true або false, як вимикач світла. nil — порожня коробка, значення ще не призначили. print() — показати у вікні Output. type() — дізнатись що в коробці."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: пишемо скрипт про свого героя",
          content: "Крок 1: відкрити ServerScriptService, створити Script і назвати його PlayerInfo. Крок 2: придумати 4 змінні для свого героя — ім'я, швидкість, чи живий, назва клану (поки nil). Крок 3: вивести кожну через print() щоб в Output з'явився текст. Крок 4: змінити швидкість і вивести ще раз — переконатись що значення оновилось. Крок 5 (бонус): додати Players.PlayerAdded і вивести справжнє ім'я гравця який зайшов у гру."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Показуємо Output одне одному",
          content: "Кожен учень показує що написалось у Output. Порівнюємо — у кожного свій герой! Викидаємо виклик: спробуй написати print('Швидкість: ' .. walkSpeed) де walkSpeed — число. Що трапиться? Помилка! Пояснюємо: число треба перетворити в текст через tostring(). Записуємо це правило разом."
        }
      ],
      luaScript: `-- PlayerInfo: перший скрипт зі змінними
-- Вставити як Script у ServerScriptService

local Players = game:GetService("Players")

-- Придумай свого героя!
local heroName   = "Вогняний лицар"   -- текст (string)
local walkSpeed  = 20                  -- число  (number)
local isAlive    = true                -- так/ні (boolean)
local clanName   = nil                 -- поки порожньо (nil)

-- Виводимо в Output
print("=== Мій герой ===")
print("Ім'я:      " .. heroName)
print("Швидкість: " .. tostring(walkSpeed))
print("Живий:     " .. tostring(isAlive))
print("Клан:      " .. tostring(clanName))

-- Змінюємо швидкість і дивимось результат
walkSpeed = 30
print("Нова швидкість: " .. walkSpeed)

-- Бонус: дізнатись ім'я реального гравця
Players.PlayerAdded:Connect(function(player)
  print("У гру зайшов: " .. player.Name)
end)`,
      teacherTips: [
        "Забули local → змінна стає глобальною і може зламати інші скрипти; аналогія: поклав чужу річ у спільну шафу.",
        "Помилка при склеюванні числа і тексту → покажи tostring(); аналогія: не можна склеїти яблуко і слово, треба спочатку сказати 'яблуко'.",
        "print(nil) виводить слово nil — це нормально, означає порожньо.",
        "Учень плутає = і == → = це покласти в коробку, == це запитати чи однакові дві коробки.",
        "Players.PlayerAdded не спрацьовує → у плейтесті один гравець заходить до того як скрипт встиг підключитись; додай task.wait(1) на початку або тестуй двома вікнами Studio."
      ]
    }
  },
  {
    id: 20,
    stage: 2,
    title: "Умовні оператори if/then/else",
    subtitle: "Логіка в грі: якщо гравець торкнувся — виконай дію, інакше — інша дія",
    tech: ["if / then / else / end", "Comparison operators", "Touched event"],
    difficulty: 2,
    detail: {
      goal: "Навчити гру приймати рішення: написати if/then/else і зробити плитку яка змінює колір залежно від кількості гравців на ній.",
      prevLesson: "Урок 19: навчились зберігати дані у змінних.",
      nextLesson: "Урок 21: навчимо гру повторювати дії через цикли while і for.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Якщо... то...",
          content: "Питаємо: що ти робиш зранку? Якщо йде дощ — береш парасольку. Якщо ні — йдеш без неї. Малюємо стрілочки на дошці: умова → так → дія А, ні → дія Б. Це і є if/else — мозок будь-якої гри. Гра щосекунди запитує сотні таких питань: чи живий гравець? чи торкнувся лави? чи є монети поруч?"
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "if / then / elseif / else / end",
          content: "Структура: if УМОВА then ДІЯ end. Як порівнювати: == це рівно, ~= це не рівно, > більше, < менше. Логічні зв'язки: and означає і, or означає або, not означає не. elseif — додаткова умова (якщо перше не підійшло). else — все решта. Важливо: кожен if треба закрити своїм end — як дужки. Порада: малюй блок-схему перед тим як писати код."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: кольорова плитка",
          content: "Робимо плитку яка змінює колір залежно від гравців на ній: 0 гравців — сіра, 1 гравець — зелена, 2 і більше — червона. Крок 1: створити Part у Workspace, назвати ColorZone. Крок 2: додати Script дочірнім до цього Part. Крок 3: зробити лічильник playerCount. Крок 4: Touched збільшує лічильник, TouchEnded зменшує. Крок 5: написати функцію updateColor з if/elseif/else. Крок 6 (бонус): зробити ворота що відкриваються тільки якщо гравців на плитці більше 1."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Гра «знайди помилку»",
          content: "Показуємо на екрані 3 зламані шматки коду: пропущений end, написано = замість ==, написано && замість and. Учні кричать де помилка і як виправити. Весело і запам'ятовується. Підсумок: if/else — це мозок гри, і тепер він у тебе є."
        }
      ],
      luaScript: `-- ColorZone: плитка змінює колір залежно від гравців
-- Script дочірній до Part (ColorZone) у Workspace

local part = script.Parent
local playerCount = 0   -- скільки гравців стоїть на плитці

-- Оновлюємо колір залежно від кількості гравців
local function updateColor()
  if playerCount == 0 then
    part.BrickColor = BrickColor.new("Medium stone grey")  -- сіра, порожньо
  elseif playerCount == 1 then
    part.BrickColor = BrickColor.new("Bright green")       -- зелена, 1 гравець
  else
    part.BrickColor = BrickColor.new("Bright red")         -- червона, натовп!
  end
end

-- Гравець зайшов на плитку
part.Touched:Connect(function(hit)
  local humanoid = hit.Parent:FindFirstChildOfClass("Humanoid")
  if humanoid and humanoid.Health > 0 then
    playerCount = playerCount + 1
    updateColor()
    print("На плитці гравців: " .. playerCount)
  end
end)

-- Гравець зійшов з плитки
part.TouchEnded:Connect(function(hit)
  local humanoid = hit.Parent:FindFirstChildOfClass("Humanoid")
  if humanoid then
    playerCount = math.max(0, playerCount - 1)  -- не менше 0
    updateColor()
  end
end)

-- Встановлюємо колір при старті
updateColor()`,
      teacherTips: [
        "= замість == → найчастіша помилка в учнів; аналогія: = це покласти яблуко в коробку, == це запитати чи є там яблуко.",
        "Пропущений end → Lua пише 'expected end'; порада: одразу після if пиши end, а потім заповнюй середину.",
        "TouchEnded іноді не спрацьовує → це особливість Roblox фізики; для точного підрахунку краще використовувати таблицю з іменами гравців.",
        "Учень хоче перевірити ім'я → if player.Name == 'Admin' then — покажи як бонус.",
        "and/or замість && / || → в Lua немає && і ||; якщо учень знає JavaScript, поясни що Lua використовує слова замість символів."
      ]
    }
  },
  {
    id: 21,
    stage: 2,
    title: "Цикли: while та for",
    subtitle: "Зникаючі платформи та таймери через цикли. Практика з wait()",
    tech: ["while true do", "for i = 1, n do", "task.wait()", "loop logic"],
    difficulty: 3,
    detail: {
      goal: "Зрозуміти цикли while і for, зробити таймер зворотного відліку та блимаючу платформу.",
      prevLesson: "Урок 20: навчили гру приймати рішення через if/then/else.",
      nextLesson: "Урок 22: зробимо платформу яка зникає після торкання.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Що в іграх повторюється?",
          content: "Запитуємо: назви що повторюється у твоїй улюбленій грі. Хвилі ворогів, таймер що відраховує, монети що з'являються знову, лампа що блимає. Висновок: цикл — це повтор. Як пральна машина: крутить, поки не чисто. Є два типи: while — поки умова правда, і for — рівно N разів."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "while, for і ОБОВ'ЯЗКОВИЙ task.wait()",
          content: "while true do ... end — виконується вічно (стандарт для ігрових скриптів). for i = 1, 10 do ... end — рівно 10 разів, i це лічильник. for i = 10, 1, -1 do — зворотний відлік від 10 до 1. task.wait(1) — зробити паузу на 1 секунду. УВАГА: якщо забути task.wait() у while true do — Studio зависне! Це як дати комп'ютеру завдання рахувати до мільярда без зупинок."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: таймер і блимаюча лампа",
          content: "Завдання 1 — Таймер: for-цикл від 10 до 0, кожну секунду виводить число в Output. В кінці пише GO! Завдання 2 — Блимаюча платформа: while true do — платформа стає прозорою на 1 секунду, потім знову видимою на 1 секунду. Крок 3: назвати платформу BlinkPlatform і знайти її через workspace:FindFirstChild(). Бонус: зробити щоб таймер показувався не в Output, а на самій платформі через SurfaceGui."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Навмисно ламаємо Studio",
          content: "Разом пишемо while true do без task.wait(). Запускаємо. Studio зависає! Натискаємо Stop і сміємось. Тепер це запам'ятається назавжди. Пояснюємо: task.wait() — це перепочинок для комп'ютера між кожним повтором. Без нього гра думає мільярд разів на секунду і вмирає."
        }
      ],
      luaScript: `-- LoopDemo: таймер + блимаюча платформа
-- Script у ServerScriptService

-- === Таймер зворотного відліку ===
local function startCountdown(seconds)
  for i = seconds, 0, -1 do   -- рахуємо від seconds до 0
    print("Залишилось: " .. i .. " сек")
    task.wait(1)               -- пауза 1 секунда
  end
  print("GO! Час вийшов!")
end

-- === Блимаюча платформа ===
local function blinkPlatform(platform)
  while true do                      -- крутимось вічно

    platform.Transparency = 0        -- видима
    platform.CanCollide   = true     -- можна стояти
    task.wait(2)                     -- 2 секунди

    platform.Transparency = 0.8      -- майже невидима
    platform.CanCollide   = false    -- провалюємось
    task.wait(1)                     -- 1 секунда

  end
end

-- Запускаємо таймер
startCountdown(10)

-- Знаходимо платформу і запускаємо блимання
local platform = workspace:FindFirstChild("BlinkPlatform")
if platform then
  task.spawn(function()          -- запускаємо паралельно щоб не блокувати
    blinkPlatform(platform)
  end)
else
  warn("Створи Part і назви його BlinkPlatform!")
end`,
      teacherTips: [
        "Studio зависла → while true do без task.wait(); Force-Quit, додай task.wait(). Добре що учень це відчув сам — запам'ятає.",
        "for i рахує не так → нагадай синтаксис: for i = початок, кінець, крок do; крок -1 для зворотного відліку.",
        "task.spawn() незрозумілий → аналогія: це як відкрити другу вкладку в браузері, обидві працюють одночасно.",
        "Платформа не знайдена → FindFirstChild повертає nil якщо назва неправильна; перевір регістр букв.",
        "Учень хоче зупинити блимання → познайом з прапором: local running = true; while running do ... кнопка → running = false."
      ]
    }
  },
  {
    id: 22,
    stage: 2,
    title: "Зникаючі платформи",
    subtitle: "Платформа зникає через 2 секунди після торкання та повертається через 3",
    tech: ["CanCollide", "Transparency", "task.wait()", "Touched / TouchEnded"],
    difficulty: 3,
    detail: {
      goal: "Зробити платформу яка після торкання мигає і зникає, а потім повертається — класика будь-якого obby.",
      prevLesson: "Урок 21: цикли while і for, навчились робити паузи через task.wait().",
      nextLesson: "Урок 23: вивчимо функції — щоб не писати один і той самий код кілька разів.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Чому зникаючі платформи такі круті?",
          content: "Запитуємо: хто грав у obby де платформи зникають? Чому це захоплює? Ризик, таймінг, адреналін. Малюємо часову шкалу на дошці: наступив → 1 сек → мигає → зникла → 3 сек → повернулась. Це саме те що будемо робити. Ключове правило хорошого дизайну: гравець має бачити що зараз відбудеться — тому спочатку мигання, потім зникнення."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Прозорість, колізія і захист від подвійного спрацьовування",
          content: "Transparency: 0 = повністю видима, 1 = невидима. CanCollide: true = можна стояти, false = провалюємось. Проблема: Touched спрацьовує кілька разів за секунду — платформа почне зникати знов і знов одночасно. Рішення — дебаунс: змінна active = false. Коли починаємо зникати — active = true. Поки active = true — ігноруємо нові торкання. task.spawn() — запустити зникання паралельно, щоб не блокувати гру."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: FadePlatform у своїй грі",
          content: "Крок 1: створити Part, назвати FadePlatform, вставити Script дочірнім до нього. Крок 2: написати змінну active = false (наш захист від подвійного спрацьовування). Крок 3: функція blink() — 3 рази змінює прозорість туди-назад. Крок 4: функція fadeOut() — перевіряє active, мигає, зникає, чекає, повертається. Крок 5: Touched → task.spawn(fadeOut). Крок 6: плейтест! Бонус: додати звук 'warning' перед зникненням."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Де у твоїй грі мають бути зникаючі платформи?",
          content: "Кожен учень показує карту і пропонує де поставити зникаючу платформу. Голосуємо: чи є у гравця попередження перед зникненням? Без попередження — несправедливо. З попередженням — чесний виклик. Головний урок: складність має бути чесною."
        }
      ],
      luaScript: `-- FadePlatform: платформа що мигає і зникає
-- Script дочірній до Part (FadePlatform) у Workspace

local platform  = script.Parent
local active    = false    -- захист від подвійного спрацьовування

-- Мигання перед зникненням
local function blink()
  for i = 1, 3 do
    platform.Transparency = 0.6   -- напівпрозора
    task.wait(0.15)
    platform.Transparency = 0     -- знову видима
    task.wait(0.15)
  end
end

-- Зникнення і повернення
local function fadeOut()
  if active then return end   -- якщо вже зникає — виходимо
  active = true

  blink()                          -- попереджаємо гравця

  platform.Transparency = 1        -- невидима
  platform.CanCollide   = false    -- провалюємось

  task.wait(3)                     -- 3 секунди відсутня

  platform.Transparency = 0        -- повертається
  platform.CanCollide   = true

  active = false                   -- знову можна торкатись
end

-- Запускаємо зникання коли хтось наступив
platform.Touched:Connect(function(hit)
  local humanoid = hit.Parent:FindFirstChildOfClass("Humanoid")
  if humanoid and humanoid.Health > 0 then
    task.spawn(fadeOut)   -- запускаємо паралельно
  end
end)`,
      teacherTips: [
        "Платформа зникає двічі одночасно → active не встановлено до першого task.wait(); перевір що active = true стоїть перед blink().",
        "Гравець не падає коли CanCollide = false → він вже стоїть; потрібно трохи зачекати або злегка штовхнути персонажа.",
        "task.spawn() обов'язковий → без нього функція блокується на весь час зникання і нові торкання не реагують.",
        "Учень хоче різну швидкість зникання для різних платформ → додай NumberValue дочірнім до Part і читай значення через FindFirstChild.",
        "Бонус зі звуком → Sound у ServerStorage, клонувати і програти при торканні."
      ]
    }
  },
  {
    id: 23,
    stage: 2,
    title: "Функції: пишемо власні функції",
    subtitle: "Виносимо логіку у функції. Функція respawn, функція score, функція kill",
    tech: ["function myFunc()", "return", "parameters", "calling functions"],
    difficulty: 3,
    detail: {
      goal: "Навчитись писати власні функції з параметрами — щоб не повторювати один і той самий код десятки разів.",
      prevLesson: "Урок 22: зробили зникаючу платформу з дебаунсом.",
      nextLesson: "Урок 24: зробимо систему чекпоінтів щоб гравець повертався до потрібного місця.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Функція — це рецепт",
          content: "Уяви рецепт пасти. Ти пишеш його один раз, а готуєш хоч кожен день. Функція — те саме: пишеш один раз, викликаєш скільки завгодно. Показуємо два варіанти коду: 40 рядків де одне й те саме повторюється 4 рази, і 10 рядків де це написано як функція. Питання: в якому легше виправити помилку? Принцип DRY: Don't Repeat Yourself — не повторюйся."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Як писати функції в Lua",
          content: "Оголошення: local function назва(параметр) ... end. Параметр — це те що ми передаємо в функцію, як інгредієнти в рецепт. return — повернути результат. Виклик: назва(значення). Функції які ми вже знаємо: print(), tostring(), math.max() — це теж функції, просто вбудовані. Важливо: функцію треба оголосити до того як її викликати — Lua читає зверху вниз."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: набір корисних функцій для гри",
          content: "Крок 1: Script у ServerScriptService, назва GameUtils. Крок 2: функція getHumanoid(hit) — отримати Humanoid з того що торкнулось (щоб не писати це кожного разу). Крок 3: функція killPlayer(character) — вбити гравця. Крок 4: функція teleportTo(character, position) — телепортувати. Крок 5: функція addScore(player, points) — додати очки. Крок 6: замінити Kill Brick з уроку 14 — замість довгого коду вставити getHumanoid і killPlayer. Порівняти скільки рядків стало менше."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Показуємо функції одне одному",
          content: "Кожен учень показує одну функцію. Клас відповідає: що вона робить? Що повертає? Яка у неї назва? Обговорюємо золоте правило: добра функція робить одну річ і має зрозумілу назву — дієслово + іменник: killPlayer, addScore, teleportTo."
        }
      ],
      luaScript: `-- GameUtils: корисні функції для гри
-- Script у ServerScriptService

local Players = game:GetService("Players")

-- Отримати Humanoid з того що торкнулось
-- (щоб не писати це кожного разу в кожному скрипті)
local function getHumanoid(hit)
  local character = hit.Parent
  if not character then return nil end
  return character:FindFirstChildOfClass("Humanoid")
end

-- Вбити гравця
local function killPlayer(character)
  local humanoid = character:FindFirstChildOfClass("Humanoid")
  if humanoid then
    humanoid.Health = 0
    print(character.Name .. " загинув")
  end
end

-- Телепортувати гравця на певну позицію
local function teleportTo(character, position)
  local root = character:FindFirstChild("HumanoidRootPart")
  if root then
    root.CFrame = CFrame.new(position + Vector3.new(0, 3, 0))
  end
end

-- Додати очки гравцю
local function addScore(player, points)
  local stats = player:FindFirstChild("leaderstats")
  if stats then
    local score = stats:FindFirstChild("Score")
    if score then
      score.Value = score.Value + points
      print(player.Name .. " отримав " .. points .. " очок!")
    end
  end
end

-- Приклад: Kill Brick тепер виглядає чисто!
local killBrick = workspace:FindFirstChild("KillBrick")
if killBrick then
  killBrick.Touched:Connect(function(hit)
    local humanoid = getHumanoid(hit)
    if humanoid and humanoid.Health > 0 then
      killPlayer(hit.Parent)
    end
  end)
end`,
      teacherTips: [
        "Функція не спрацьовує → швидше за все оголошена після того як викликається; нагадай: Lua читає зверху вниз.",
        "Учень не розуміє параметри → аналогія: параметр це порожня коробка у рецепті; коли викликаєш функцію — кладеш туди значення.",
        "return nil — навіщо? → якщо Humanoid не знайдений, повертаємо nil і перевіряємо в if; це захист від помилок.",
        "Назви f1, doThing → правило: назва = дієслово + іменник: getPlayer, killEnemy, addScore. Код має читатись як речення.",
        "Учень хоче використати функцію в іншому скрипті → познайом з ModuleScript як тизер Stage 3."
      ]
    }
  },
  {
    id: 24,
    stage: 2,
    title: "Система Checkpoint (збереження позиції)",
    subtitle: "Гравець торкнувся чекпоінта — наступний respawn у цій точці",
    tech: ["StringValue / CFrameValue", "Touched", "Humanoid.Died", "RespawnLocation"],
    difficulty: 3,
    detail: {
      goal: "Зробити 3 чекпоінти на карті: торкнувся — позиція збережена, загинув — повертаєшся сюди а не на початок.",
      prevLesson: "Урок 23: навчились писати функції щоб не повторювати код.",
      nextLesson: "Урок 25: рухомі платформи через TweenService — плавний рух без стрибків.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Чекпоінт — це повага до гравця",
          content: "Питання: що ти відчуваєш коли граєш 10 хвилин, гинеш і повертаєшся на самий початок? (розчарування, злість, кидаєш гру). А якщо є чекпоінт? Малюємо схему на дошці: старт → пройшов CP1 → пройшов CP2 → загинув → повернувся на CP2, а не на початок. Checkpoint = повага до часу гравця. Це одна з найважливіших механік в іграх."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Як зберегти позицію і повернутись після смерті",
          content: "Нам потрібно запам'ятати де стоїть гравець. Використаємо таблицю (як словник): ключ — номер гравця (UserId), значення — позиція. Humanoid.Died — подія яка спрацьовує коли гравець гине. Після смерті Roblox автоматично робить respawn через 5 секунд, тоді ми телепортуємо гравця на збережену позицію. Підсвічуємо активний чекпоінт зеленим кольором і PointLight."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: CheckpointManager",
          content: "Крок 1: у Workspace створити папку Checkpoints, всередині 3 Part — Checkpoint1, Checkpoint2, Checkpoint3. Зробити їх яскравими. Крок 2: Script у ServerScriptService — CheckpointManager. Крок 3: таблиця checkpoints де ключ = UserId гравця, значення = його позиція. Крок 4: Touched → зберегти позицію → підсвітити чекпоінт зеленим. Крок 5: коли гравець помирає — телепортувати на збережену позицію. Крок 6: плейтест — навмисно гинемо після кожного чекпоінту."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Тест: активував CP2 → загинув → де опинився?",
          content: "Плейтест разом: активуємо CP1, гинемо → повертаємось на CP1. Активуємо CP2, гинемо → CP2. Питання: якщо загинути до першого чекпоінту — куди повернемось? (на старт). Як зберегти чекпоінт між сесіями якщо гравець вийшов і зайшов знову? (DataStore — вивчимо у Stage 3)."
        }
      ],
      luaScript: `-- CheckpointManager: зберігаємо позицію гравця
-- Script у ServerScriptService

local Players = game:GetService("Players")

-- Словник: для кожного гравця зберігаємо його останню позицію
-- ключ = UserId гравця, значення = CFrame (позиція + поворот)
local checkpoints = {}

-- Підсвітити чекпоінт зеленим
local function activateVisual(part)
  part.BrickColor = BrickColor.new("Bright green")

  -- Додаємо лампочку якщо ще немає
  local light = part:FindFirstChildOfClass("PointLight")
  if not light then
    light = Instance.new("PointLight", part)
  end
  light.Brightness = 5
  light.Range = 16
  light.Color = Color3.fromRGB(0, 255, 100)
end

-- Підключити один чекпоінт
local function bindCheckpoint(part)
  part.Touched:Connect(function(hit)
    local character = hit.Parent
    local humanoid  = character:FindFirstChildOfClass("Humanoid")
    if not humanoid or humanoid.Health <= 0 then return end

    local player = Players:GetPlayerFromCharacter(character)
    if not player then return end

    -- Зберігаємо позицію цього гравця
    checkpoints[player.UserId] = part.CFrame
    activateVisual(part)
    print(player.Name .. " зберіг позицію: " .. part.Name)
  end)
end

-- Телепортуємо гравця після смерті
local function onCharacterAdded(character, player)
  local humanoid = character:WaitForChild("Humanoid")

  humanoid.Died:Connect(function()
    task.wait(5)  -- чекаємо поки Roblox зробить respawn

    local savedPos = checkpoints[player.UserId]
    if savedPos then
      local newChar = player.Character
      if newChar then
        local root = newChar:WaitForChild("HumanoidRootPart", 5)
        if root then
          root.CFrame = savedPos + Vector3.new(0, 4, 0)  -- трохи вище щоб не застряти
        end
      end
    end
  end)
end

-- Підключаємо всі чекпоінти з папки
local cpFolder = workspace:FindFirstChild("Checkpoints")
if cpFolder then
  for _, cp in ipairs(cpFolder:GetChildren()) do
    if cp:IsA("BasePart") then
      bindCheckpoint(cp)
    end
  end
else
  warn("Створи папку Checkpoints у Workspace!")
end

-- Підключаємо нових гравців
Players.PlayerAdded:Connect(function(player)
  player.CharacterAdded:Connect(function(character)
    onCharacterAdded(character, player)
  end)
end)`,
      teacherTips: [
        "Гравець не телепортується → task.wait(5) має збігатись з RespawnTime у Game Settings (за замовчуванням 5 сек).",
        "Всі чекпоінти залишаються зеленими → це нормально для простої версії; для скидання попереднього кольору треба зберігати посилання на lastActive.",
        "Папка Checkpoints не знайдена → warn() виводить підказку; поясни учням що структура Workspace важлива.",
        "Позиція зникає коли гравець виходить → це правильно; постійне збереження через DataStore вивчимо у Stage 3.",
        "Чекпоінт спрацьовує кілька разів → можна додати перевірку: якщо checkpoints[userId] вже дорівнює цій позиції — не оновлювати."
      ]
    }
  },
  {
    id: 25,
    stage: 2,
    title: "Рухомі платформи",
    subtitle: "Платформи рухаються по траєкторії через TweenService",
    tech: ["TweenService", "TweenInfo", "CFrame lerp", "RepeatCount"],
    difficulty: 3,
    detail: {
      goal: "Зробити ліфт і конвеєр що плавно рухаються туди-назад за допомогою TweenService.",
      prevLesson: "Урок 24: зробили чекпоінти — гравець повертається на останнє збережене місце.",
      nextLesson: "Урок 26: зробимо пастки — шипи і падаючі об'єкти що завдають шкоди.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Рух у грі — плавно чи стрибками?",
          content: "Показуємо два варіанти: платформа що телепортується стрибком і платформа що рухається плавно. Питаємо: яка краще? Звичайно плавна! Brainstorm: назвіть рухомі елементи з ігор. Ліфти, конвеєри, маятники, крутячі колеса. Сьогодні зробимо ліфт і конвеєр в своїй грі."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "TweenService: плавний рух будь-чого",
          content: "TweenService вміє плавно змінювати будь-яке число: позицію, колір, прозорість. Це як анімація в мультику. Говоримо куди рухатись, скільки секунд, і який стиль руху (EasingStyle). Linear — рівномірно, як конвеєр. Sine — прискорює і гальмує, як ліфт. Bounce — підстрибує в кінці, весело. Reverse = true — рухається туди і назад. RepeatCount = -1 — повторюється вічно. Важливо: Anchored має бути true, інакше не спрацює."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: ліфт і конвеєр",
          content: "Крок 1: створити Part, назвати LiftPlatform, Anchored = true. Крок 2: Script що запускає TweenService — рух вгору на 15 одиниць і назад, час 3 сек, Sine. Крок 3: створити другий Part ConveyorPlatform, рух вправо і назад, Linear, час 4 сек. Крок 4: розмістити хоча б одну рухому платформу у своїй грі — де вона буде цікавою? Бонус: зробити щоб платформа спочатку чекала 1 секунду перш ніж рушити."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Занадто швидко або занадто повільно?",
          content: "Кожен учень демонструє платформу. Клас голосує: занадто швидка — неможливо стрибнути, занадто повільна — нудно. Знаходимо ідеальний час разом. Підсумок: швидкість платформи = складність рівня, підбирай з розумом."
        }
      ],
      luaScript: `-- MovingPlatforms: ліфт і конвеєр через TweenService
-- Script у ServerScriptService

local TweenService = game:GetService("TweenService")

-- Функція: зробити платформу що рухається туди-назад вічно
local function makePingPong(part, targetCFrame, duration, easingStyle)
  local info = TweenInfo.new(
    duration,                      -- скільки секунд рух
    easingStyle,                   -- стиль руху
    Enum.EasingDirection.InOut,    -- прискорення на початку і кінці
    -1,                            -- повторювати вічно
    true,                          -- реверс (повертатись назад)
    0                              -- без затримки
  )

  local tween = TweenService:Create(part, info, { CFrame = targetCFrame })
  tween:Play()
end

-- === Ліфт: рухається вгору і вниз ===
local lift = workspace:FindFirstChild("LiftPlatform")
if lift then
  local topPosition = lift.CFrame + Vector3.new(0, 15, 0)  -- на 15 одиниць вгору
  makePingPong(lift, topPosition, 3, Enum.EasingStyle.Sine)
  print("Ліфт запущено!")
else
  warn("Створи Part і назви його LiftPlatform")
end

-- === Конвеєр: рухається вліво і вправо ===
local conveyor = workspace:FindFirstChild("ConveyorPlatform")
if conveyor then
  local farPosition = conveyor.CFrame + Vector3.new(20, 0, 0)  -- на 20 одиниць вправо
  makePingPong(conveyor, farPosition, 4, Enum.EasingStyle.Linear)
  print("Конвеєр запущено!")
else
  warn("Створи Part і назви його ConveyorPlatform")
end`,
      teacherTips: [
        "Гравець ковзає з платформи → Anchored має бути true; TweenService не рухає фізику, тільки Anchored об'єкти.",
        "Tween не рухається → перевір що tween:Play() є; часто забувають цей рядок після Create.",
        "Bounce і Elastic виглядають дивно → для платформ краще Sine або Linear; Bounce гарний для кнопок і UI.",
        "Платформа зупиняється в кінці → RepeatCount = -1 і Reverse = true мають бути обидва true для нескінченного руху туди-назад.",
        "Гравець застряє під ліфтом → збільш початкову Y-позицію або додай затримку delay = 1 у TweenInfo."
      ]
    }
  },
  {
    id: 26,
    stage: 2,
    title: "Пастки: шипи та падаючі об'єкти",
    subtitle: "Шипи завдають шкоди, кулі падають з потолку та наносять урон",
    tech: ["TakeDamage()", "BodyVelocity", "Debris service", "Heartbeat"],
    difficulty: 4,
    detail: {
      goal: "Зробити шипи що знімають здоров'я та падаючі кулі що з'являються зверху і зникають самі.",
      prevLesson: "Урок 25: зробили ліфт і конвеєр через TweenService.",
      nextLesson: "Урок 27: кнопки та двері — натиснув кнопку і двері відчинились.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Чесна пастка vs несправедлива пастка",
          content: "Питання: яка різниця між чесною пасткою і несправедливою? Чесна — гравець бачить її заздалегідь і може уникнути. Несправедлива — б'є з невидимого місця. Аналогія: шахи — гравець сам зробив хід і програв (чесно), а не фігура перемістилась непомітно (несправедливо). Золоте правило: пастка завжди має виглядати як пастка."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "TakeDamage, Debris і народження об'єктів",
          content: "TakeDamage(25) — знімає 25 здоров'я. Краще ніж health -= 25 тому що враховує захисний щит гравця після respawn. Debris:AddItem(об'єкт, 5) — автоматично видаляє об'єкт через 5 секунд (щоб не засмічувати гру). Instance.new('Part') — створити новий об'єкт прямо під час гри, з коду! Кулдаун — захист від того щоб шип не бив 10 разів за секунду; зберігаємо час останнього удару для кожного гравця."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: шипи і бомбардування",
          content: "Завдання 1 — Шипи: у Workspace створити папку Spikes, всередині кілька червоних Part. Script підключає Touched до кожного шипа → TakeDamage(25) з кулдауном 1 сек. Завдання 2 — Падаючі кулі: порожній Part BombSpawner над зоною. Кожні 2 сек скрипт створює чорну сферу, штовхає її вниз, вона наносить шкоду і зникає через 5 сек. Крок 3: розмістити пастки там де це цікаво для твоєї гри."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Граємо в ігри одне одного: чи видно пастки?",
          content: "Парний плейтест: грають у гру сусіда. Відповідь: чи бачив пастку до того як вона вдарила? Чи міг уникнути? Збираємо фідбек і записуємо що виправити. Висновок: складно але чесно = весело. Складно і несправедливо = злість і вихід з гри."
        }
      ],
      luaScript: `-- TrapSystem: шипи + падаючі кулі
-- Script у ServerScriptService

local Debris  = game:GetService("Debris")
local Players = game:GetService("Players")

-- Запам'ятовуємо коли останній раз кожен гравець отримав удар
-- щоб шип не бив 20 разів за секунду
local lastHit = {}
local COOLDOWN = 1  -- пауза між ударами (секунди)

-- Підключити один шип
local function bindSpike(spike, damage)
  spike.BrickColor = BrickColor.new("Bright red")

  spike.Touched:Connect(function(hit)
    local character = hit.Parent
    local humanoid  = character:FindFirstChildOfClass("Humanoid")
    if not humanoid or humanoid.Health <= 0 then return end

    -- Кулдаун: якщо нещодавно вже вдарило — пропускаємо
    local player = Players:GetPlayerFromCharacter(character)
    local uid    = player and player.UserId or 0
    local now    = tick()
    if (lastHit[uid] or 0) + COOLDOWN > now then return end
    lastHit[uid] = now

    humanoid:TakeDamage(damage)
    print(character.Name .. " отримав " .. damage .. " шкоди від шипа!")
  end)
end

-- Підключаємо всі шипи з папки Spikes
local spikesFolder = workspace:FindFirstChild("Spikes")
if spikesFolder then
  for _, spike in ipairs(spikesFolder:GetChildren()) do
    if spike:IsA("BasePart") then
      bindSpike(spike, 25)
    end
  end
else
  warn("Створи папку Spikes у Workspace!")
end

-- Спаунер падаючих куль
local spawnPoint = workspace:FindFirstChild("BombSpawner")

local function spawnBomb()
  if not spawnPoint then return end

  -- Створюємо нову кулю
  local bomb = Instance.new("Part")
  bomb.Shape      = Enum.PartType.Ball
  bomb.Size       = Vector3.new(2, 2, 2)
  bomb.BrickColor = BrickColor.new("Really black")
  bomb.CFrame     = spawnPoint.CFrame + Vector3.new(math.random(-8, 8), 0, math.random(-8, 8))
  bomb.Parent     = workspace

  bomb.AssemblyLinearVelocity = Vector3.new(0, -30, 0)  -- летимо вниз

  -- Шкода при торканні
  bomb.Touched:Connect(function(hit)
    local humanoid = hit.Parent:FindFirstChildOfClass("Humanoid")
    if humanoid and humanoid.Health > 0 then
      humanoid:TakeDamage(50)
    end
  end)

  Debris:AddItem(bomb, 5)  -- видалити через 5 секунд
end

-- Спаунимо кулю кожні 2 секунди
task.spawn(function()
  while true do
    spawnBomb()
    task.wait(2)
  end
end)`,
      teacherTips: [
        "TakeDamage не знімає здоров'я → після respawn гравець має ForceField на 5 сек; це захист, все правильно.",
        "Кулі пролітають крізь підлогу → переконайся що Anchored = false на кулі і що підлога не Massless.",
        "BombSpawner не знаходиться → FindFirstChild враховує регістр букв; перевір що написано точно так само.",
        "Шип б'є через стіну → зменш розмір шипа або зроби Hitbox меншим ніж видима частина.",
        "Кулдаун не рятує → lastHit[uid] перевіряємо до TakeDamage; якщо учень поставив перевірку після — не допоможе."
      ]
    }
  },
  {
    id: 27,
    stage: 2,
    title: "Кнопки та двері",
    subtitle: "Натиснув кнопку — двері відчиняються. Логіка стану bool",
    tech: ["BoolValue", "Touched", "TweenService", "Door open/close logic"],
    difficulty: 3,
    detail: {
      goal: "Зробити кнопку яка відчиняє і зачиняє двері — кнопка стає зеленою коли відчинено і червоною коли зачинено.",
      prevLesson: "Урок 26: шипи і падаючі кулі — пастки з TakeDamage.",
      nextLesson: "Урок 28: таблиці в Lua — як зберігати списки гравців і предметів.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Вимикач світла — два стани",
          content: "Аналогія: вимикач світла. Два стани: увімкнено або вимкнено. Не може бути 'наполовину'. Так само: двері відчинені або зачинені, ліфт рухається або стоїть, пастка активна або ні. Малюємо на дошці: стан А → натиснули кнопку → стан Б → натиснули знову → стан А. Це і є логіка перемикача. В Lua це BoolValue: true або false."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "BoolValue, Changed і TweenService для дверей",
          content: "BoolValue — спеціальний об'єкт Roblox що зберігає true або false. Кладемо його в двері. BoolValue.Changed — подія яка спрацьовує коли значення змінилось. Двері рухаємо через TweenService вгору (відкрито) або вниз (закрито). Важливо: зберегти початкову позицію дверей до того як вони почнуть рухатись. Кулдаун на кнопку — щоб не відкривалось 10 разів підряд."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: DoorController",
          content: "Крок 1: створити Part Door (Anchored), Part DoorButton поруч. Крок 2: Script DoorController у ServerScriptService. Крок 3: BoolValue isOpen = false всередині Door. Крок 4: DoorButton.Touched → перемикаємо isOpen.Value. Крок 5: isOpen.Changed → Tween рухає двері вгору або вниз. Крок 6: кнопка стає зеленою коли відчинено і червоною коли зачинено. Бонус: двері автоматично зачиняються через 5 секунд."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Де у твоїй грі потрібні двері?",
          content: "Кожен учень демонструє свої двері. Запитуємо: чи потрібно щоб двері відкривались тільки якщо натиснути дві кнопки одночасно? Обговорюємо AND-логіку: if btn1.Value and btn2.Value then — це ускладнений варіант. Підсумок: двері + кнопки — це основа головоломок в іграх."
        }
      ],
      luaScript: `-- DoorController: кнопка відчиняє двері
-- Script у ServerScriptService

local TweenService = game:GetService("TweenService")

local button = workspace:FindFirstChild("DoorButton")
local door   = workspace:FindFirstChild("Door")

if not button or not door then
  warn("Потрібні DoorButton і Door у Workspace!")
  return
end

-- Запам'ятовуємо позиції: закрито і відкрито
local closedCFrame = door.CFrame
local openCFrame   = door.CFrame + Vector3.new(0, door.Size.Y + 0.5, 0)

-- Анімація руху дверей
local function animateDoor(open)
  local targetPos = open and openCFrame or closedCFrame
  local tween = TweenService:Create(
    door,
    TweenInfo.new(0.6, Enum.EasingStyle.Quad),
    { CFrame = targetPos }
  )
  tween:Play()
end

-- Стан: відкрито чи закрито
local isOpen = false

-- Оновлюємо вигляд кнопки і рухаємо двері
local function updateDoor()
  animateDoor(isOpen)
  if isOpen then
    button.BrickColor = BrickColor.new("Bright green")   -- зелена = відкрито
    print("Двері відчинились!")
  else
    button.BrickColor = BrickColor.new("Bright red")     -- червона = закрито
    print("Двері зачинились!")
  end
end

-- Кнопка: перемикаємо стан при торканні
local cooldown = false
button.Touched:Connect(function(hit)
  local humanoid = hit.Parent:FindFirstChildOfClass("Humanoid")
  if not humanoid or cooldown then return end

  cooldown = true
  isOpen = not isOpen   -- перемикаємо: true → false → true → ...
  updateDoor()
  task.wait(1)
  cooldown = false
end)

-- Початковий стан
button.BrickColor = BrickColor.new("Bright red")`,
      teacherTips: [
        "Двері проходять крізь стіни → Anchored = true обов'язково; TweenService не враховує фізичні колізії.",
        "animateDoor не спрацьовує при старті → Changed не викликається при ініціалізації; виклич updateDoor() в кінці скрипта окремо.",
        "Кілька гравців натискають одночасно → cooldown блокує всіх; для індивідуального cooldown потрібна таблиця userId.",
        "Двері відчиняються не в той бік → перевір що openCFrame рахується відносно door.CFrame, а не абсолютної позиції.",
        "Учень хоче дві кнопки → покажи AND-логіку: local btn1Active = false, local btn2Active = false; if btn1Active and btn2Active then isOpen = true."
      ]
    }
  },
  {
    id: 28,
    stage: 2,
    title: "Таблиці (Tables) в Lua",
    subtitle: "Масиви та словники: зберігаємо список платформ, список гравців",
    tech: ["table = {}", "table.insert()", "ipairs()", "pairs()"],
    difficulty: 3,
    detail: {
      goal: "Зрозуміти два типи таблиць в Lua і написати реєстр гравців де кожен гравець має своє ім'я, очки і кількість смертей.",
      prevLesson: "Урок 27: кнопки та двері — логіка стану через BoolValue.",
      nextLesson: "Урок 29: ProximityPrompt — підійшов і натиснув E щоб підібрати предмет.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Як зберігати дані про 10 гравців?",
          content: "Питання: якщо в грі 10 гравців і кожен має своє здоров'я — чи робити 10 окремих змінних? Здоров'я1, Здоров'я2... Здоров'я10? А якщо 100 гравців? Рішення: таблиця — це як шафа. Два варіанти шафи: пронумеровані полиці (масив): полиця 1, полиця 2, полиця 3 — зручно для списків. Підписані полиці (словник): полиця 'mario', полиця 'luigi' — зручно коли є ключ."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Масив і словник: синтаксис і перебір",
          content: "Масив: local fruits = {'яблуко', 'груша', 'банан'}. Доступ: fruits[1] (в Lua рахунок з 1, не з 0!). #fruits — кількість. table.insert(fruits, 'слива') — додати. ipairs(fruits) — пройтись по всіх по порядку. Словник: local player = {name='Hero', score=0, deaths=0}. Доступ: player.name або player['name']. pairs(player) — пройтись по всіх ключах. Таблиця в таблиці: можна вкладати як завгодно."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: реєстр гравців",
          content: "Крок 1: Script у ServerScriptService. Крок 2: словник registry де ключ = UserId гравця, значення = {name, score, deaths}. Крок 3: Players.PlayerAdded → додати гравця в registry. Крок 4: Players.PlayerRemoving → вивести статистику гравця перед виходом. Крок 5: функція printLeaderboard() — виводить всіх гравців відсортованих за очками. Крок 6 (бонус): масив патрульних точок для майбутнього ворога — 4 кути карти."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Де ми вже використовували таблиці?",
          content: "Разом переглядаємо попередні уроки: checkpoints (урок 24) — це словник! hitCooldown (урок 26) — теж словник! Учні це вже писали і не знали що це таблиці. Висновок: таблиці — найголовніша структура даних у Lua. Все що стосується 'даних кількох гравців' — це таблиця."
        }
      ],
      luaScript: `-- PlayerRegistry: таблиця з даними всіх гравців
-- Script у ServerScriptService

local Players = game:GetService("Players")

-- Наш реєстр: для кожного гравця зберігаємо дані
-- registry[userId] = { name, score, deaths }
local registry = {}

-- Гравець зайшов — додаємо в реєстр
local function onPlayerAdded(player)
  registry[player.UserId] = {
    name   = player.Name,
    score  = 0,
    deaths = 0
  }
  print(player.Name .. " доданий в реєстр!")
  print("Зараз в грі: " .. #Players:GetPlayers() .. " гравців")
end

-- Вивести таблицю лідерів
local function printLeaderboard()
  -- Збираємо дані в масив щоб посортувати
  local list = {}
  for _, data in pairs(registry) do
    table.insert(list, data)
  end

  -- Сортуємо від найбільших очок до найменших
  table.sort(list, function(a, b)
    return a.score > b.score
  end)

  print("=== ЛІДЕРБОРД ===")
  for i, data in ipairs(list) do
    print(i .. ". " .. data.name .. " — " .. data.score .. " очок, смертей: " .. data.deaths)
  end
  print("=================")
end

-- Гравець виходить — виводимо статистику
local function onPlayerRemoving(player)
  local data = registry[player.UserId]
  if data then
    print(player.Name .. " виходить. Очки: " .. data.score)
    registry[player.UserId] = nil  -- видаляємо з реєстру
  end
  printLeaderboard()
end

Players.PlayerAdded:Connect(onPlayerAdded)
Players.PlayerRemoving:Connect(onPlayerRemoving)

-- Додати очки гравцю (можна викликати з інших скриптів)
local function addScore(player, points)
  local data = registry[player.UserId]
  if data then
    data.score = data.score + points
    print(player.Name .. " отримав " .. points .. " очок!")
  end
end

-- Бонус: масив точок для патрулювання ворога
local patrolPoints = {
  Vector3.new(0,  5,  0),   -- кут 1
  Vector3.new(20, 5,  0),   -- кут 2
  Vector3.new(20, 5, 20),   -- кут 3
  Vector3.new(0,  5, 20),   -- кут 4
}
print("Точок патрулювання: " .. #patrolPoints)`,
      teacherTips: [
        "Індексація з 1 → в Lua масив починається з [1], не з [0] як у Python або JS; часта помилка якщо учень знайомий з іншими мовами.",
        "ipairs vs pairs → ipairs для масивів (з порядком), pairs для словників (ключ-значення); якщо ipairs не проходить всі елементи — скоріш за все є nil у середині.",
        "registry[userId] дає помилку → якщо гравця ще немає в реєстрі і ми звертаємось до data.score — помилка nil; завжди перевіряй if registry[userId] then.",
        "table.sort змінює оригінальну таблицю → якщо це проблема — спочатку скопіюй через table.clone або цикл.",
        "Учень хоче видалити зі словника → просто registry[userId] = nil; для масиву — table.remove(arr, index)."
      ]
    }
  },
  {
    id: 29,
    stage: 2,
    title: "Взаємодія: ProximityPrompt",
    subtitle: "Підійди та натисни E — підбираємо предмет або відкриваємо скриньку",
    tech: ["ProximityPrompt", "Triggered event", "MaxActivationDistance"],
    difficulty: 3,
    detail: {
      goal: "Додати до предмета або скриньки ProximityPrompt щоб гравець міг взаємодіяти клавішею E — підібрати меч, відкрити скриню, ввімкнути ліхтар.",
      prevLesson: "Урок 28: таблиці — навчились зберігати дані кількох гравців.",
      nextLesson: "Урок 30: монети та зірки — предмети що зникають і рахуються.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Кнопка E у кожній RPG — як вона працює?",
          content: "Питання до класу: в яких іграх ти натискаєш E або F щоб щось зробити? (Minecraft — зібрати, Zelda — поговорити, Among Us — виконати задачу). Аналогія: це як дверний дзвінок. Підходиш до дверей — з'являється напис 'Натисни E'. Натискаєш — щось відбувається. Roblox має вбудований інструмент саме для цього: ProximityPrompt. Не треба нічого програмувати вручну — просто вставив і налаштував."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "ProximityPrompt: вставив і працює",
          content: "ProximityPrompt — об'єкт який вставляється дочірнім до будь-якого Part або Model. Roblox сам показує підказку на екрані коли гравець підходить близько. Властивості: ActionText — текст на кнопці ('Підібрати', 'Відкрити', 'Говорити'). ObjectText — назва предмета. MaxActivationDistance — як далеко гравець повинен підійти (за замовчуванням 10). KeyboardKeyCode — яку клавішу натиснути (E за замовчуванням). Подія Triggered — спрацьовує коли натиснули."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: скринька зі скарбом",
          content: "Крок 1: створити Part або Model TreasureChest у Workspace. Крок 2: вставити ProximityPrompt дочірнім до нього, налаштувати ActionText = 'Відкрити', ObjectText = 'Скринька зі скарбом'. Крок 3: Script дочірній до скрині — prompt.Triggered:Connect(). Крок 4: при відкритті — додати 50 очок гравцю, показати ефект (колір, PointLight), вивести повідомлення. Крок 5: зробити щоб скринька відкривалась тільки один раз (локальна змінна opened = false). Крок 6 (бонус): різні скриньки дають різні нагороди — NumberValue всередині кожної."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Де у твоїй грі є що підбирати або з чим говорити?",
          content: "Кожен учень думає: що у своїй грі він може зробити через ProximityPrompt? Меч у підземеллі, NPC що дає квест, важіль що відчиняє потаємний прохід. Записуємо ідеї. Голосуємо — яка найкреативніша. Підсумок: ProximityPrompt перетворює звичайний предмет на інтерактивний елемент гри."
        }
      ],
      luaScript: `-- TreasureChest: скринька що відкривається клавішею E
-- Script дочірній до Part або Model (TreasureChest) у Workspace

local Players = game:GetService("Players")

local chest  = script.Parent
local opened = false   -- скринька відкривається тільки один раз

-- Знаходимо ProximityPrompt (він має бути вставлений вручну у Studio)
local prompt = chest:FindFirstChildOfClass("ProximityPrompt")
if not prompt then
  -- Якщо забули вставити — створюємо автоматично
  prompt = Instance.new("ProximityPrompt", chest)
  prompt.ActionText  = "Відкрити"
  prompt.ObjectText  = "Скринька зі скарбом"
  prompt.MaxActivationDistance = 8
end

-- Додати очки гравцю
local function addScore(player, points)
  local stats = player:FindFirstChild("leaderstats")
  if stats then
    local score = stats:FindFirstChild("Score")
    if score then
      score.Value = score.Value + points
    end
  end
end

-- Що відбувається коли гравець натискає E
prompt.Triggered:Connect(function(player)
  if opened then
    print(player.Name .. " спробував відкрити вже відкриту скриньку")
    return
  end

  opened = true
  prompt.Enabled = false   -- прибрати підказку

  -- Нагорода!
  local reward = 50
  addScore(player, reward)
  print(player.Name .. " відкрив скриньку і отримав " .. reward .. " очок!")

  -- Візуальний ефект: скринька спалахує золотим
  chest.BrickColor = BrickColor.new("Bright yellow")
  local light = Instance.new("PointLight", chest)
  light.Brightness = 8
  light.Color = Color3.fromRGB(255, 200, 0)
  light.Range = 12

  -- Прибрати ефект через 2 секунди
  task.wait(2)
  light:Destroy()
  chest.BrickColor = BrickColor.new("Dark orange")
end)`,
      teacherTips: [
        "Підказка не з'являється → переконайся що ProximityPrompt вставлений дочірнім до Part або Model, а не у ServerScriptService.",
        "Triggered спрацьовує двічі → opened = true має стояти першим рядком у функції, до будь-яких task.wait().",
        "Гравець отримує очки але Leaderboard не показується → у Stage 2 ще не налаштовано leaderstats; поясни що addScore поки просто готова функція.",
        "Хочу змінити клавішу → KeyboardKeyCode = Enum.KeyCode.F — будь-яка клавіша; GamepadKeyCode для джойстика.",
        "Бонус з різними нагородами → NumberValue 'Reward' дочірнім до Part, в скрипті читаємо chest:FindFirstChild('Reward').Value."
      ]
    }
  },
  {
    id: 30,
    stage: 2,
    title: "Колекційні предмети (Collectibles)",
    subtitle: "Монети або зірки, які зникають при підборі та рахуються",
    tech: ["Touched", "Destroy()", "leaderstats intro", "Folder in Player"],
    difficulty: 3,
    detail: {
      goal: "Зробити монети що зникають коли гравець торкається, і табло з очками leaderstats яке всі бачать на екрані.",
      prevLesson: "Урок 29: ProximityPrompt — взаємодія клавішею E.",
      nextLesson: "Урок 31: система здоров'я — аптечки та автовідновлення.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Монети в іграх — навіщо вони взагалі?",
          content: "Питання: навіщо збирати монети в Mario, зірки в Crash Bandicoot, кристали в Sonic? Це не просто цифри — це мотивація досліджувати карту, ризикувати заради нагороди, змагатись з друзями. Аналогія: монети як наклейки в щоденнику — кожна дає відчуття маленької перемоги. Обговорюємо: скільки монет варто поставити на карті і де саме?"
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Destroy(), leaderstats і папка гравця",
          content: "instance:Destroy() — видалити об'єкт зі гри назавжди. Після Destroy більше не існує. leaderstats — спеціальна папка (Folder) всередині Player, яку Roblox автоматично показує у верхньому правому куті. Називається рівно leaderstats — регістр важливий! Всередині IntValue або NumberValue з назвою — це і буде стовпець у таблиці лідерів. Дебаунс через Destroy: як тільки монета видалена — повторний Touched неможливий, дебаунс вже не потрібен."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: монети + табло очків",
          content: "Крок 1: Script у ServerScriptService — LeaderboardSetup. Players.PlayerAdded → створити Folder 'leaderstats', всередині IntValue 'Coins' = 0. Крок 2: у Workspace створити папку Coins, всередині кілька маленьких жовтих Part. Крок 3: Script CoinCollector — для кожної монети підключити Touched. При торканні: +1 до Coins, Destroy() монету. Крок 4: плейтест — збираємо монети і бачимо як табло оновлюється в реальному часі. Крок 5 (бонус): монета обертається через while true do + task.wait() зміна CFrame."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Скільки монет зібрали за 2 хвилини?",
          content: "Два хвилинний спринт: хто збере більше монет? Дивимось на Leaderboard. Обговорюємо: де розмістити монети щоб гравець хотів їх збирати — не занадто легко, не занадто важко. Правило: монета має бути видима але трохи «не по дорозі». Підсумок: Leaderboard + предмети = базова петля геймплею."
        }
      ],
      luaScript: `-- CoinSystem: монети + таблиця лідерів
-- Script у ServerScriptService

local Players = game:GetService("Players")

-- Крок 1: створити Leaderboard для кожного гравця
local function setupLeaderboard(player)
  local stats = Instance.new("Folder")
  stats.Name   = "leaderstats"   -- ТОЧНО така назва, Roblox сам покаже на екрані
  stats.Parent = player

  local coins = Instance.new("IntValue")
  coins.Name   = "Монети"
  coins.Value  = 0
  coins.Parent = stats
end

Players.PlayerAdded:Connect(setupLeaderboard)

-- Крок 2: підключити всі монети з папки
local function setupCoins()
  local coinsFolder = workspace:FindFirstChild("Coins")
  if not coinsFolder then
    warn("Створи папку Coins у Workspace і поклади туди жовті Part!")
    return
  end

  for _, coin in ipairs(coinsFolder:GetChildren()) do
    if coin:IsA("BasePart") then

      coin.Touched:Connect(function(hit)
        local character = hit.Parent
        local humanoid  = character:FindFirstChildOfClass("Humanoid")
        if not humanoid or humanoid.Health <= 0 then return end

        local player = Players:GetPlayerFromCharacter(character)
        if not player then return end

        -- Додаємо монету гравцю
        local stats = player:FindFirstChild("leaderstats")
        if stats then
          local coins = stats:FindFirstChild("Монети")
          if coins then
            coins.Value = coins.Value + 1
            print(player.Name .. " зібрав монету! Разом: " .. coins.Value)
          end
        end

        -- Видаляємо монету (дебаунс не потрібен — монети вже немає!)
        coin:Destroy()
      end)

    end
  end
end

-- Запускаємо після невеликої паузи щоб Workspace завантажився
task.wait(1)
setupCoins()`,
      teacherTips: [
        "Leaderboard не з'являється → папка має називатись ТОЧНО leaderstats — маленькі букви, без пробілів, без помилок.",
        "Монета дає очки кілька разів → без Destroy() Touched спрацьовує безліч разів; якщо Destroy є — це неможливо; перевір чи він насправді викликається.",
        "Монети зникають але Leaderboard не оновлюється → stats або coins повертає nil; додай print щоб перевірити що знаходить FindFirstChild.",
        "Аналогія для Destroy() → це як вирвати сторінку з книги — сторінки більше немає, не можна читати двічі.",
        "Монети не обертаються у бонусі → while true do змінює coin.CFrame * CFrame.Angles(0, math.rad(2), 0) кожні 0.05 сек; але після Destroy це зупиниться автоматично."
      ]
    }
  },
  {
    id: 31,
    stage: 2,
    title: "Система здоров'я та відновлення",
    subtitle: "HealthBar у грі, автовідновлення здоров'я та зілля лікування",
    tech: ["Humanoid.Health", "Humanoid.MaxHealth", "HealthChanged event"],
    difficulty: 3,
    detail: {
      goal: "Зробити аптечки що лікують гравця і відключити стандартне авто-відновлення здоров'я Roblox щоб контролювати його самостійно.",
      prevLesson: "Урок 30: монети та Leaderboard — предмети що зникають і рахуються.",
      nextLesson: "Урок 32: перший NPC — ворог або охоронець що реагує на гравця.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Здоров'я у іграх — більше ніж просто цифра",
          content: "Питання: як по-різному показують здоров'я в іграх? Червона смужка (HP Bar), серця (Zelda), броня (GTA), відсотки (Fortnite). Чому дизайн HP Bar важливий? Коли смужка майже пуста — серце б'ється швидше. Це не просто число — це емоція. Аналогія: здоров'я персонажа як заряд телефону. Аптечка = зарядний кабель. Зілля лікування = павербанк. А авто-відновлення = телефон що сам заряджається з часом."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Humanoid.Health і контроль відновлення",
          content: "Humanoid.Health — поточне здоров'я (0 до MaxHealth). Humanoid.MaxHealth — максимум, за замовчуванням 100. Humanoid.HealthChanged — подія яка спрацьовує кожного разу коли здоров'я змінюється. Roblox за замовчуванням сам відновлює здоров'я. Щоб вимкнути: знайти StarterPlayer → StarterCharacterScripts → Health Script і вимкнути або видалити. Або в скрипті встановити Humanoid.HealthRegenRate = 0. Лікуємо через Humanoid.Health = math.min(humanoid.Health + amount, humanoid.MaxHealth) — щоб не перевищити максимум."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: аптечки на карті",
          content: "Крок 1: вимкнути авто-відновлення — LocalScript у StarterCharacterScripts, Humanoid.HealthRegenRate = 0. Крок 2: у Workspace папка HealthPacks, всередині зелені Part. Крок 3: Script — кожна аптечка при Touched лікує на 30 HP, зникає і повертається через 10 секунд. Крок 4 (бонус): аптечка обмежена кулдауном на гравця — одна людина не може взяти аптечку двічі підряд менш ніж за 3 сек. Крок 5 (бонус 2): аптечка пульсує (змінює розмір через TweenService) щоб привернути увагу."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Скільки аптечок потрібно на карті?",
          content: "Плейтест: навмисно беремо шкоду від шипів (урок 26) і шукаємо аптечки. Запитуємо: достатньо їх? Чи знаходяться там де потрібно? Золоте правило: аптечка має бути поруч після небезпечної зони, але не перед нею. Підсумок: баланс здоров'я — одна з найважливіших механік ігрового дизайну."
        }
      ],
      luaScript: `-- HealthSystem: аптечки що лікують і повертаються
-- Script у ServerScriptService

local Players = game:GetService("Players")

-- Скільки HP дає кожна аптечка
local HEAL_AMOUNT  = 30
-- Через скільки секунд аптечка повертається
local RESPAWN_TIME = 10

-- Підключити одну аптечку
local function bindHealthPack(pack)
  local active = true   -- аптечка доступна

  pack.Touched:Connect(function(hit)
    if not active then return end   -- вже підібрана — чекаємо

    local character = hit.Parent
    local humanoid  = character:FindFirstChildOfClass("Humanoid")
    if not humanoid or humanoid.Health <= 0 then return end

    -- Перевіряємо чи дійсно потрібне лікування
    if humanoid.Health >= humanoid.MaxHealth then return end

    active = false   -- блокуємо повторне торкання

    -- Лікуємо! math.min щоб не перевищити максимум
    local healed = math.min(HEAL_AMOUNT, humanoid.MaxHealth - humanoid.Health)
    humanoid.Health = humanoid.Health + healed

    local player = Players:GetPlayerFromCharacter(character)
    if player then
      print(player.Name .. " підібрав аптечку, відновив " .. healed .. " HP")
    end

    -- Аптечка зникає
    pack.Transparency = 1
    pack.CanCollide   = false

    -- Через RESPAWN_TIME повертається
    task.wait(RESPAWN_TIME)
    pack.Transparency = 0
    pack.CanCollide   = true
    active = true
    print("Аптечка повернулась!")
  end)
end

-- Підключаємо всі аптечки з папки
local folder = workspace:FindFirstChild("HealthPacks")
if folder then
  for _, pack in ipairs(folder:GetChildren()) do
    if pack:IsA("BasePart") then
      bindHealthPack(pack)
    end
  end
else
  warn("Створи папку HealthPacks у Workspace!")
end`,
      teacherTips: [
        "Авто-відновлення не вимикається → знайди у StarterPlayer → StarterCharacterScripts стандартний скрипт Health і вимкни Enabled = false або постав HealthRegenRate = 0 у LocalScript.",
        "Аптечка лікує мертвого гравця → humanoid.Health <= 0 перевірка обов'язкова; без неї мертвий гравець може 'підібрати' аптечку.",
        "Лікування перевищує максимум → math.min(amount, MaxHealth - Health) вирішує; аналогія: не можна налити більше ніж вміщує стакан.",
        "Аптечка зникає але не повертається → task.spawn() потрібен якщо хочеш щоб гравець міг торкатись інших аптечок поки ця відновлюється.",
        "Учень хоче різні типи аптечок (мала/велика) → NumberValue 'HealAmount' дочірнім до Part, читаємо pack:FindFirstChild('HealAmount').Value."
      ]
    }
  },
  {
    id: 32,
    stage: 2,
    title: "NPC: простий ворог або охоронець",
    subtitle: "Базовий NPC, що стоїть та завдає шкоди гравцям, що підходять",
    tech: ["Model with Humanoid", "FindFirstChild()", "Magnitude distance check"],
    difficulty: 4,
    detail: {
      goal: "Зробити NPC-охоронця що стоїть на місці і б'є гравців які підходять надто близько — як сторожовий пес на ланцюгу.",
      prevLesson: "Урок 31: аптечки та система здоров'я — лікування і кулдаун.",
      nextLesson: "Урок 33: анімації — оживляємо персонажа рухами бігу і атаки.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "NPC — персонаж без гравця за кермом",
          content: "Питання: назви NPC з улюблених ігор. Торговець у Minecraft, охоронець у GTA, Боузер у Mario. NPC = Non-Player Character, персонаж яким керує комп'ютер, а не людина. Аналогія: NPC — це актор у фільмі. Гравець — головний герой, NPC — всі інші. Сьогодні зробимо найпростішого NPC: він стоїть і якщо ти підійдеш занадто близько — вдарить. Як сторожовий пес на ланцюгу."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Model, Humanoid і перевірка відстані",
          content: "NPC — це Model з Humanoid всередині, як і гравець. Різниця: ним керує скрипт, а не людина. Magnitude — довжина вектора, тобто відстань між двома точками. (posA - posB).Magnitude — відстань між A і B. Якщо відстань менше 10 — гравець близько. RunService.Heartbeat — подія що спрацьовує кожен кадр (60 разів на секунду). Через неї перевіряємо відстань постійно. Кулдаун атаки — щоб NPC не бив 60 разів на секунду."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: охоронець зони",
          content: "Крок 1: у Workspace створити Model 'Guard'. Всередині: Part 'HumanoidRootPart' (Anchored), Part 'Head', Humanoid. Або імпортувати стандартного Roblox-манекена через Plugins → Rig Builder. Крок 2: Script дочірній до Guard. Крок 3: RunService.Heartbeat — кожен кадр перевіряємо чи є гравці ближче ніж ATTACK_RANGE. Крок 4: якщо є — TakeDamage(10) з кулдауном 1 сек. Крок 5: охоронець стає червоним коли атакує і сірим коли спокійний. Бонус: кілька охоронців у папці Guards — підключити всіх одним циклом."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Де поставити охоронця щоб він мав сенс?",
          content: "Кожен учень думає: де у їхній грі охоронець буде логічним? Перед скарбом, біля дверей, у лабіринті. Обговорюємо: як дати гравцю шанс пройти? Поставити аптечку поруч, зробити обхідний шлях, дати можливість відволікти охоронця. Підсумок: NPC без слабкого місця — несправедливий. У кожного охоронця має бути спосіб його обійти."
        }
      ],
      luaScript: `-- GuardNPC: охоронець що б'є гравців які підходять близько
-- Script дочірній до Model (Guard) у Workspace

local RunService = game:GetService("RunService")
local Players    = game:GetService("Players")

local guard = script.Parent
local root  = guard:FindFirstChild("HumanoidRootPart")

-- Якщо немає HumanoidRootPart — виходимо
if not root then
  warn("У Guard немає HumanoidRootPart!")
  return
end

local ATTACK_RANGE = 8    -- відстань атаки (як ланцюг у собаки)
local ATTACK_DAMAGE = 15  -- шкода за удар
local ATTACK_COOLDOWN = 1 -- секунд між ударами

-- Для кожного гравця запам'ятовуємо коли останній раз вдарили
local lastAttack = {}

-- Кожен кадр перевіряємо відстань до гравців
RunService.Heartbeat:Connect(function()
  for _, player in ipairs(Players:GetPlayers()) do
    local character = player.Character
    if not character then continue end

    local playerRoot = character:FindFirstChild("HumanoidRootPart")
    local humanoid   = character:FindFirstChildOfClass("Humanoid")
    if not playerRoot or not humanoid then continue end
    if humanoid.Health <= 0 then continue end

    -- Рахуємо відстань між охоронцем і гравцем
    local distance = (root.Position - playerRoot.Position).Magnitude

    if distance <= ATTACK_RANGE then
      -- Гравець у зоні атаки!
      local now = tick()
      if (lastAttack[player.UserId] or 0) + ATTACK_COOLDOWN <= now then
        lastAttack[player.UserId] = now
        humanoid:TakeDamage(ATTACK_DAMAGE)
        guard.BrickColor = BrickColor.new("Bright red")   -- охоронець злий
        print("Охоронець вдарив " .. player.Name .. "!")
      end
    else
      guard.BrickColor = BrickColor.new("Medium stone grey")  -- спокійний
    end
  end
end)`,
      teacherTips: [
        "Magnitude — незнайоме слово → поясни: уяви мотузку між двома точками; Magnitude — довжина цієї мотузки.",
        "NPC б'є крізь стіни → Magnitude рахує пряму відстань без урахування перешкод; для перевірки через стіни потрібен Raycast (Stage 3).",
        "Heartbeat надто часто → кулдаун lastAttack вирішує; без нього NPC бив би 60 разів на секунду.",
        "Rig Builder не знаходиться → Plugins → Rig Builder або вставити R6/R15 манекен вручну через Model.",
        "Охоронець не реагує → перевір що HumanoidRootPart є у Model і що скрипт є дочірнім до цього Model."
      ]
    }
  },
  {
    id: 33,
    stage: 2,
    title: "Анімації персонажа",
    subtitle: "Завантажуємо та відтворюємо анімації бігу, стрибка та атаки",
    tech: ["Animator", "AnimationTrack", "LoadAnimation()", "Play() / Stop()"],
    difficulty: 4,
    detail: {
      goal: "Завантажити анімацію з Roblox і зіграти її через скрипт — коли гравець натискає кнопку або виконує дію.",
      prevLesson: "Урок 32: NPC-охоронець що перевіряє відстань і атакує.",
      nextLesson: "Урок 34: конфіг-значення — виносимо налаштування у Value-об'єкти щоб легко редагувати.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Анімація — душа персонажа",
          content: "Показуємо два персонажі: один стоїть як стовп і рухається, другий має анімації ходьби, стрибка, атаки. Питання: який здається живішим? Аналогія: персонаж без анімацій — це як маріонетка без ниток. Додати анімацію = додати ниточки. Сьогодні дізнаємось як Roblox зберігає і відтворює анімації, і зробимо щоб наш персонаж програвав їх за командою скрипту."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Animation, Animator і AnimationTrack",
          content: "Animation — об'єкт що містить ID анімації з Roblox каталогу або власної. AnimationId — числовий ID, виглядає як rbxassetid://507767714. Animator — компонент всередині Humanoid що вміє відтворювати анімації. animator:LoadAnimation(animation) — завантажує і повертає AnimationTrack. track:Play() — запустити. track:Stop() — зупинити. track.Looped — чи повторюється анімація. Looped = true для бігу, false для удару. Roblox має безкоштовні анімації: пошук у каталозі або Avatar Shop."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: анімація атаки при натисканні F",
          content: "Крок 1: знайти ID анімації удару у Roblox каталозі (або використати стандартний rbxassetid://522635514 — punch). Крок 2: LocalScript у StarterCharacterScripts. Крок 3: отримати Humanoid → Animator. Крок 4: створити Animation, встановити AnimationId. Крок 5: LoadAnimation → track. Крок 6: UserInputService.InputBegan — при натисканні F грати анімацію. Крок 7 (бонус): анімація бігу — перевіряти Humanoid.MoveDirection і вмикати/вимикати."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Показуємо анімації одне одному",
          content: "Кожен учень демонструє свою анімацію. Питання: чи анімація підходить до жанру гри? Для хоррору — повільна і важка. Для аркади — швидка і весела. Обговорюємо: анімація — це частина жанру, а не просто декор. Підсумок: анімації = мова тіла персонажа."
        }
      ],
      luaScript: `-- AnimationController: анімація атаки при натисканні F
-- LocalScript у StarterCharacterScripts

local UserInputService = game:GetService("UserInputService")
local Players          = game:GetService("Players")

local player    = Players.LocalPlayer
local character = player.Character or player.CharacterAdded:Wait()
local humanoid  = character:WaitForChild("Humanoid")
local animator  = humanoid:WaitForChild("Animator")

-- Завантажуємо анімацію удару
-- Замість цього ID вставте свій з каталогу Roblox
local punchAnim = Instance.new("Animation")
punchAnim.AnimationId = "rbxassetid://522635514"

local punchTrack = animator:LoadAnimation(punchAnim)
punchTrack.Looped = false   -- удар не повторюється

-- Кулдаун щоб не спамити анімацію
local canPunch = true

UserInputService.InputBegan:Connect(function(input, processed)
  if processed then return end   -- ігноруємо якщо гравець друкує в чаті

  if input.KeyCode == Enum.KeyCode.F and canPunch then
    canPunch = false
    punchTrack:Play()
    print("БАМ! Удар!")

    -- Чекаємо поки анімація закінчиться
    punchTrack.Stopped:Wait()
    canPunch = true
  end
end)

-- Бонус: анімація бігу
local runAnim  = Instance.new("Animation")
runAnim.AnimationId = "rbxassetid://507767714"
local runTrack = animator:LoadAnimation(runAnim)
runTrack.Looped = true

-- Вмикаємо біг коли персонаж рухається
humanoid:GetPropertyChangedSignal("MoveDirection"):Connect(function()
  if humanoid.MoveDirection.Magnitude > 0 then
    if not runTrack.IsPlaying then runTrack:Play() end
  else
    runTrack:Stop()
  end
end)`,
      teacherTips: [
        "Анімація не грається → перевір що AnimationId правильний і що animator = humanoid:WaitForChild('Animator'), а не просто FindFirstChild.",
        "Анімація грається але не видно → LocalScript керує тільки локальним клієнтом; для показу іншим гравцям потрібен RemoteEvent (Stage 3).",
        "Looped = true для удару → удар тоді не зупиниться; Looped = false для одноразових анімацій, true для циклічних (біг, плавання).",
        "punchTrack.Stopped:Wait() зависає → якщо анімація Looped = true, Stopped ніколи не спрацює; використовуй task.wait(punchTrack.Length) натомість.",
        "Де знайти ID анімацій → Avatar Shop → Animations; або toolbox у Studio → Animations; безкоштовні анімації Roblox: пошук 'R15 Animate'."
      ]
    }
  },
  {
    id: 34,
    stage: 2,
    title: "StringValues та конфігурація рівня",
    subtitle: "Виносимо налаштування в окремі об'єкти-конфіги. Гнучке редагування",
    tech: ["StringValue / NumberValue / BoolValue", "Instance:FindFirstChild()", "Value property"],
    difficulty: 3,
    detail: {
      goal: "Навчитись виносити всі налаштування гри у Value-об'єкти щоб змінювати складність і поведінку не торкаючись скрипту.",
      prevLesson: "Урок 33: анімації — LoadAnimation і AnimationTrack.",
      nextLesson: "Урок 35: дебаггінг — читаємо помилки і знаходимо баги через print і warn.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Налаштування гри — де вони живуть?",
          content: "Питання: якщо хочеш змінити швидкість гравця з 16 на 20 — де це написано? У скрипті, в глибині коду. А якщо таких налаштувань 50? Знаходити кожне у коді — це як шукати один олівець у ящику з 100 олівцями. Аналогія: Value-об'єкти — це пульт керування. Всі важливі кнопки на одному місці. Не треба лізти в код — просто змінив число на пульті. Навіть не-програміст зможе налаштувати гру."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "NumberValue, StringValue, BoolValue як конфіг",
          content: "NumberValue — зберігає число (швидкість, шкода, кількість). StringValue — зберігає текст (назва рівня, повідомлення). BoolValue — зберігає true/false (чи ввімкнений режим, чи є туман). Всі три — звичайні об'єкти у Studio, можна вставити як дітей до будь-якого Part або Model. Читаємо в скрипті: object:FindFirstChild('SpeedValue').Value. Змінюємо прямо у Properties вікні без перезапуску скрипту. Папка GameConfig у ServerStorage — гарне місце для всіх конфігів."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: GameConfig пульт керування",
          content: "Крок 1: у ServerStorage створити Folder GameConfig. Всередині: NumberValue 'PlayerSpeed' = 20, NumberValue 'JumpPower' = 60, NumberValue 'CoinValue' = 5, BoolValue 'FogEnabled' = false, StringValue 'LevelName' = 'Рівень 1'. Крок 2: Script у ServerScriptService що читає всі ці значення і застосовує: встановлює швидкість гравцям, вмикає туман якщо FogEnabled = true. Крок 3: змінити значення у Studio Properties і перезапустити — перевірити що все змінилось. Бонус: NumberValue.Changed → автоматично оновити гравців без рестарту."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Які налаштування вашої гри варто винести на пульт?",
          content: "Кожен учень думає: що у своїй грі він постійно змінює і шукає у коді? Швидкість, шкода пасток, час зникання платформ, кількість монет. Записуємо список. Виносимо найважливіше у конфіг. Підсумок: гарний код — це код де налаштування відділені від логіки."
        }
      ],
      luaScript: `-- GameConfig: читаємо налаштування з Value-об'єктів
-- Script у ServerScriptService

local Players       = game:GetService("Players")
local ServerStorage = game:GetService("ServerStorage")

-- Знаходимо папку з конфігом
local config = ServerStorage:FindFirstChild("GameConfig")
if not config then
  warn("Створи папку GameConfig у ServerStorage!")
  return
end

-- Читаємо значення (з запасним варіантом якщо не знайдено)
local function getConfig(name, default)
  local val = config:FindFirstChild(name)
  if val then
    return val.Value
  else
    warn("Конфіг '" .. name .. "' не знайдено, використовую: " .. tostring(default))
    return default
  end
end

local PLAYER_SPEED  = getConfig("PlayerSpeed", 16)
local JUMP_POWER    = getConfig("JumpPower",   50)
local COIN_VALUE    = getConfig("CoinValue",   5)
local FOG_ENABLED   = getConfig("FogEnabled",  false)
local LEVEL_NAME    = getConfig("LevelName",   "Без назви")

print("=== Налаштування рівня: " .. LEVEL_NAME .. " ===")
print("Швидкість гравця: " .. PLAYER_SPEED)
print("Висота стрибка:   " .. JUMP_POWER)
print("Ціна монети:      " .. COIN_VALUE)
print("Туман:            " .. tostring(FOG_ENABLED))

-- Застосовуємо швидкість до кожного нового гравця
Players.PlayerAdded:Connect(function(player)
  player.CharacterAdded:Connect(function(character)
    local humanoid = character:WaitForChild("Humanoid")
    humanoid.WalkSpeed = PLAYER_SPEED
    humanoid.JumpPower = JUMP_POWER
    print(player.Name .. ": швидкість " .. PLAYER_SPEED .. ", стрибок " .. JUMP_POWER)
  end)
end)

-- Вмикаємо туман якщо налаштовано
if FOG_ENABLED then
  game:GetService("Lighting").FogEnd   = 100
  game:GetService("Lighting").FogStart = 10
  print("Туман увімкнено!")
end`,
      teacherTips: [
        "Навіщо не просто писати числа у скрипті → аналогія: пульт керування vs лізти всередину телевізора щоб змінити гучність.",
        "FindFirstChild повертає nil → написали назву з помилкою або не в тому місці; функція getConfig з запасним значенням рятує від краша.",
        "Value не оновлюється в рантаймі → змінивши Value у Studio Properties під час плейтесту — скрипт вже прочитав старе значення; для динамічного оновлення використай .Changed.",
        "BoolValue.Value = false але туман увімкнений → перевір що if FOG_ENABLED then перевіряє саме .Value, а не сам об'єкт (об'єкт завжди truthy).",
        "Де краще тримати GameConfig → ServerStorage (недоступний клієнту), або окремий ModuleScript (Stage 3 підхід)."
      ]
    }
  },
  {
    id: 35,
    stage: 2,
    title: "Дебаггінг і Output: пошук помилок",
    subtitle: "Читаємо помилки в Output, використовуємо print() для відстеження логіки",
    tech: ["print()", "warn()", "error()", "Output panel", "pcall()"],
    difficulty: 3,
    detail: {
      goal: "Навчитись читати повідомлення у Output, розуміти червоні помилки, і самостійно знаходити баги через print-дебаггінг.",
      prevLesson: "Урок 34: Value-конфіги — налаштування гри без зміни коду.",
      nextLesson: "Урок 36: фінальний плейтест Stage 2 — тестуємо всі механіки разом.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Помилки — це нормально. Всі роблять помилки",
          content: "Запитуємо: у кого за цей курс хоч раз зависала гра або щось не працювало? (всі піднімають руки). Чи означає це що ви погані програмісти? НІ! Навіть досвідчені розробники витрачають половину часу на пошук помилок. Аналогія: помилка у коді — як опечатка у тексті. Комп'ютер читає дослівно і не здогадується що ти мав на увазі. Наша задача — навчитись читати що каже комп'ютер і розуміти його."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Output: три кольори — три значення",
          content: "Output — вікно де Roblox розповідає що відбувається. Білий текст — print(), звичайне повідомлення. Жовтий текст — warn(), попередження: щось підозріле але не критичне. Червоний текст — помилка: скрипт зупинився! Червоний завжди показує: назву скрипту, номер рядка, опис помилки. Читаємо зліва направо: Script:5 — рядок 5 у скрипті. 'attempt to index nil' — намагались звернутись до nil як до об'єкта. pcall() — запустити код безпечно: якщо помилка — не зупиняємось, а обробляємо її."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: детектив по помилках",
          content: "Частина 1 — Навмисні помилки: вчитель показує 5 зламаних скриптів на проекторі. Учні читають Output і кажуть де помилка і чому. Частина 2 — Print-дебаггінг: беремо будь-який скрипт з попередніх уроків що не працює. Додаємо print() перед кожним важливим кроком щоб побачити де саме зупиняється виконання. Частина 3: pcall() — обгортаємо небезпечний код щоб гра не крашилась. Бонус: warn() для власних попереджень у GameConfig."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Обмінюємось зламаними скриптами",
          content: "Кожен учень навмисно ламає один свій скрипт (прибирає end, або пише = замість ==) і міняється з сусідом. Завдання: знайти помилку через Output за 3 хвилини. Хто знайшов — пояснює де було і чому. Підсумок: дебаггінг — це навичка яка з часом стає автоматичною. Кожна помилка вчить."
        }
      ],
      luaScript: `-- DebugDemo: демонстрація print, warn, error і pcall
-- Script у ServerScriptService

-- 1. print() — звичайне повідомлення (білий текст)
print("Скрипт запустився!")

-- 2. warn() — попередження (жовтий текст)
local config = workspace:FindFirstChild("GameConfig")
if not config then
  warn("GameConfig не знайдено — використовую стандартні значення")
end

-- 3. Читаємо де помилка: спробуємо звернутись до nil
-- Це дасть червону помилку: attempt to index nil with 'Name'
-- local broken = nil
-- print(broken.Name)   -- ПОМИЛКА! Розкоментуй щоб побачити

-- 4. pcall() — безпечний виклик (якщо є помилка — не крашимось)
local success, err = pcall(function()
  local obj = nil
  print(obj.Name)   -- навмисна помилка всередині pcall
end)

if success then
  print("Код виконався без помилок")
else
  warn("Спіймали помилку: " .. tostring(err))
  -- Гра продовжується! pcall врятував нас
end

-- 5. Print-дебаггінг: відстежуємо виконання крок за кроком
local function riskyFunction(value)
  print("riskyFunction отримала: " .. tostring(value))   -- крок 1

  if value == nil then
    warn("value = nil, виходимо")
    return
  end

  print("Перевірка пройдена")   -- крок 2

  local result = value * 2
  print("Результат: " .. result)   -- крок 3

  return result
end

riskyFunction(10)   -- все ок
riskyFunction(nil)  -- спрацює warn і вийде без помилки`,
      teacherTips: [
        "'attempt to index nil' → найчастіша помилка; аналогія: намагаєшся відкрити двері яких немає; треба перевіряти if obj then перед зверненням.",
        "Номер рядка у помилці → навчи учнів одразу дивитись на число після двокрапки — Script:12 означає рядок 12.",
        "pcall занадто складний → використовуй просто як 'захисний ковпак': якщо код ламається — ми це побачимо але гра не зупиниться.",
        "print() скрізь і всюди → це нормальна практика під час розробки; після того як все запрацювало — прибирай зайві print або залишай тільки warn.",
        "warn vs error → warn — попередження, скрипт продовжується; error() — зупиняє скрипт як звичайна помилка але з твоїм текстом."
      ]
    }
  },
  {
    id: 36,
    stage: 2,
    title: "Демо Scripting: плейтест всієї механіки",
    subtitle: "Запускаємо повний тест рівня з усіма скриптами та фіксуємо баги",
    tech: ["Multi-player test", "Team Test", "Output monitoring"],
    difficulty: 2,
    detail: {
      goal: "Зібрати всі механіки Stage 2 разом, провести повноцінний плейтест і записати список багів для виправлення.",
      prevLesson: "Урок 35: дебаггінг — навчились читати Output і знаходити помилки.",
      nextLesson: "Урок 37: Stage 3 — GUI та перший HUD на екрані гравця.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Що таке плейтест і навіщо він потрібен?",
          content: "Аналогія: ти написав твір і здав не перечитавши. Знайшли б помилки? Звісно. Плейтест — це «перечитати свою гру». Але найкраще — дати прочитати іншому. Ти знаєш свою гру напам'ять і не помічаєш очевидних проблем. Чужий гравець одразу бачить що незрозуміло, незручно або зламано. Сьогоднішнє заняття: кожен грає у чужу гру і чесно говорить що не працює або що незрозуміло."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Як правильно тестувати: чеклист механік",
          content: "Перед плейтестом складаємо чеклист: чекпоінти збереглись після смерті? Монети рахуються? Двері відчиняються і зачиняються? Аптечки лікують і повертаються? Охоронець б'є але можна уникнути? Пастки видно заздалегідь? Output чистий чи є warn/error? Два режими тесту в Studio: звичайний Play (один гравець) і Team Test (кілька гравців з кількох вікон). Баги записуємо у блокнот або Google Docs."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: парний плейтест + Bug Report",
          content: "Крок 1: обмінятись місцями — кожен грає у гру сусіда 10 хвилин. Крок 2: заповнити Bug Report: що зламано / що незрозуміло / що занадто легко / що занадто важко. Мінімум 3 пункти. Крок 3: повернутись до своєї гри і виправити хоча б 2 баги з листа. Крок 4: повторний тест — перевірити що баги виправлено. Бонус: запустити Team Test у Studio і перевірити що все працює з двома гравцями одночасно."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Stage 2 завершено — що ми навчились?",
          content: "Разом перераховуємо все що вивчили за Stage 2: змінні, if/else, цикли, функції, таблиці, чекпоінти, рухомі платформи, пастки, двері, монети, аптечки, NPC, анімації, конфіги, дебаггінг. Кожен учень називає одну улюблену механіку яку він зробив. Вчитель: попереду Stage 3 — GUI, збереження між сесіями і складні системи. Гра стає справжньою грою."
        }
      ],
      luaScript: `-- BugReporter: скрипт що збирає статистику для плейтесту
-- Script у ServerScriptService — запускати під час плейтесту

local Players = game:GetService("Players")

-- Рахуємо події під час тесту
local stats = {
  deaths       = 0,
  coinsCollected = 0,
  checkpointHits = 0,
  doorOpens    = 0,
  healthPacks  = 0,
}

print("=== ПЛЕЙТЕСТ РОЗПОЧАТО ===")
print("Відкрий Output і спостерігай за подіями!")
print("Натисни Stop щоб зупинити і побачити підсумок")

-- Підключаємо відстеження смертей
Players.PlayerAdded:Connect(function(player)
  player.CharacterAdded:Connect(function(character)
    local humanoid = character:WaitForChild("Humanoid")
    humanoid.Died:Connect(function()
      stats.deaths += 1
      print("[СМЕРТЬ] " .. player.Name .. " загинув. Всього смертей: " .. stats.deaths)
    end)
  end)
end)

-- Виводимо підсумок кожні 30 секунд
task.spawn(function()
  while true do
    task.wait(30)
    print("--- ЗВІТ ПЛЕЙТЕСТУ ---")
    print("  Смертей:       " .. stats.deaths)
    print("  Монет зібрано: " .. stats.coinsCollected)
    print("  Чекпоінтів:    " .. stats.checkpointHits)
    print("  Дверей відкрито:" .. stats.doorOpens)
    print("  Аптечок взято: " .. stats.healthPacks)
    print("----------------------")
  end
end)`,
      teacherTips: [
        "Учень каже 'у мене все працює' → попроси пограти сусіда; розробник завжди знає свою гру і не помічає очевидних проблем для нового гравця.",
        "Team Test не запускається → File → Team Test; потрібно зберегти гру перед запуском.",
        "Забагато багів — учень засмучений → нагадай: середня AAA-гра виходить з тисячами багів; знайти 5 багів за урок — це успіх, не провал.",
        "Bug Report порожній → дай конкретні питання: 'Де ти загинув вперше? Чи зрозуміло куди йти далі? Що тебе здивувало?'",
        "Не встигли виправити баги → це нормально; головне — записати. Виправлення можна зробити на наступному уроці або вдома."
      ]
    }
  },

  // ── STAGE 3: ADVANCED SYSTEMS (37–54) ─────────────────────────────────
  {
    id: 37,
    stage: 3,
    title: "GUI: перший екран (ScreenGui)",
    subtitle: "Створюємо головний HUD: індикатор здоров'я, монети, назва рівня",
    tech: ["ScreenGui", "Frame", "TextLabel", "ImageLabel", "StarterGui"],
    difficulty: 3,
    detail: {
      goal: "Зробити перший HUD — рамку на екрані з назвою рівня та кількістю монет яка завжди видна під час гри.",
      prevLesson: "Урок 36: плейтест Stage 2 — знайшли і виправили баги.",
      nextLesson: "Урок 38: LocalScript — оновлюємо GUI для кожного гравця індивідуально.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "HUD — панель приладів твоєї гри",
          content: "Питання: що показує HUD у різних іграх? Серця в Zelda, міні-карта в GTA, патрони в шутері, монети в Mario. Аналогія: HUD — як панель приладів у машині. Швидкість, бензин, температура. Ти не думаєш про ці числа — просто дивишся краєм ока. Хороший HUD непомітний поки все добре, але одразу кидається в очі коли щось не так. Сьогодні зробимо свою першу панель приладів."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "ScreenGui, Frame, TextLabel — будуємо з кубиків",
          content: "GUI у Roblox будується як дерево об'єктів — точно як і 3D-світ. ScreenGui — контейнер який живе у StarterGui і з'являється на екрані кожного гравця. Frame — прямокутник, як блок лего. TextLabel — текст. ImageLabel — картинка. TextButton — кнопка. Розміщення: UDim2.new(0.5, 0, 0, 10) — відносно розміру екрану. AnchorPoint = Vector2.new(0.5, 0) — точка прив'язки. Size, Position, BackgroundColor3, TextColor3, Font — основні властивості."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: HUD з назвою рівня і лічильником монет",
          content: "Крок 1: у StarterGui вставити ScreenGui, назвати HUD. Крок 2: Frame у верхньому лівому куті — темна напівпрозора рамка. Крок 3: TextLabel всередині — назва рівня (текст беремо з StringValue GameConfig якщо є). Крок 4: ще один TextLabel — '🪙 0' для монет. Крок 5: налаштувати шрифт, розмір, колір — щоб виглядало як у справжній грі. Бонус: ImageLabel зі своїм логотипом або іконкою монети."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Порівнюємо HUD — читабельність і стиль",
          content: "Кожен учень показує HUD. Задаємо питання: чи видно текст на будь-якому фоні? Чи занадто великий або малий? Чи пасує стиль до жанру гри? Хоррор — темний мінімалістичний HUD. Аркада — яскравий і великий. Фентезі — рамки зі візерунками. Підсумок: GUI — це перше що гравець бачить, ще до того як почне грати."
        }
      ],
      luaScript: `-- HUD Setup: базовий інтерфейс гравця
-- LocalScript у StarterGui → HUD (ScreenGui)
-- АБО: вставити GUI вручну через Studio і тільки оновлювати текст

local Players = game:GetService("Players")
local player  = Players.LocalPlayer

-- Чекаємо поки GUI завантажиться
local screenGui   = script.Parent                          -- ScreenGui
local levelLabel  = screenGui:WaitForChild("LevelLabel")  -- TextLabel з назвою
local coinsLabel  = screenGui:WaitForChild("CoinsLabel")  -- TextLabel з монетами

-- Встановлюємо назву рівня
-- (можна брати з конфігу або просто написати вручну)
levelLabel.Text = "Рівень 1: Підземелля"

-- Оновлюємо монети коли змінюється значення у leaderstats
local function updateCoins()
  local stats = player:FindFirstChild("leaderstats")
  if not stats then return end

  local coins = stats:FindFirstChild("Монети")
  if coins then
    coinsLabel.Text = "Монети: " .. coins.Value

    -- Маленька анімація: текст стає жовтим при зміні
    coinsLabel.TextColor3 = Color3.fromRGB(255, 215, 0)
    task.wait(0.3)
    coinsLabel.TextColor3 = Color3.fromRGB(255, 255, 255)
  end
end

-- Підписуємось на зміну монет
local function connectCoins()
  local stats = player:WaitForChild("leaderstats")
  local coins = stats:WaitForChild("Монети")
  coins.Changed:Connect(updateCoins)
  updateCoins()  -- показуємо одразу при старті
end

task.spawn(connectCoins)`,
      teacherTips: [
        "GUI не з'являється → перевір що ScreenGui лежить у StarterGui, а не у Workspace або ServerStorage.",
        "Текст не видно → TextColor3 і BackgroundColor3 можуть бути однакового кольору; або BackgroundTransparency = 1 щоб фон прозорий.",
        "UDim2 незрозумілий → аналогія: перший параметр це відсоток екрану (0.5 = посередині), другий це пікселі (0 = без зміщення).",
        "AnchorPoint не спрацьовує → за замовчуванням 0,0 — лівий верхній кут об'єкта; 0.5,0.5 — центр; встановлюй до Position.",
        "Монети не оновлюються → Changed:Connect підключається до конкретного Value; якщо leaderstats ще не існує — WaitForChild чекає його появи."
      ]
    }
  },
  {
    id: 38,
    stage: 3,
    title: "LocalScript та клієнтська логіка",
    subtitle: "Різниця між Script та LocalScript. Оновлення GUI тільки для власного гравця",
    tech: ["LocalScript", "StarterPlayerScripts", "Players.LocalPlayer"],
    difficulty: 3,
    detail: {
      goal: "Зрозуміти різницю між Script і LocalScript і навчитись оновлювати GUI для кожного гравця індивідуально.",
      prevLesson: "Урок 37: перший HUD — ScreenGui, Frame, TextLabel.",
      nextLesson: "Урок 39: Leaderstats — таблиця лідерів з монетами і рівнями.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Сервер і клієнт — як пошта і поштовий ящик",
          content: "Аналогія: сервер — це пошта. Один центральний офіс що знає про всіх гравців. LocalScript — це твій особистий поштовий ящик. Тільки ти бачиш що в ньому. Якщо поштар (сервер) знає що ти отримав листа — він може сказати всім. Але якщо ти щось поклав у свій ящик — тільки ти це бачиш. Ось чому GUI оновлюється через LocalScript: ми хочемо щоб кожен гравець бачив свої особисті дані, а не чужі."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Script vs LocalScript: хто що бачить",
          content: "Script (серверний) — запускається один раз на сервері. Бачить всіх гравців. Керує грою: монети, HP, позиції. LocalScript — запускається окремо для кожного гравця на його комп'ютері. Бачить тільки свого гравця через Players.LocalPlayer. Може оновлювати GUI цього гравця. Де живуть: LocalScript → StarterPlayerScripts, StarterCharacterScripts або StarterGui. Важливо: LocalScript НЕ може напряму змінювати речі на сервері — для цього є RemoteEvent (урок 41)."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: особистий HUD кожного гравця",
          content: "Крок 1: LocalScript у StarterPlayerScripts. Крок 2: Players.LocalPlayer — отримати свого гравця. Крок 3: дочекатись Character через CharacterAdded або WaitForChild. Крок 4: знайти Humanoid і підписатись на HealthChanged — оновлювати текст HP у HUD. Крок 5: підписатись на leaderstats.Монети.Changed — оновлювати лічильник монет. Крок 6: показати ім'я гравця у HUD. Бонус: кожен гравець бачить свій власний колір у HUD (випадковий Color3 при старті)."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Що бачиш ти — і що бачить сусід?",
          content: "Team Test з двома гравцями: кожен збирає різну кількість монет. Питання: чи показує HUD правильне число для кожного? Якщо так — LocalScript працює правильно. Обговорюємо: що відбулось би якби HUD оновлювався через серверний Script? Всі бачили б одне і те саме. Підсумок: LocalScript = особистий, Script = спільний."
        }
      ],
      luaScript: `-- PlayerHUD: LocalScript що оновлює інтерфейс конкретного гравця
-- LocalScript у StarterPlayerScripts

local Players = game:GetService("Players")
local player  = Players.LocalPlayer  -- це МІЙ гравець, не чужий

-- Знаходимо елементи HUD
local gui        = player.PlayerGui:WaitForChild("HUD")
local hpLabel    = gui:WaitForChild("HPLabel")
local coinsLabel = gui:WaitForChild("CoinsLabel")
local nameLabel  = gui:WaitForChild("NameLabel")

-- Показуємо ім'я гравця
nameLabel.Text = player.Name

-- Оновлюємо HP
local function onCharacterAdded(character)
  local humanoid = character:WaitForChild("Humanoid")

  -- Одразу показуємо поточне HP
  hpLabel.Text = "HP: " .. math.floor(humanoid.Health)

  -- Оновлюємо кожного разу коли HP змінюється
  humanoid.HealthChanged:Connect(function(newHealth)
    hpLabel.Text = "HP: " .. math.floor(newHealth)

    -- Колір: зелений = добре, жовтий = обережно, червоний = небезпека
    if newHealth > 60 then
      hpLabel.TextColor3 = Color3.fromRGB(0, 255, 0)      -- зелений
    elseif newHealth > 30 then
      hpLabel.TextColor3 = Color3.fromRGB(255, 200, 0)    -- жовтий
    else
      hpLabel.TextColor3 = Color3.fromRGB(255, 50, 50)    -- червоний
    end
  end)
end

-- Підключаємо до нового персонажа при кожному respawn
player.CharacterAdded:Connect(onCharacterAdded)
if player.Character then
  onCharacterAdded(player.Character)
end

-- Оновлюємо монети
local function connectCoins()
  local stats = player:WaitForChild("leaderstats")
  local coins = stats:WaitForChild("Монети")

  coinsLabel.Text = "Монети: " .. coins.Value

  coins.Changed:Connect(function(newValue)
    coinsLabel.Text = "Монети: " .. newValue
  end)
end

task.spawn(connectCoins)`,
      teacherTips: [
        "LocalPlayer повертає nil у Script → LocalPlayer існує тільки в LocalScript; у серверному Script використовуй Players:GetPlayers().",
        "HUD не оновлюється після respawn → CharacterAdded треба підключати кожного разу; якщо підключив тільки один раз — після смерті не оновлюватиметься.",
        "Аналогія для повторення → Script = вчитель що бачить весь клас; LocalScript = щоденник кожного учня — тільки він сам його бачить.",
        "HealthChanged не спрацьовує → перевір що LocalScript, а не Script; серверний Script не може читати HealthChanged для оновлення GUI гравця.",
        "PlayerGui vs StarterGui → StarterGui — шаблон; PlayerGui — копія що з'явилась у конкретного гравця коли він зайшов."
      ]
    }
  },
  {
    id: 39,
    stage: 3,
    title: "Leaderstats: монети та рівень",
    subtitle: "Таблиця лідерів із монетами, рівнем та рекордом. Відображення всім гравцям",
    tech: ["leaderstats Folder", "IntValue", "Player.CharacterAdded", "leaderboard"],
    difficulty: 3,
    detail: {
      goal: "Зробити повноцінну таблицю лідерів з монетами і рівнем гравця — щоб Roblox автоматично показував її в правому верхньому куті для всіх.",
      prevLesson: "Урок 38: LocalScript — особистий HUD кожного гравця.",
      nextLesson: "Урок 40: система XP і рівнів — набираєш досвід і підвищуєш рівень.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Таблиця лідерів — чому всі на неї дивляться?",
          content: "Питання: в яких іграх є таблиця рекордів? (Roblox, серед ваших, Mario Kart, FIFA). Чому вона мотивує? Бо ми бачимо де стоїмо відносно інших. Аналогія: оцінки в класі — ти знаєш своє місце. Але є різниця: в іграх краще мотивує прогрес відносно себе, а не інших. Тому таблиця лідерів показує не тільки порівняння але і скільки зібрав монет або монет і який у тебе рівень. Сьогодні робимо саме це."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "leaderstats: магічна папка Roblox",
          content: "Roblox має вбудовану фічу: якщо всередині гравця є Folder з назвою leaderstats — він автоматично показується у верхньому правому куті для всіх гравців у грі. Не потрібно нічого програмувати для відображення — тільки створити папку з правильною назвою і покласти туди IntValue або NumberValue. Кожен Value = один стовпець у таблиці. Назва Value = назва стовпця. Важливо: папка має з'явитись одразу коли гравець заходить, тому підключаємо до Players.PlayerAdded."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: Монети, Рівень і Рекорд",
          content: "Крок 1: Script у ServerScriptService — LeaderboardManager. Крок 2: Players.PlayerAdded → створити Folder leaderstats у player. Крок 3: всередині — IntValue 'Монети' = 0, IntValue 'Рівень' = 1, IntValue 'Рекорд' = 0. Крок 4: функція addCoins(player, amount) — додає монети і оновлює Рекорд якщо нове значення більше. Крок 5: підключити addCoins до монет на карті (якщо є CoinCollector з уроку 30). Крок 6 (бонус): сортування в реальному часі — вивести у Output хто перший за монетами."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Змагання: хто збере більше монет за 3 хвилини?",
          content: "Team Test: 3 хвилини вільного збирання монет. Всі дивляться на таблицю лідерів у правому куті — вона оновлюється в реальному часі! Обговорюємо: що додало б більше мотивації? Нагорода за перше місце? Особливий ефект при підвищенні рекорду? Підсумок: таблиця лідерів = соціальна механіка. Люди грають довше коли бачать що інші теж грають."
        }
      ],
      luaScript: `-- LeaderboardManager: таблиця лідерів з монетами і рівнем
-- Script у ServerScriptService

local Players = game:GetService("Players")

-- Створюємо таблицю лідерів для нового гравця
local function setupLeaderboard(player)
  -- Ця папка МАЄ називатись "leaderstats" — Roblox показує її автоматично
  local stats = Instance.new("Folder")
  stats.Name   = "leaderstats"
  stats.Parent = player

  -- Монети — скільки зібрав за сесію
  local coins = Instance.new("IntValue")
  coins.Name   = "Монети"
  coins.Value  = 0
  coins.Parent = stats

  -- Рівень — підвищується за XP (урок 40)
  local level = Instance.new("IntValue")
  level.Name   = "Рівень"
  level.Value  = 1
  level.Parent = stats

  -- Рекорд — найбільше монет за один раз
  local record = Instance.new("IntValue")
  record.Name   = "Рекорд"
  record.Value  = 0
  record.Parent = stats

  print(player.Name .. " — таблиця лідерів створена!")
end

-- Додати монети гравцю (викликай з інших скриптів)
local function addCoins(player, amount)
  local stats = player:FindFirstChild("leaderstats")
  if not stats then return end

  local coins  = stats:FindFirstChild("Монети")
  local record = stats:FindFirstChild("Рекорд")
  if not coins or not record then return end

  coins.Value = coins.Value + amount
  print(player.Name .. " зібрав " .. amount .. " монет. Разом: " .. coins.Value)

  -- Оновлюємо рекорд якщо побили
  if coins.Value > record.Value then
    record.Value = coins.Value
    print("  Новий рекорд: " .. record.Value)
  end
end

-- Підключаємо нових гравців
Players.PlayerAdded:Connect(setupLeaderboard)

-- Приклад: підключити до монет на карті
task.wait(2)  -- чекаємо поки карта завантажиться
local coinsFolder = workspace:FindFirstChild("Coins")
if coinsFolder then
  for _, coin in ipairs(coinsFolder:GetChildren()) do
    if coin:IsA("BasePart") then
      coin.Touched:Connect(function(hit)
        local character = hit.Parent
        local humanoid  = character:FindFirstChildOfClass("Humanoid")
        if not humanoid or humanoid.Health <= 0 then return end

        local player = Players:GetPlayerFromCharacter(character)
        if player then
          addCoins(player, 1)
          coin:Destroy()
        end
      end)
    end
  end
end`,
      teacherTips: [
        "Таблиця не з'являється → назва папки має бути ТОЧНО 'leaderstats' — маленькі літери, без пробілів.",
        "Таблиця з'являється але порожня → IntValue не додані або вони не у leaderstats папці.",
        "Аналогія для Roblox magic → це як назвати файл index.html — браузер автоматично відкриває його першим; leaderstats — така сама угода з Roblox.",
        "Рекорд не оновлюється між сесіями → поточний підхід зберігає лише у рамках однієї сесії; між сесіями потрібен DataStore (урок 43+).",
        "Учень хоче більше стовпців → просто додай більше IntValue або StringValue у leaderstats — кожен з'явиться як новий стовпець."
      ]
    }
  },
  {
    id: 40,
    stage: 3,
    title: "Система досвіду (XP) та рівнів",
    subtitle: "За кожну дію гравець отримує XP. При накопиченні — підвищення рівня",
    tech: ["IntValue XP", "level-up logic", "math.floor()", "Changed event"],
    difficulty: 4,
    detail: {
      goal: "Зробити систему XP: кожна зібрана монета або вбитий ворог дає очки досвіду, при накопиченні певної суми — рівень підвищується.",
      prevLesson: "Урок 39: leaderstats — таблиця лідерів що Roblox показує автоматично.",
      nextLesson: "Урок 41: RemoteEvent — безпечна передача дій між гравцем і сервером.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "XP — як батарейка що заряджається",
          content: "Питання: в яких іграх є рівні і досвід? (Minecraft, Pokemon, RPG-ігри). Як це відчувається — піднятись на рівень? Аналогія: XP — як батарейка. Заряджаєш помалу від маленьких дій (монета = +5%), і раптом — РІВЕНЬ! Повна перезарядка і нові можливості. Ще аналогія: шкільні роки. Кожен рік = рівень. Після кожного — ти вмієш більше. XP — це прогрес зроблений видимим."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Формула рівнів і Changed-подія",
          content: "Простий варіант: xpForNextLevel = рівень * 100. Рівень 1 → потрібно 100 XP. Рівень 2 → ще 200. Рівень 3 → ще 300. Що відбувається при підвищенні: XP скидається в 0 або мінусується порогове значення, рівень +1, можна дати бонус (швидкість, здоров'я). Changed:Connect — підписатись і реагувати щоразу як змінюється IntValue. math.floor() — округлити вниз: math.floor(3.7) = 3. Потрібно щоб відсоток прогресу не давав дробових рівнів."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: XP і level-up ефект",
          content: "Крок 1: у LeaderboardManager (урок 39) додати IntValue 'XP' = 0 у leaderstats. Крок 2: функція addXP(player, amount) — додає XP і перевіряє чи перейшли поріг. Крок 3: якщо XP >= рівень*100 — XP мінусуємо поріг, Рівень += 1, бонус: WalkSpeed +2. Крок 4: при підвищенні рівня вивести повідомлення через Output і зробити ефект (спалах золотого кольору навколо персонажа через PointLight). Крок 5: підключити addXP до монет (монета = 10 XP) і аптечок (підняв аптечку = 5 XP)."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Як швидко підніматись рівнем?",
          content: "Тест балансу: скільки монет треба зібрати щоб стати рівнем 2? Підрахуємо разом. Занадто швидко — немає відчуття досягнення. Занадто повільно — нудно. Обговорюємо: що дати гравцю при підвищенні рівня? Тільки число — нецікаво. Швидкість, нові предмети, розблокування зон — ось що мотивує."
        }
      ],
      luaScript: `-- XPSystem: досвід і підвищення рівня
-- Додати до LeaderboardManager або як окремий Script у ServerScriptService

local Players = game:GetService("Players")

-- Скільки XP потрібно для наступного рівня
local function xpNeeded(level)
  return level * 100   -- рівень 1 → 100, рівень 2 → 200, рівень 3 → 300...
end

-- Бонуси при підвищенні рівня
local function applyLevelBonus(player, newLevel)
  local character = player.Character
  if not character then return end

  local humanoid = character:FindFirstChildOfClass("Humanoid")
  if humanoid then
    -- Кожен рівень дає +2 до швидкості (максимум 30)
    humanoid.WalkSpeed = math.min(16 + (newLevel - 1) * 2, 30)
    print(player.Name .. " отримав бонус швидкості: " .. humanoid.WalkSpeed)
  end
end

-- Додати XP гравцю
local function addXP(player, amount)
  local stats = player:FindFirstChild("leaderstats")
  if not stats then return end

  local xpVal    = stats:FindFirstChild("XP")
  local levelVal = stats:FindFirstChild("Рівень")
  if not xpVal or not levelVal then return end

  xpVal.Value = xpVal.Value + amount

  -- Перевіряємо чи настав level-up (може бути кілька підряд)
  while xpVal.Value >= xpNeeded(levelVal.Value) do
    xpVal.Value  = xpVal.Value - xpNeeded(levelVal.Value)
    levelVal.Value = levelVal.Value + 1

    print("=== " .. player.Name .. " підвищив рівень до " .. levelVal.Value .. "! ===")
    applyLevelBonus(player, levelVal.Value)

    -- Золотий спалах навколо персонажа
    local character = player.Character
    if character then
      local root = character:FindFirstChild("HumanoidRootPart")
      if root then
        local light = Instance.new("PointLight", root)
        light.Brightness = 10
        light.Range = 20
        light.Color = Color3.fromRGB(255, 215, 0)
        game:GetService("Debris"):AddItem(light, 1.5)
      end
    end
  end
end

-- Підключаємо XP до монет на карті
Players.PlayerAdded:Connect(function(player)
  -- Додаємо XP у leaderstats якщо ще немає
  player.CharacterAdded:Connect(function()
    local stats = player:WaitForChild("leaderstats")
    if not stats:FindFirstChild("XP") then
      local xp = Instance.new("IntValue")
      xp.Name   = "XP"
      xp.Value  = 0
      xp.Parent = stats
    end
  end)
end)`,
      teacherTips: [
        "Батарейка-аналогія не зрозуміла → покажи прогрес-бар на дошці: порожній → заповнений → РІВЕНЬ → знову порожній.",
        "while замість if для level-up → якщо дати 500 XP одразу — може бути кілька level-up; while правильно обробляє всі підряд.",
        "WalkSpeed збільшується нескінченно → math.min(value, 30) обмежує максимум; аналогія: спідометр не показує більше 200 навіть якщо жмеш газ.",
        "XP не зберігається між сесіями → поточний підхід тільки для однієї сесії; DataStore у наступних уроках вирішить це.",
        "Учень хоче показати XP у HUD → IntValue XP.Changed → оновлювати TextLabel у LocalScript (комбінація уроків 38 і 40)."
      ]
    }
  },
  {
    id: 41,
    stage: 3,
    title: "Remote Events: клієнт ↔ сервер",
    subtitle: "Як безпечно передавати дії між клієнтом і сервером через RemoteEvent",
    tech: ["RemoteEvent", "FireServer()", "OnServerEvent", "ReplicatedStorage"],
    difficulty: 4,
    detail: {
      goal: "Зрозуміти навіщо потрібні RemoteEvent і зробити перший — кнопка у GUI надсилає команду на сервер що дає гравцю монети.",
      prevLesson: "Урок 40: XP і рівні — досвід що накопичується від дій.",
      nextLesson: "Урок 42: RemoteFunction — клієнт питає сервер і отримує відповідь.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Телефон між клієнтом і сервером",
          content: "Аналогія: уяви що ти в ресторані (клієнт) і хочеш замовити їжу. Ти не йдеш на кухню сам — ти кличеш офіціанта (RemoteEvent). Офіціант передає замовлення на кухню (сервер). Кухня готує і передає назад через офіціанта. Чому не можна самому? Бо на кухні небезпечно і там спеціальні правила — так само LocalScript не може напряму змінювати речі на сервері. Потрібен посередник — RemoteEvent."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "RemoteEvent: FireServer і OnServerEvent",
          content: "RemoteEvent живе у ReplicatedStorage — звідти його бачать і клієнт і сервер. Клієнт (LocalScript) каже: remoteEvent:FireServer(дані). Сервер (Script) слухає: remoteEvent.OnServerEvent:Connect(function(player, дані)). Сервер завжди отримує player першим аргументом автоматично. Важливо: ніколи не довіряй даним від клієнта без перевірки — клієнт можна зламати. Завжди валідуй: чи є такий гравець? Чи достатньо монет? Чи не читер?"
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: кнопка Buy у GUI надсилає запит серверу",
          content: "Крок 1: у ReplicatedStorage створити RemoteEvent, назвати BuySpeedBoost. Крок 2: у GUI (урок 37) додати TextButton 'Купити швидкість (10 монет)'. Крок 3: LocalScript — при натисканні кнопки: BuySpeedBoost:FireServer(). Крок 4: Script (сервер) — BuySpeedBoost.OnServerEvent:Connect(player) — перевірити чи є 10 монет, якщо є — знімаємо 10 монет і підвищуємо WalkSpeed на 5 сек. Крок 5: сервер надсилає підтвердження назад через інший RemoteEvent. Бонус: обробити відмову — якщо монет недостатньо вивести повідомлення у GUI."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Чому не можна просто змінити монети у LocalScript?",
          content: "Демонстрація: показуємо що LocalScript може змінити значення тільки на своєму екрані — інші гравці не бачать. А через RemoteEvent зміна відбувається на сервері — і всі бачать. Також: якщо давати монети через LocalScript — будь-який читер може надіслати 9999 монет. Сервер перевіряє — читер не проходить. Підсумок: клієнт тільки просить, сервер вирішує."
        }
      ],
      luaScript: `-- RemoteEvent приклад: покупка швидкості за монети
-- Потрібен RemoteEvent "BuySpeedBoost" у ReplicatedStorage

-- === СЕРВЕРНИЙ SCRIPT (Script у ServerScriptService) ===
local Players           = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

-- Знаходимо RemoteEvent (клієнт і сервер бачать ReplicatedStorage)
local buyEvent = ReplicatedStorage:WaitForChild("BuySpeedBoost")

local COST     = 10   -- ціна в монетах
local BOOST    = 8    -- бонус до швидкості
local DURATION = 5    -- секунд дії бусту

buyEvent.OnServerEvent:Connect(function(player)
  -- Отримуємо монети гравця
  local stats  = player:FindFirstChild("leaderstats")
  if not stats then return end

  local coins = stats:FindFirstChild("Монети")
  if not coins then return end

  -- Перевіряємо чи вистачає монет (ніколи не довіряй клієнту!)
  if coins.Value < COST then
    print(player.Name .. " спробував купити але монет не вистачає!")
    return
  end

  -- Знімаємо монети і даємо буст
  coins.Value = coins.Value - COST
  print(player.Name .. " купив швидкість за " .. COST .. " монет!")

  local character = player.Character
  if not character then return end
  local humanoid = character:FindFirstChildOfClass("Humanoid")
  if not humanoid then return end

  local oldSpeed = humanoid.WalkSpeed
  humanoid.WalkSpeed = oldSpeed + BOOST
  print(player.Name .. ": швидкість " .. humanoid.WalkSpeed .. " на " .. DURATION .. " сек")

  task.wait(DURATION)
  humanoid.WalkSpeed = oldSpeed   -- повертаємо назад
end)

-- === КЛІЄНТСЬКИЙ LocalScript (у TextButton або StarterPlayerScripts) ===
--[[
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local buyEvent = ReplicatedStorage:WaitForChild("BuySpeedBoost")

local button = script.Parent  -- TextButton

button.MouseButton1Click:Connect(function()
  buyEvent:FireServer()        -- надсилаємо запит на сервер
  print("Запит надіслано!")
end)
]]`,
      teacherTips: [
        "Ресторан-аналогія — повторити перед практикою: клієнт = ти за столиком, RemoteEvent = офіціант, сервер = кухня.",
        "OnServerEvent перший аргумент завжди player → Roblox додає його автоматично; якщо учень написав function(data) замість function(player, data) — player не отримає.",
        "FireServer без даних — нормально → якщо не потрібно передавати нічого крім 'я натиснув кнопку' — просто :FireServer() без аргументів.",
        "Читер може надіслати FireServer 1000 разів → додай кулдаун на сервері: таблиця lastBuy[userId] + tick() перевірка.",
        "Клієнтський код у коментарі → поясни учням: обидва шматки — частина одного потоку; серверний скрипт слухає, клієнтський надсилає."
      ]
    }
  },
  {
    id: 42,
    stage: 3,
    title: "Remote Functions: запит–відповідь",
    subtitle: "RemoteFunction для запитів: клієнт питає сервер — сервер відповідає",
    tech: ["RemoteFunction", "InvokeServer()", "OnServerInvoke", "return values"],
    difficulty: 4,
    detail: {
      goal: "Зрозуміти різницю між RemoteEvent і RemoteFunction, і зробити запит до сервера який повертає відповідь — наприклад перевірити чи є монети для покупки.",
      prevLesson: "Урок 41: RemoteEvent — клієнт надсилає команду на сервер.",
      nextLesson: "Урок 43: магазин — GUI з кнопками покупки товарів за монети.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Різниця між листом і телефонним дзвінком",
          content: "Аналогія: RemoteEvent — це листівка. Ти кидаєш у поштову скриньку і йдеш. Не чекаєш відповіді. RemoteFunction — це телефонний дзвінок. Ти телефонуєш, чекаєш поки підніме трубку, отримуєш відповідь і тоді продовжуєш. Коли використовувати листівку: коли не потрібна відповідь (зібрав монету, натиснув кнопку). Коли дзвінок: коли потрібно дізнатись результат (скільки у мене монет? чи можу я купити цей меч?)."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "RemoteFunction: InvokeServer і OnServerInvoke",
          content: "RemoteFunction теж живе у ReplicatedStorage — як і RemoteEvent. Клієнт викликає: local result = remoteFunction:InvokeServer(дані). Програма ЗУПИНЯЄТЬСЯ і чекає відповіді від сервера. Сервер визначає: remoteFunction.OnServerInvoke = function(player, дані) ... return відповідь end. Повертати можна будь-що: число, рядок, таблицю, true/false. Увага: якщо сервер не відповідає — клієнт чекає вічно. Завжди повертай щось!"
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: перевірка балансу перед покупкою",
          content: "Крок 1: у ReplicatedStorage створити RemoteFunction 'GetBalance'. Крок 2: серверний Script — GetBalance.OnServerInvoke = function(player) → повертає кількість монет гравця. Крок 3: LocalScript — перед показом кнопки 'Купити' викликати GetBalance:InvokeServer() → отримати число → якщо вистачає: кнопка зелена і активна, якщо ні: кнопка сіра і заблокована. Крок 4: після покупки (RemoteEvent з уроку 41) знову викликати GetBalance і оновити GUI. Бонус: RemoteFunction 'GetShopItems' — сервер повертає таблицю товарів з цінами."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Event чи Function — коли що?",
          content: "Разом складаємо таблицю на дошці: дві колонки — 'Event (листівка)' і 'Function (дзвінок)'. Клас пропонує ситуації: гравець зібрав монету → Event. Гравець хоче дізнатись ціну → Function. Гравець вмер → Event. GUI хоче показати список предметів → Function. Підсумок: якщо потрібна відповідь — Function, якщо ні — Event."
        }
      ],
      luaScript: `-- RemoteFunction: клієнт питає сервер і отримує відповідь
-- RemoteFunction "GetBalance" має лежати у ReplicatedStorage

-- ╔══════════════════════════════════════╗
-- ║  СЕРВЕРНА ЧАСТИНА (Script у SSS)     ║
-- ╚══════════════════════════════════════╝
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Players           = game:GetService("Players")

local getBalance = ReplicatedStorage:WaitForChild("GetBalance")

-- Сервер відповідає на запит: скільки монет у гравця?
getBalance.OnServerInvoke = function(player)
  local stats = player:FindFirstChild("leaderstats")
  if not stats then return 0 end

  local coins = stats:FindFirstChild("Монети")
  return coins and coins.Value or 0   -- повертаємо число або 0
end

-- ╔══════════════════════════════════════╗
-- ║  КЛІЄНТСЬКА ЧАСТИНА (LocalScript)    ║
-- ╚══════════════════════════════════════╝
--[[
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local getBalance = ReplicatedStorage:WaitForChild("GetBalance")

local buyButton = script.Parent  -- TextButton

local ITEM_COST = 25

-- Оновлюємо вигляд кнопки залежно від балансу
local function updateButton()
  local balance = getBalance:InvokeServer()   -- чекаємо відповідь!
  print("Мій баланс: " .. balance .. " монет")

  if balance >= ITEM_COST then
    buyButton.Text = "Купити (" .. ITEM_COST .. " монет)"
    buyButton.BackgroundColor3 = Color3.fromRGB(0, 200, 0)    -- зелена
    buyButton.Active = true
  else
    buyButton.Text = "Не вистачає монет (" .. balance .. "/" .. ITEM_COST .. ")"
    buyButton.BackgroundColor3 = Color3.fromRGB(150, 150, 150) -- сіра
    buyButton.Active = false
  end
end

-- Перевіряємо при відкритті магазину
updateButton()
]]`,
      teacherTips: [
        "Листівка vs дзвінок — повторити перед практикою; ця аналогія дуже чітко пояснює коли що використовувати.",
        "InvokeServer зависає → сервер не повертає нічого (немає return); завжди має бути return навіть якщо return nil.",
        "Клієнт чекає → InvokeServer блокує виконання LocalScript поки не прийде відповідь; якщо сервер завис — GUI теж зависне; захист: pcall навколо InvokeServer.",
        "Коли Function а не Event → правило: якщо після надсилання потрібно щось зробити з відповіддю — Function; якщо просто повідомити — Event.",
        "Учень хоче повернути таблицю → return {item1='Меч', price=50} — Roblox серіалізує таблицю автоматично."
      ]
    }
  },
  {
    id: 43,
    stage: 3,
    title: "Магазин: GUI з кнопками покупки",
    subtitle: "Відкриваємо магазин на E, вибираємо товар, купуємо за монети",
    tech: ["Frame visibility toggle", "TextButton", "MouseButton1Click", "Shop logic"],
    difficulty: 4,
    detail: {
      goal: "Зробити магазин у грі: натиснув E біля торговця — відкрився GUI з товарами, обрав — сервер перевірив і видав покупку.",
      prevLesson: "Урок 42: RemoteFunction — клієнт питає і чекає відповіді.",
      nextLesson: "Урок 44: інвентар — список підібраних предметів у GUI.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Магазин у грі — як він працює насправді?",
          content: "Питання: в яких іграх є магазини? (Minecraft, Fortnite, RPG-ігри). Як ти взаємодієш? Підходиш, щось відкривається, бачиш товари з цінами, обираєш, платиш. Аналогія: це точнісінько як магазин у реальному житті — тільки замість грошей монети, а замість каси — сервер Roblox. Важлива деталь: сервер завжди перевіряє оплату. Як касир який рахує гроші — навіть якщо ти кажеш 'я вже заплатив'."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Видимість Frame і MouseButton1Click",
          content: "Frame.Visible = true/false — показати або сховати вікно. Це простіший спосіб 'відкрити магазин' ніж TweenService (хоча можна і з анімацією). TextButton.MouseButton1Click:Connect() — клік мишкою або тап на мобільному. Active = false — кнопка є але не реагує на кліки (для заблокованих товарів). ZIndex — хто малюється поверх кого; магазин має бути поверх HUD. Структура магазину: ScreenGui → Frame (фон) → Frame (список товарів) → TextButton × N."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: магазин із трьома товарами",
          content: "Крок 1: у StarterGui зробити ScreenGui ShopGui, Frame ShopFrame (Visible = false спочатку). Крок 2: всередині три TextButton: 'Швидкість (+5) — 10 монет', 'Стрибок (+20) — 15 монет', 'Щит (5 сек) — 20 монет'. Крок 3: LocalScript — ProximityPrompt біля торговця відкриває ShopFrame.Visible = true. Крок 4: кнопка закриття × закриває магазин. Крок 5: кожна кнопка купівлі → FireServer('speed'/'jump'/'shield'). Крок 6: серверний Script обробляє покупку: перевіряє монети, знімає ціну, дає ефект."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Дизайн магазину — чи зручно купувати?",
          content: "Кожен учень показує свій магазин. Питання: чи бачиш скільки монет у тебе є? Чи зрозуміло що дає кожен товар? Чи видно ціну? Обговорюємо: хороший магазин показує баланс, ціну, і що станеться після покупки. Поганий магазин — це секрет-лутбокс де не знаєш що купуєш. Підсумок: UX (зручність) — частина геймдизайну."
        }
      ],
      luaScript: `-- ShopSystem: магазин з трьома товарами
-- RemoteEvent "ShopBuy" має лежати у ReplicatedStorage

-- ╔══════════════════════════════════════╗
-- ║  СЕРВЕРНА ЧАСТИНА                    ║
-- ╚══════════════════════════════════════╝
local Players           = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local shopBuyEvent = ReplicatedStorage:WaitForChild("ShopBuy")

-- Товари: назва → { ціна, опис ефекту }
local ITEMS = {
  speed  = { price = 10, duration = 8,  speedBoost = 5  },
  jump   = { price = 15, duration = 8,  jumpBoost  = 20 },
  shield = { price = 20, duration = 5,  shieldHP   = 50 },
}

shopBuyEvent.OnServerEvent:Connect(function(player, itemName)
  local item = ITEMS[itemName]
  if not item then
    warn("Невідомий товар: " .. tostring(itemName))
    return
  end

  -- Перевіряємо монети
  local stats = player:FindFirstChild("leaderstats")
  if not stats then return end
  local coins = stats:FindFirstChild("Монети")
  if not coins or coins.Value < item.price then
    print(player.Name .. ": не вистачає монет для " .. itemName)
    return
  end

  -- Знімаємо оплату
  coins.Value = coins.Value - item.price
  print(player.Name .. " купив " .. itemName .. " за " .. item.price .. " монет")

  -- Застосовуємо ефект
  local character = player.Character
  if not character then return end
  local humanoid = character:FindFirstChildOfClass("Humanoid")
  if not humanoid then return end

  if itemName == "speed" then
    humanoid.WalkSpeed += item.speedBoost
    task.wait(item.duration)
    humanoid.WalkSpeed -= item.speedBoost

  elseif itemName == "jump" then
    humanoid.JumpPower += item.jumpBoost
    task.wait(item.duration)
    humanoid.JumpPower -= item.jumpBoost

  elseif itemName == "shield" then
    humanoid.Health = math.min(humanoid.Health + item.shieldHP, humanoid.MaxHealth)
  end
end)

-- ╔══════════════════════════════════════╗
-- ║  КЛІЄНТСЬКА ЧАСТИНА (LocalScript)    ║
-- ╚══════════════════════════════════════╝
--[[
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local shopBuyEvent = ReplicatedStorage:WaitForChild("ShopBuy")
local shopFrame    = script.Parent  -- Frame магазину

-- Кнопки товарів
local btnSpeed  = shopFrame:FindFirstChild("BuySpeed")
local btnJump   = shopFrame:FindFirstChild("BuyJump")
local btnShield = shopFrame:FindFirstChild("BuyShield")
local btnClose  = shopFrame:FindFirstChild("CloseBtn")

btnSpeed.MouseButton1Click:Connect(function()
  shopBuyEvent:FireServer("speed")
end)
btnJump.MouseButton1Click:Connect(function()
  shopBuyEvent:FireServer("jump")
end)
btnShield.MouseButton1Click:Connect(function()
  shopBuyEvent:FireServer("shield")
end)
btnClose.MouseButton1Click:Connect(function()
  shopFrame.Visible = false
end)
]]`,
      teacherTips: [
        "Касир-аналогія під час практики → кожного разу як учень натискає 'Купити', проговори вголос: 'клієнт надіслав замовлення → сервер порахував гроші → зняв ціну → дав товар'.",
        "Frame.Visible vs Tween → для початку Visible = true/false простіше; TweenService додає анімацію відкриття — бонус для просунутих.",
        "ZIndex важливий → якщо магазин ховається за HUD, збільш ZIndex ShopFrame до 10+.",
        "itemName треба валідувати на сервері → якщо клієнт надішле 'free_money' — ITEMS['free_money'] = nil → return; завжди перевіряй таблицю товарів.",
        "Ефекти не скасовуються при смерті → task.spawn + humanoid.Died:Wait() перед скасуванням ефекту вирішує це."
      ]
    }
  },
  {
    id: 44,
    stage: 3,
    title: "Інвентар гравця",
    subtitle: "Система зберігання предметів: підібрав — з'явилось в інвентарі, використав — зникло",
    tech: ["Table as inventory", "GUI grid layout", "ImageButton", "item equip logic"],
    difficulty: 4,
    detail: {
      goal: "Зробити простий інвентар: таблиця на сервері зберігає предмети гравця, GUI показує їх як кнопки, клік — використати.",
      prevLesson: "Урок 43: магазин — покупки за монети через RemoteEvent.",
      nextLesson: "Урок 45: Tool-об'єкти — меч або ліхтар в руках персонажа.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Рюкзак — аналогія інвентаря",
          content: "Питання: у яких іграх є інвентар? (Minecraft, Zelda, Fortnite). Аналогія: інвентар — це рюкзак. Ти кладеш туди предмети і вони там лежать поки не потрібні. Предмет можна взяти і використати, а потім він зникає або залишається. Два шари: що зберігається (таблиця на сервері) і що показується (GUI на екрані). Сервер — це справжній рюкзак. GUI — це тільки картинка рюкзака. Якщо намалювати більше предметів у GUI — у рюкзаку їх не побільшає."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Таблиця як інвентар і оновлення GUI",
          content: "Інвентар на сервері — таблиця: inventory[userId] = {sword=1, potion=3, key=1}. Ключ — назва предмета, значення — кількість. Додати предмет: inventory[uid]['potion'] = (inventory[uid]['potion'] or 0) + 1. Видалити: якщо count <= 0 то inventory[uid]['potion'] = nil. GUI — сітка ImageButton або TextButton, одна кнопка = один тип предмету. Після кожної зміни сервер надсилає оновлений інвентар клієнту через RemoteEvent. LocalScript оновлює GUI."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: інвентар з аптечками і ключами",
          content: "Крок 1: ServersScriptService — таблиця inventory[userId]. Крок 2: функція addItem(player, itemName) — додає предмет і надсилає оновлення клієнту. Крок 3: функція useItem(player, itemName) — перевіряє чи є предмет, застосовує ефект, видаляє. Крок 4: RemoteEvent 'UpdateInventory' — сервер надсилає таблицю предметів клієнту. Крок 5: LocalScript — отримує таблицю і малює кнопки у GUI (по одній на кожен предмет). Крок 6: клік на кнопку → FireServer('useItem', itemName)."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Скільки предметів потрібно у грі?",
          content: "Обговорення: яка різниця між грою з 3 предметами і з 30? З 3 — просто вивчити, але може стати нудно. З 30 — є що досліджувати, але важко орієнтуватись. Золота середина для учнівської гри — 4-6 предметів. Кожен має бути зрозумілим і корисним. Підсумок: кількість предметів — це ігровий дизайн, не тільки код."
        }
      ],
      luaScript: `-- InventorySystem: рюкзак гравця
-- Script у ServerScriptService + LocalScript у StarterPlayerScripts

local Players           = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

-- RemoteEvents у ReplicatedStorage:
-- "UseItem"        — клієнт хоче використати предмет
-- "UpdateInventory"— сервер надсилає оновлений список

local useItemEvent    = ReplicatedStorage:WaitForChild("UseItem")
local updateInvEvent  = ReplicatedStorage:WaitForChild("UpdateInventory")

-- Інвентарі всіх гравців: userId → { itemName → кількість }
local inventories = {}

-- Додати предмет гравцю
local function addItem(player, itemName, count)
  local inv = inventories[player.UserId]
  if not inv then return end

  inv[itemName] = (inv[itemName] or 0) + (count or 1)
  print(player.Name .. " отримав: " .. itemName .. " x" .. (count or 1))

  -- Надсилаємо оновлення на клієнт
  updateInvEvent:FireClient(player, inv)
end

-- Ефекти предметів
local ITEM_EFFECTS = {
  potion = function(player)
    local character = player.Character
    if not character then return end
    local humanoid = character:FindFirstChildOfClass("Humanoid")
    if humanoid then
      humanoid.Health = math.min(humanoid.Health + 40, humanoid.MaxHealth)
      print(player.Name .. " випив зілля, +40 HP")
    end
  end,
  key = function(player)
    -- Ключ відчиняє двері — логіку підключити до Door
    print(player.Name .. " використав ключ!")
  end,
}

-- Клієнт хоче використати предмет
useItemEvent.OnServerEvent:Connect(function(player, itemName)
  local inv = inventories[player.UserId]
  if not inv or not inv[itemName] or inv[itemName] <= 0 then
    print(player.Name .. ": предмета немає — " .. tostring(itemName))
    return
  end

  -- Застосовуємо ефект
  local effect = ITEM_EFFECTS[itemName]
  if effect then effect(player) end

  -- Видаляємо один предмет
  inv[itemName] = inv[itemName] - 1
  if inv[itemName] <= 0 then inv[itemName] = nil end

  -- Оновлюємо GUI
  updateInvEvent:FireClient(player, inv)
end)

-- Ініціалізація гравця
Players.PlayerAdded:Connect(function(player)
  inventories[player.UserId] = {}

  -- Даємо стартовий набір
  task.wait(2)
  addItem(player, "potion", 2)
  addItem(player, "key",    1)
end)

Players.PlayerRemoving:Connect(function(player)
  inventories[player.UserId] = nil
end)`,
      teacherTips: [
        "Рюкзак-аналогія — ключова: сервер = справжній рюкзак, GUI = малюнок рюкзака; якщо тільки змінити GUI — у рюкзаку нічого не з'явиться.",
        "inventory[uid][item] = nil видаляє ключ → pairs() пропустить nil; це правильна поведінка для очищення інвентаря.",
        "FireClient(player, inv) надсилає таблицю → Roblox серіалізує таблицю автоматично; але таблиці не можуть містити функції або Instance.",
        "LocalScript для GUI → OnClientEvent:Connect(function(inv) → прибрати старі кнопки → намалювати нові по парах інвентаря.",
        "Стартовий набір через task.wait(2) → лідерборд може ще не бути готовим; WaitForChild надійніший ніж фіксована затримка."
      ]
    }
  },
  {
    id: 45,
    stage: 3,
    title: "Інструменти (Tools): зброя чи предмети",
    subtitle: "Гравець може взяти інструмент (меч, лопата, ліхтар) і використовувати його",
    tech: ["Tool object", "Activated event", "Handle Part", "Equip / Unequip"],
    difficulty: 4,
    detail: {
      goal: "Зробити інструмент Tool який гравець може підібрати, тримати в руках і активувати — наприклад ліхтар що вмикається або меч що б'є.",
      prevLesson: "Урок 44: інвентар — таблиця предметів і GUI з кнопками.",
      nextLesson: "Урок 46: таймер і раунди — відлік часу і перезапуск рівня.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Предмет у руках — як це працює в іграх?",
          content: "Питання: в яких іграх персонаж тримає щось у руках і використовує? Меч у Minecraft, лопата у Stardew Valley, зброя у Fortnite. Аналогія: Tool у Roblox — як реальний інструмент. Взяв молоток — він у руці. Натиснув — вдарив. Поклав назад — рука порожня. Roblox має вбудований об'єкт саме для цього який навіть анімацію підбирання робить сам."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Tool, Handle і три події",
          content: "Tool — спеціальний об'єкт у Roblox. Всередині обов'язково має бути Part з назвою Handle — це та частина яку тримає рука. Три ключові події: Equipped — гравець взяв інструмент в руки. Unequipped — поклав назад. Activated — натиснув ліву кнопку миші або тапнув. Tool кладемо у StarterPack (у всіх гравців з початку) або у Workspace (лежить на землі, підбираємо торканням). Script всередині Tool — виконується від імені сервера."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: ліхтар і меч",
          content: "Завдання 1 — Ліхтар: Tool у StarterPack, Handle = маленький циліндр. Script всередині: Equipped → додати PointLight до Handle (Brightness 5). Unequipped → видалити PointLight. Завдання 2 — Меч: Tool у Workspace (щоб підбирати). Activated → перевірити чи є поруч ворог через Magnitude, якщо є → TakeDamage(20). Додати кулдаун 0.5 сек між ударами. Крок 3: прибрати меч у StarterPack і покласти у Workspace щоб гравець шукав його на карті."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Який інструмент потрібен у твоїй грі?",
          content: "Кожен учень думає: який інструмент логічний для його жанру? Ключ що відчиняє двері, ліхтар для темних кімнат, лопата що розкопує скарби, щит що блокує шипи. Записуємо ідеї. Голосуємо — яка найцікавіша. Підсумок: Tool — один з найкрутіших об'єктів Roblox бо дає гравцю активну роль."
        }
      ],
      luaScript: `-- TorchTool: ліхтар що вмикається в руках
-- Script дочірній до Tool (Torch) у StarterPack

local tool   = script.Parent
local handle = tool:WaitForChild("Handle")

local light  = nil   -- PointLight з'явиться коли візьмемо

-- Гравець взяв ліхтар — вмикаємо світло
tool.Equipped:Connect(function()
  if not light then
    light = Instance.new("PointLight", handle)
    light.Brightness = 5
    light.Range      = 20
    light.Color      = Color3.fromRGB(255, 200, 100)  -- тепле жовтувате
  end
  light.Enabled = true
  print("Ліхтар увімкнено!")
end)

-- Гравець поклав ліхтар — вимикаємо
tool.Unequipped:Connect(function()
  if light then
    light.Enabled = false
  end
  print("Ліхтар вимкнено")
end)

-- Натиснули ліву кнопку — мигаємо (прикол)
tool.Activated:Connect(function()
  if not light then return end
  light.Enabled = false
  task.wait(0.1)
  light.Enabled = true
end)

-- ─────────────────────────────────────────────
-- SwordTool: меч що б'є ворогів поруч
-- Script дочірній до Tool (Sword)
-- ─────────────────────────────────────────────
--[[
local tool      = script.Parent
local handle    = tool:WaitForChild("Handle")
local DAMAGE    = 20
local RANGE     = 5
local canSwing  = true

tool.Activated:Connect(function()
  if not canSwing then return end
  canSwing = false

  local character = tool.Parent
  local root = character:FindFirstChild("HumanoidRootPart")
  if not root then canSwing = true; return end

  -- Перевіряємо всіх гравців поруч
  for _, otherChar in ipairs(workspace:GetChildren()) do
    local otherRoot = otherChar:FindFirstChild("HumanoidRootPart")
    local humanoid  = otherChar:FindFirstChildOfClass("Humanoid")
    if otherRoot and humanoid and otherChar ~= character then
      local dist = (root.Position - otherRoot.Position).Magnitude
      if dist <= RANGE and humanoid.Health > 0 then
        humanoid:TakeDamage(DAMAGE)
        print("Меч вдарив: " .. otherChar.Name)
      end
    end
  end

  task.wait(0.5)
  canSwing = true
end)
]]`,
      teacherTips: [
        "Handle обов'язковий → без Part з назвою Handle Roblox не показує Tool в руці; часта помилка — назвати Handle інакше.",
        "Tool у StarterPack vs Workspace → StarterPack: всі мають одразу. Workspace: треба підійти і підібрати. Для квестових предметів — Workspace.",
        "Activated не спрацьовує → перевір що Tool у Backpack (рюкзаку) гравця і що він Equipped; Activated не спрацьовує якщо Tool не у руках.",
        "Меч б'є самого себе → перевір otherChar ~= character; без цього гравець б'є власного персонажа.",
        "PointLight залишається після смерті → Unequipped спрацьовує при смерті теж; але якщо ні — додай Characters.Died:Connect для очищення."
      ]
    }
  },
  {
    id: 46,
    stage: 3,
    title: "Таймер та раунди",
    subtitle: "Система раундів: 60 секунд на проходження, відлік на екрані, кінець раунду",
    tech: ["TextLabel countdown", "RemoteEvent round sync", "os.clock()", "tick()"],
    difficulty: 4,
    detail: {
      goal: "Зробити систему раундів: сервер відраховує 60 секунд, надсилає час на всі клієнти, по закінченні скидає гравців на старт.",
      prevLesson: "Урок 45: Tools — інструменти в руках персонажа.",
      nextLesson: "Урок 47: командна гра — Teams і різні точки спауну.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Таймер — серце будь-якої змагальної гри",
          content: "Питання: в яких іграх є таймер? (Mario Kart — кола, серед нас — задачі, Fortnite — зона). Чому таймер робить гру напруженою? Без таймера — можна не поспішати. З таймером — кожна секунда важлива. Аналогія: таймер якісковик у духовці. Поставив — і більше не думаєш, просто робиш. Дзвінок — час вийшов. Але таймер у мережевій грі — це особливо складно: всі гравці мають бачити ОДНЕ і ТЕ САМЕ число. Ось чому сервер рахує, а клієнти тільки показують."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Серверний таймер + синхронізація через RemoteEvent",
          content: "Сервер — єдиний хто рахує час. Кожну секунду (або частіше) надсилає час через RemoteEvent на всі клієнти. Клієнти отримують число і показують у GUI. Чому не рахувати окремо на кожному клієнті? Різні комп'ютери мають різну швидкість, інтернет-затримку — у всіх буде різний час. Сервер — єдина правда. Три фази раунду: Intermission (очікування) → Round (гра) → End (підведення підсумків) → Intermission..."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: 60-секундний раунд",
          content: "Крок 1: RemoteEvent 'UpdateTimer' у ReplicatedStorage. Крок 2: Script — нескінченний цикл: Intermission 10 сек (TextLabel 'Приготуйтесь!'), Round 60 сек (відлік), End 5 сек ('Раунд завершено!'). Крок 3: кожну секунду Round → UpdateTimer:FireAllClients(timeLeft). Крок 4: по закінченні → телепортувати всіх гравців на SpawnLocation. Крок 5: LocalScript — OnClientEvent → оновити TextLabel у HUD. Бонус: колір таймера: зелений (>30), жовтий (10-30), червоний (<10)."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Скільки секунд потрібно для твоєї гри?",
          content: "Обговорюємо: 60 секунд — забагато чи замало для вашого рівня? Тестуємо: запускаємо раунд і дивимось чи встигаємо пройти за 60 сек. Якщо всі встигають за 20 — потрібно або зменшити час або зробити рівень складнішим. Підсумок: тривалість раунду = складність рівня. Підбирати треба разом з плейтестом."
        }
      ],
      luaScript: `-- RoundSystem: сервер рахує час, клієнти показують
-- Script у ServerScriptService

local Players           = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local updateTimer = ReplicatedStorage:WaitForChild("UpdateTimer")
-- UpdateTimer:FireAllClients(timeLeft, phase)
-- phase: "intermission" | "round" | "end"

local INTERMISSION_TIME = 10
local ROUND_TIME        = 60
local END_TIME          = 5

-- Телепорт всіх на старт
local function resetPlayers()
  local spawnPoint = workspace:FindFirstChild("SpawnLocation")
  for _, player in ipairs(Players:GetPlayers()) do
    local character = player.Character
    if character then
      local root = character:FindFirstChild("HumanoidRootPart")
      if root and spawnPoint then
        root.CFrame = spawnPoint.CFrame + Vector3.new(math.random(-5,5), 3, math.random(-5,5))
      end
    end
  end
end

-- Основний цикл раундів
while true do

  -- Фаза 1: Очікування
  print("=== ОЧІКУВАННЯ ===")
  for t = INTERMISSION_TIME, 0, -1 do
    updateTimer:FireAllClients(t, "intermission")
    task.wait(1)
  end

  resetPlayers()

  -- Фаза 2: Раунд іде!
  print("=== РАУНД ПОЧАВСЯ ===")
  for t = ROUND_TIME, 0, -1 do
    updateTimer:FireAllClients(t, "round")
    task.wait(1)
  end

  -- Фаза 3: Підведення підсумків
  print("=== РАУНД ЗАВЕРШЕНО ===")
  updateTimer:FireAllClients(0, "end")
  task.wait(END_TIME)

end`,
      teacherTips: [
        "Духовка-аналогія чудово пояснює навіщо таймер → поставив і більше не думаєш; дзвінок — час вийшов.",
        "Чому сервер рахує а не клієнт → різні комп'ютери = різний час; сервер = єдина правда; аналогія: суддя на матчі, не гравці.",
        "FireAllClients vs FireClient → FireAllClients надсилає всім одразу; якщо треба одному — FireClient(player, ...).",
        "Таймер скидається при перезавантаженні сервера → це нормально; якщо треба зберігати між сесіями — DataStore (урок 48+).",
        "Учень хоче показати переможця → в кінці раунду знайти гравця з найбільшими монетами через ipairs і порівняння."
      ]
    }
  },
  {
    id: 47,
    stage: 3,
    title: "Multiplayer: командна гра",
    subtitle: "Команди гравців, різні спавни, рахунок команди в leaderboard",
    tech: ["Teams Service", "Team object", "TeamColor", "Players:GetPlayers()"],
    difficulty: 4,
    detail: {
      goal: "Розділити гравців на дві команди з різними кольорами і точками спауну, і показати рахунок кожної команди в leaderstats.",
      prevLesson: "Урок 46: система раундів — сервер рахує, клієнти показують.",
      nextLesson: "Урок 48: меню паузи — натиснув Escape, з'явилось меню.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Команди — чому разом веселіше?",
          content: "Питання: в яких іграх є команди? Among Us (екіпаж vs самозванці), TF2 (червоні vs сині), футбол. Чому командна гра цікавіша ніж кожен сам за себе? Аналогія: у командній грі ти відповідаєш не тільки за себе — це змушує думати ширше. Перемога команди = твоя перемога, навіть якщо сам зробив мало. Сьогодні розіб'ємо гравців на Червоних і Синіх — і нехай перемагає найкраща команда."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Teams Service і розподіл гравців",
          content: "Teams — сервіс Roblox що керує командами. Team — об'єкт з властивостями: Name, TeamColor, AutoAssignable. AutoAssignable = true → Roblox сам розподіляє нових гравців рівномірно. player.Team → команда гравця. player.TeamColor → колір. SpawnLocation.TeamColor → гравець спаунується тут якщо та ж команда. Щоб рахувати очки команди — IntValue у Team об'єкті, або окрема таблиця на сервері."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: Червоні проти Синіх",
          content: "Крок 1: у Teams (у Explorer) створити два Team — Red Team (BrickColor.Red) і Blue Team (BrickColor.Blue), AutoAssignable = true. Крок 2: у Workspace два SpawnLocation з відповідними TeamColor. Крок 3: Script — функція getTeamScore(team) → підрахувати монети всіх гравців команди. Крок 4: кожні 5 сек вивести рахунок обох команд у Output. Крок 5: у leaderstats додати StringValue 'Команда' = назва команди гравця. Бонус: FireAllClients з рахунком → TextLabel у HUD показує рахунок в реальному часі."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Чи збалансовані команди?",
          content: "Два раунди: рахунок після кожного. Питання: чи однаково сильні обидві команди? Якщо одна завжди виграє — дисбаланс. Обговорюємо: як балансувати команди? Автоматичний розподіл, вирівнювання рівнів, гандикап. Підсумок: мультиплеєрний баланс — одна з найскладніших задач у геймдизайні. Навіть великі студії роками налаштовують це."
        }
      ],
      luaScript: `-- TeamSystem: дві команди, різні спавни, рахунок
-- Script у ServerScriptService

local Players  = game:GetService("Players")
local Teams    = game:GetService("Teams")

-- Знаходимо команди (їх треба створити у Explorer → Teams)
local redTeam  = Teams:WaitForChild("Red Team")
local blueTeam = Teams:WaitForChild("Blue Team")

-- Порахувати монети всіх гравців однієї команди
local function getTeamScore(team)
  local total = 0
  for _, player in ipairs(Players:GetPlayers()) do
    if player.Team == team then
      local stats = player:FindFirstChild("leaderstats")
      if stats then
        local coins = stats:FindFirstChild("Монети")
        if coins then
          total = total + coins.Value
        end
      end
    end
  end
  return total
end

-- Додати назву команди у leaderstats
local function setupTeamLabel(player)
  -- Чекаємо поки Roblox призначить команду
  task.wait(1)

  local stats = player:FindFirstChild("leaderstats")
  if not stats then return end

  -- StringValue "Команда" покаже назву у таблиці лідерів
  local teamLabel = Instance.new("StringValue")
  teamLabel.Name   = "Команда"
  teamLabel.Value  = player.Team and player.Team.Name or "Без команди"
  teamLabel.Parent = stats

  print(player.Name .. " → " .. teamLabel.Value)
end

Players.PlayerAdded:Connect(function(player)
  player.CharacterAdded:Connect(function()
    setupTeamLabel(player)
  end)
end)

-- Показуємо рахунок кожні 10 секунд
task.spawn(function()
  while true do
    task.wait(10)
    local redScore  = getTeamScore(redTeam)
    local blueScore = getTeamScore(blueTeam)
    print("=== РАХУНОК ===")
    print("Червоні:  " .. redScore)
    print("Сині:     " .. blueScore)
    if redScore > blueScore then
      print("Лідирують Червоні!")
    elseif blueScore > redScore then
      print("Лідирують Сині!")
    else
      print("Нічия!")
    end
  end
end)`,
      teacherTips: [
        "Команди не з'являються → Teams треба створити у Explorer вручну, не через скрипт; AutoAssignable = true для автоматичного розподілу.",
        "Гравець спаунується не там → SpawnLocation.TeamColor має точно збігатись з Team.TeamColor — і назва і колір.",
        "AutoAssignable розподіляє нерівно → Roblox намагається вирівняти але не завжди ідеально; для турнірного балансу призначай вручну.",
        "StringValue у leaderstats → показується як рядок у таблиці лідерів; корисно для відображення команди, класу, фракції.",
        "Учень хоче дружній вогонь вимкнути → перевіряй player.Team == victim.Team перед TakeDamage; якщо однакові команди — пропускати."
      ]
    }
  },
  {
    id: 48,
    stage: 3,
    title: "Меню паузи та налаштувань",
    subtitle: "Кнопка паузи відкриває меню з регулюванням гучності та поверненням у лобі",
    tech: ["ScreenGui ZIndex", "Frame animation tween", "UserInputService", "KeyCode"],
    difficulty: 4,
    detail: {
      goal: "Зробити меню паузи: Escape відкриває/закриває Frame з кнопками Resume, Settings та Quit.",
      prevLesson: "Урок 47 — RemoteEvent: сервер отримує дані від клієнта.",
      nextLesson: "Урок 49 — мінімапа з відстеженням позиції гравця.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: пульт телевізора",
          content: "Коли ти натискаєш паузу на Netflix — екран не зникає, він просто стає темнішим і зʼявляється меню. Наш Frame — це те саме меню. Він завжди існує у коді, але ми його приховуємо (Visible = false) і показуємо лише коли треба."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "UserInputService та KeyCode",
          content: "UserInputService слухає клавіатуру і мишу. KeyCode.Escape — це код клавіші Escape. Ми підписуємося на подію InputBegan і перевіряємо: якщо натиснуто Escape — міняємо Visible у Frame. ZIndex визначає який елемент малюється поверх — більше число = вище. Tween робить анімацію: розтягує Frame від нуля до повного розміру."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: будуємо меню паузи",
          content: "1. Створити ScreenGui (ResetOnSpawn = false) → Frame PauseMenu (видимий = false, ZIndex = 10, розмір 0.4×0.5). 2. Додати кнопки Resume, Settings, Quit. 3. LocalScript: підписатися на UserInputService.InputBegan, при Escape змінювати видимість через Tween. 4. Resume — закриває меню. 5. Quit — teleport гравця в lobby або kick. 6. Додати підсвічування фону (BackgroundTransparency = 0.3) коли меню відкрите."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Тест і підсумок",
          content: "Тест: натисни Escape — меню зʼявляється плавно. Натисни ще раз — зникає. Натисни Resume — теж закривається. Запитай учня: як зробити так, щоб гравець не міг рухатись коли меню відкрите? (підказка: UserInputService.ModalEnabled або заблокувати character controls)"
        }
      ],
      luaScript: `-- LocalScript у StarterPlayerScripts
local UIS = game:GetService("UserInputService")
local TweenService = game:GetService("TweenService")
local Players = game:GetService("Players")

local player = Players.LocalPlayer
local gui = player.PlayerGui:WaitForChild("PauseGui")
local frame = gui:WaitForChild("PauseMenu")
local resumeBtn = frame:WaitForChild("Resume")
local quitBtn = frame:WaitForChild("Quit")

local isOpen = false

local function openTween()
  frame.Visible = true
  frame.Size = UDim2.new(0, 0, 0, 0)
  frame.Position = UDim2.new(0.5, 0, 0.5, 0)
  local tween = TweenService:Create(frame,
    TweenInfo.new(0.3, Enum.EasingStyle.Back),
    {Size = UDim2.new(0.4, 0, 0.5, 0),
     Position = UDim2.new(0.3, 0, 0.25, 0)}
  )
  tween:Play()
end

local function closeTween()
  local tween = TweenService:Create(frame,
    TweenInfo.new(0.2, Enum.EasingStyle.Quad),
    {Size = UDim2.new(0, 0, 0, 0)}
  )
  tween:Play()
  tween.Completed:Connect(function()
    frame.Visible = false
  end)
end

UIS.InputBegan:Connect(function(input, processed)
  if processed then return end
  if input.KeyCode == Enum.KeyCode.Escape then
    isOpen = not isOpen
    if isOpen then openTween() else closeTween() end
  end
end)

resumeBtn.MouseButton1Click:Connect(function()
  isOpen = false
  closeTween()
end)

quitBtn.MouseButton1Click:Connect(function()
  -- Повертаємо гравця в лобі
  local TeleportService = game:GetService("TeleportService")
  -- TeleportService:Teleport(LOBBY_PLACE_ID, player)
  player:Kick("Ти вийшов з гри. До зустрічі!")
end)`,
      teacherTips: [
        "Учень не бачить меню — перевір ZIndex: він має бути більшим за інші GUI елементи.",
        "Tween не грає плавно — переконайся що Size на початку (0,0,0,0), а не вже повний.",
        "Escape не спрацьовує — перевір processed: якщо true, подія перехоплена системою (наприклад, чат).",
        "Кнопки не клікаються — перевір ZIndex кнопок: вони мають бути вищі за Frame."
      ]
    }
  },
  {
    id: 49,
    stage: 3,
    title: "Карта (Map) та мінімапа",
    subtitle: "Схема рівня в куті екрану, маркер гравця рухається по мінімапі",
    tech: ["ViewportFrame", "ImageLabel map", "Player position tracking", "LocalScript"],
    difficulty: 5,
    detail: {
      goal: "Зробити мінімапу в кутку екрана: зображення карти + точка-маркер що рухається відповідно до позиції гравця.",
      prevLesson: "Урок 48 — меню паузи з анімацією.",
      nextLesson: "Урок 50 — спливаючі сповіщення.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: карта у телефоні",
          content: "Коли ти дивишся Google Maps — є велика карта міста і синя точка що показує де ти. Ми зробимо те саме: зображення рівня в кутку екрану і точка що рухається. Секрет — ми перетворюємо позицію гравця в 3D (Vector3) на позицію точки на 2D карті (UDim2)."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Як переводити 3D координати в 2D",
          content: "Рівень займає певну область, наприклад від -500 до 500 по X і Z. Мінімапа має розмір 200×200 пікселів. Формула: mapX = (worldX - minX) / (maxX - minX) * mapWidth. Те саме для Z. Результат — відносна позиція точки на зображенні карти. RunService.Heartbeat оновлює позицію кожен кадр."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: мінімапа",
          content: "1. Скріншот рівня зверху (або намалювати схему) — завантажити як ImageLabel. 2. Створити Frame Minimap (200×200, кут екрану). 3. Всередині ImageLabel з картою + Frame PlayerDot (8×8, червоний, CircleCorner). 4. LocalScript: RunService.Heartbeat — отримуємо HumanoidRootPart.Position, конвертуємо в 2D, оновлюємо PlayerDot.Position. 5. Тест: ходи по рівню — точка рухається по карті."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Розширення та підсумок",
          content: "Запитай: що станеться якщо гравець вийде за межі карти? (точка вилетить за краї — треба clamp). Показати math.clamp(value, min, max). Бонус для швидких: додати маркери checkpoint на карті."
        }
      ],
      luaScript: `-- LocalScript у StarterPlayerScripts
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")

local player = Players.LocalPlayer
local gui = player.PlayerGui:WaitForChild("MinimapGui")
local minimap = gui:WaitForChild("Minimap")
local playerDot = minimap:WaitForChild("PlayerDot")

-- Межі світу (налаштуй під свій рівень)
local WORLD_MIN_X = -500
local WORLD_MAX_X = 500
local WORLD_MIN_Z = -500
local WORLD_MAX_Z = 500

local MAP_SIZE = 200 -- пікселі

local function worldToMap(worldPos)
  local relX = (worldPos.X - WORLD_MIN_X) / (WORLD_MAX_X - WORLD_MIN_X)
  local relZ = (worldPos.Z - WORLD_MIN_Z) / (WORLD_MAX_Z - WORLD_MIN_Z)
  -- Обмежуємо щоб точка не виходила за карту
  relX = math.clamp(relX, 0, 1)
  relZ = math.clamp(relZ, 0, 1)
  return relX, relZ
end

RunService.Heartbeat:Connect(function()
  local character = player.Character
  if not character then return end
  local root = character:FindFirstChild("HumanoidRootPart")
  if not root then return end

  local rx, rz = worldToMap(root.Position)

  -- Позиція відносно кутку карти (мінус половина точки для центрування)
  playerDot.Position = UDim2.new(rx, -4, rz, -4)
end)`,
      teacherTips: [
        "Точка не рухається — перевір чи PlayerDot знаходиться всередині Frame Minimap (не всередині ImageLabel).",
        "Точка вилітає за карту — переконайся що WORLD_MIN/MAX відповідають реальним розмірам рівня.",
        "Карта виглядає порожньою — ImageLabel потребує завантаженого AssetId зображення.",
        "Позиція карти нарахована неправильно — Z у Roblox відповідає вертикальній осі на 2D карті, не Y."
      ]
    }
  },
  {
    id: 50,
    stage: 3,
    title: "Сповіщення (Notifications)",
    subtitle: "Спливаючі повідомлення: +10 монет, Level Up!, Checkpoint!, Game Over",
    tech: ["Frame tween in/out", "TweenService", "UICorner", "notification queue"],
    difficulty: 3,
    detail: {
      goal: "Система сповіщень: сервер стріляє RemoteEvent, клієнт показує гарне спливаюче повідомлення яке зникає через 2 секунди.",
      prevLesson: "Урок 49 — мінімапа з маркером гравця.",
      nextLesson: "Урок 51 — система скінів персонажа.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: повідомлення на телефоні",
          content: "Коли тобі приходить повідомлення в телефоні — вгорі зʼявляється банер, ти його бачиш кілька секунд, і воно зникає. Якщо прийшло 3 повідомлення підряд — вони стають у чергу і показуються по одному. Ми зробимо точно таку саму систему для нашої гри."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Черга сповіщень (queue)",
          content: "Черга — це список завдань. Нові сповіщення додаються в кінець таблиці (table.insert). Обробник бере перше (table.remove(queue, 1)), показує і після завершення анімації бере наступне. Це запобігає одночасному показу кількох банерів. RemoteEvent доставляє текст і колір з сервера на клієнт."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: система сповіщень",
          content: "1. NotificationGui → Frame NotifBanner (зверху екрану, прихований). UICorner, TextLabel, UIGradient для кольору. 2. LocalScript: черга сповіщень + функція showNotif(text, color). 3. Tween: влітає зверху → чекає 2 сек → улітає назад вгору. 4. RemoteEvent ShowNotif у ReplicatedStorage. 5. Server: при підборі монети — FireClient(player, \"+10 монет\", Color3). 6. Тест: збирай монети — сповіщення зʼявляються по черзі."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Різні типи сповіщень",
          content: "Додай кольори: зелений для монет, жовтий для Level Up, синій для Checkpoint, червоний для Game Over. Запитай учня: як зробити щоб важливі сповіщення завжди показувалися першими? (підказка: priority у черзі)"
        }
      ],
      luaScript: `-- LocalScript у StarterPlayerScripts
local Players = game:GetService("Players")
local TweenService = game:GetService("TweenService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local player = Players.LocalPlayer
local gui = player.PlayerGui:WaitForChild("NotifGui")
local banner = gui:WaitForChild("NotifBanner")
local label = banner:WaitForChild("TextLabel")

local queue = {}
local isShowing = false

local SHOW_POS  = UDim2.new(0.5, -150, 0.05, 0)
local HIDE_POS  = UDim2.new(0.5, -150, -0.1, 0)

local function processQueue()
  if isShowing or #queue == 0 then return end
  isShowing = true

  local notif = table.remove(queue, 1)
  label.Text = notif.text
  banner.BackgroundColor3 = notif.color or Color3.fromRGB(40, 40, 40)
  banner.Position = HIDE_POS
  banner.Visible = true

  -- Влітає
  local tweenIn = TweenService:Create(banner,
    TweenInfo.new(0.3, Enum.EasingStyle.Back, Enum.EasingDirection.Out),
    {Position = SHOW_POS}
  )
  tweenIn:Play()
  tweenIn.Completed:Wait()

  task.wait(2)

  -- Вилітає
  local tweenOut = TweenService:Create(banner,
    TweenInfo.new(0.25, Enum.EasingStyle.Quad, Enum.EasingDirection.In),
    {Position = HIDE_POS}
  )
  tweenOut:Play()
  tweenOut.Completed:Wait()

  banner.Visible = false
  isShowing = false
  processQueue() -- наступне у черзі
end

local showEvent = ReplicatedStorage:WaitForChild("ShowNotif")
showEvent.OnClientEvent:Connect(function(text, color)
  table.insert(queue, {text = text, color = color})
  processQueue()
end)

-- Серверний скрипт (Script у ServerScriptService)
--[[
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local event = Instance.new("RemoteEvent")
event.Name = "ShowNotif"
event.Parent = ReplicatedStorage

-- Приклад виклику при підборі монети:
-- event:FireClient(player, "+10 монет!", Color3.fromRGB(80, 200, 80))
-- event:FireClient(player, "Level Up!", Color3.fromRGB(255, 200, 0))
--]]`,
      teacherTips: [
        "Банер не рухається — перевір що Position на початку встановлена у HIDE_POS перед Tween.",
        "Сповіщення накладаються одне на одне — перевір логіку isShowing: вона має блокувати показ поки поточне ще видиме.",
        "Текст не оновлюється — label.Text треба змінювати ДО Tween, а не після.",
        "RemoteEvent не знаходиться — WaitForChild чекає безкінечно якщо назва неправильна, перевір написання."
      ]
    }
  },
  {
    id: 51,
    stage: 3,
    title: "Система скінів персонажа",
    subtitle: "Гравець вибирає скін в магазині — змінюється колір або одяг персонажа",
    tech: ["CharacterAppearance", "Shirt/Pants objects", "BodyColors", "ApplyDescription()"],
    difficulty: 4,
    detail: {
      goal: "Зробити магазин скінів: гравець обирає колір або сорочку — персонаж змінює вигляд одразу в грі.",
      prevLesson: "Урок 50 — система сповіщень.",
      nextLesson: "Урок 52 — ефекти частинок.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: примірювальна кімната",
          content: "Уяви магазин одягу де ти заходиш у кабінку, приміряєш сорочку — і виходиш вже в новому одязі. У Roblox ми робимо те саме: гравець клікає на скін у GUI, і ми змінюємо Shirt або BodyColors на його персонажі. Одяг в Roblox — це обʼєкти Shirt та Pants всередині Character."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "BodyColors та Shirt/Pants",
          content: "Character містить BodyColors — обʼєкт з властивостями HeadColor, TorsoColor, LeftArmColor тощо. Ми можемо їх змінювати через скрипт. Shirt і Pants мають властивість ShirtTemplate/PantsTemplate — це AssetId текстури. Щоб змінити одяг: знайти або створити Shirt у Character, встановити ShirtTemplate = 'rbxassetid://НОМЕР'."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: магазин скінів",
          content: "1. GUI з кількома кнопками скінів (колір або одяг). 2. RemoteEvent ChangeAppearance у ReplicatedStorage. 3. LocalScript: при кліку FireServer(skinId). 4. Server Script: отримує skinId → шукає Character гравця → змінює BodyColors або Shirt. 5. Таблиця скінів: {skinId = {color = ..., shirt = ..., pants = ...}}. 6. Тест: клікай на скіни — персонаж змінюється."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Збереження скіну",
          content: "Запитай: що станеться після респауну? (скін скинеться до стандартного). Як це вирішити? Зберегти вибраний скін у leaderstats або DataStore і застосовувати при CharacterAdded. Покажи концепцію — реалізацію у DataStore буде в уроці 55."
        }
      ],
      luaScript: `-- Script у ServerScriptService
local ReplicatedStorage = game:GetService("ReplicatedStorage")

-- Таблиця доступних скінів
local SKINS = {
  red    = {head = Color3.fromRGB(255, 80, 80),  torso = Color3.fromRGB(200, 50, 50)},
  blue   = {head = Color3.fromRGB(80, 120, 255), torso = Color3.fromRGB(50, 80, 200)},
  green  = {head = Color3.fromRGB(80, 200, 80),  torso = Color3.fromRGB(50, 150, 50)},
  yellow = {head = Color3.fromRGB(255, 220, 50), torso = Color3.fromRGB(200, 170, 30)},
}

local event = Instance.new("RemoteEvent")
event.Name = "ChangeAppearance"
event.Parent = ReplicatedStorage

event.OnServerEvent:Connect(function(player, skinId)
  local skin = SKINS[skinId]
  if not skin then return end

  local character = player.Character
  if not character then return end

  local bodyColors = character:FindFirstChild("Body Colors")
  if bodyColors then
    bodyColors.HeadColor    = skin.head
    bodyColors.TorsoColor   = skin.torso
    bodyColors.LeftArmColor = skin.torso
    bodyColors.RightArmColor= skin.torso
    bodyColors.LeftLegColor = skin.head
    bodyColors.RightLegColor= skin.head
  end
end)

-- LocalScript у StarterGui
--[[
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local event = ReplicatedStorage:WaitForChild("ChangeAppearance")

-- Кнопки скінів у GUI
local gui = script.Parent
for _, btn in ipairs(gui:GetDescendants()) do
  if btn:IsA("TextButton") and btn:GetAttribute("SkinId") then
    btn.MouseButton1Click:Connect(function()
      event:FireServer(btn:GetAttribute("SkinId"))
    end)
  end
end
--]]`,
      teacherTips: [
        "Скін не змінюється — перевір що Character вже завантажений коли виконується скрипт (CharacterAdded).",
        "BodyColors не знаходиться — назва обʼєкту 'Body Colors' з пробілом, а не 'BodyColors'.",
        "Скін скидається після смерті — це нормально поки немає DataStore, поясни що це вирішимо в уроці 55.",
        "Одяг перекриває кольори — Shirt накладається поверх BodyColors, для кольорових скінів краще видаляти Shirt."
      ]
    }
  },
  {
    id: 52,
    stage: 3,
    title: "Ефекти частинок (ParticleEmitter)",
    subtitle: "Частинки при підборі монет, при смерті, при досягненні фінішу",
    tech: ["ParticleEmitter", "Emit()", "Lifetime", "Speed", "Color Sequence"],
    difficulty: 3,
    detail: {
      goal: "Навчитися використовувати ParticleEmitter: зробити вибух частинок при підборі монети та красивий салют на фінішній платформі.",
      prevLesson: "Урок 51 — система скінів персонажа.",
      nextLesson: "Урок 53 — ModuleScript та організація коду.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: бризки бризкалки",
          content: "ParticleEmitter — це як бризкалка. Вона постійно випускає краплі (частинки) у різні боки. Ми можемо налаштувати: як швидко вони летять (Speed), скільки живуть (Lifetime), якого кольору (Color), скільки штук за раз (Emit). Вмикаємо бризкалку — відразу вибух крапель!"
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Властивості ParticleEmitter",
          content: "Enabled = true/false — чи працює постійно. Emit(n) — випустити n частинок одразу (вибух). Lifetime — скільки секунд живе частинка. Speed — NumberRange(min, max). Color — ColorSequence: масив ключових кольорів. Size — NumberSequence: розмір від народження до смерті. Rate — скільки частинок на секунду при Enabled=true."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: частинки монети і фінішу",
          content: "1. У монету (CoinPart) додати ParticleEmitter, Enabled = false, колір жовтий/золотий, Lifetime 0.5, Speed 10-20. 2. При підборі: emitter:Emit(20), потім task.wait, видалити монету. 3. Фінішна платформа: великий ParticleEmitter, Enabled = true, кольорова веселка через ColorSequence. 4. При смерті: SpawnLocation або HumanoidRootPart → emitter:Emit(50), червоні частинки. 5. Тест: збирай монети та добігай до фінішу."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Тюнінг та підсумок",
          content: "Дай учню 5 хвилин пограти з параметрами: змінити кольори, швидкість, кількість частинок. Мета — щоб ефект виглядав «класно» на його думку. Запитай: чому ми не видаляємо монету одразу, а спочатку Emit? (щоб частинки встигли появитися)"
        }
      ],
      luaScript: `-- Script у ServerScriptService (або Script у монеті)
local function setupCoin(coin)
  local emitter = coin:FindFirstChild("ParticleEmitter")
  if not emitter then
    emitter = Instance.new("ParticleEmitter")
    emitter.Enabled = false
    emitter.Lifetime = NumberRange.new(0.3, 0.8)
    emitter.Speed = NumberRange.new(8, 20)
    emitter.Size = NumberSequence.new({
      NumberSequenceKeypoint.new(0, 0.3),
      NumberSequenceKeypoint.new(1, 0)
    })
    emitter.Color = ColorSequence.new({
      ColorSequenceKeypoint.new(0, Color3.fromRGB(255, 220, 0)),
      ColorSequenceKeypoint.new(1, Color3.fromRGB(255, 140, 0))
    })
    emitter.Parent = coin
  end
  return emitter
end

-- Обробник торкання монети
local function onCoinTouched(coin, hit)
  local character = hit.Parent
  local player = game.Players:GetPlayerFromCharacter(character)
  if not player then return end

  local emitter = setupCoin(coin)

  -- Вибух частинок, потім видалення
  coin.Anchored = true
  coin.CanCollide = false
  coin.Transparency = 1
  emitter:Emit(25)

  -- Нараховуємо монети
  local stats = player:FindFirstChild("leaderstats")
  if stats and stats:FindFirstChild("Coins") then
    stats.Coins.Value = stats.Coins.Value + 10
  end

  task.delay(0.8, function()
    coin:Destroy()
  end)
end

-- Підключення до всіх монет
for _, coin in ipairs(workspace:GetDescendants()) do
  if coin.Name == "CoinPart" then
    coin.Touched:Connect(function(hit)
      onCoinTouched(coin, hit)
    end)
  end
end

-- Фінішний ефект (у Finish Part)
--[[
local finish = workspace:FindFirstChild("FinishPart")
if finish then
  local rainbow = Instance.new("ParticleEmitter")
  rainbow.Enabled = true
  rainbow.Rate = 30
  rainbow.Lifetime = NumberRange.new(1, 2)
  rainbow.Speed = NumberRange.new(5, 15)
  rainbow.Color = ColorSequence.new({
    ColorSequenceKeypoint.new(0,   Color3.fromRGB(255, 0, 0)),
    ColorSequenceKeypoint.new(0.33, Color3.fromRGB(0, 255, 0)),
    ColorSequenceKeypoint.new(0.66, Color3.fromRGB(0, 0, 255)),
    ColorSequenceKeypoint.new(1,   Color3.fromRGB(255, 255, 0))
  })
  rainbow.Parent = finish
end
--]]`,
      teacherTips: [
        "Частинки не видно — перевір що emitter.Enabled = false перед Emit(), інакше він вже міг вичерпатись.",
        "Частинки летять в одну сторону — перевір SpreadAngle: має бути Vector2.new(180, 180) для вибуху у всі боки.",
        "Монета зникає до частинок — переконайся що coin.Transparency = 1 (прозора, але ще є) і Destroy лише через task.delay.",
        "Занадто багато частинок гальмують гру — Rate > 100 або Emit > 200 може сповільнити. Тримай Emit < 50 для монет."
      ]
    }
  },
  {
    id: 53,
    stage: 3,
    title: "Модульні скрипти (ModuleScript)",
    subtitle: "Виносимо логіку магазину, інвентарю та stats в ModuleScript для чистоти коду",
    tech: ["ModuleScript", "require()", "return table", "code organization"],
    difficulty: 4,
    detail: {
      goal: "Зрозуміти ModuleScript: як виносити функції в окремий файл і підключати їх через require() щоб код не перетворювався на кашу.",
      prevLesson: "Урок 52 — ефекти частинок.",
      nextLesson: "Урок 54 — стрес-тест з 4 гравцями.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: кулінарна книга",
          content: "Уяви що ти готуєш борщ і суп одночасно. Щоб не писати рецепт картопляного бульйону двічі — ти виносиш його в окрему сторінку кулінарної книги. ModuleScript — це і є така сторінка. Потрібен бульйон — відкрив книгу (require), взяв рецепт. Не треба копіювати код у кожен скрипт."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Як працює ModuleScript",
          content: "ModuleScript повертає таблицю (return {}). Всередині — функції та змінні. Інший скрипт пише: local MyModule = require(path.to.Module). Після цього може викликати MyModule.functionName(). ModuleScript виконується один раз і результат кешується — всі хто його require() отримують той самий обʼєкт. Зручно для налаштувань, утиліт і загального стану."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: CoinManager ModuleScript",
          content: "1. Створити ModuleScript CoinManager у ReplicatedStorage. 2. Написати функції: addCoins(player, amount), getCoins(player), resetCoins(player). 3. У Server Script: local CoinManager = require(RS.CoinManager), замінити всі прямі зміни leaderstats на виклики CoinManager. 4. Тест: монети продовжують працювати але логіка тепер в одному місці. 5. Бонус: зробити ConfigModule з усіма константами гри (COIN_VALUE = 10 тощо)."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Навіщо це потрібно",
          content: "Питання до учня: якщо ти хочеш змінити вартість монети з 10 на 15 — скільки місць треба змінити без ModuleScript? А з ним? Це і є принцип DRY (Don't Repeat Yourself). Покажи як виглядає код до і після рефакторингу."
        }
      ],
      luaScript: `-- ModuleScript: CoinManager (у ReplicatedStorage або ServerStorage)
local CoinManager = {}

-- Додати монети гравцю
function CoinManager.addCoins(player, amount)
  local stats = player:FindFirstChild("leaderstats")
  if not stats then return end
  local coins = stats:FindFirstChild("Coins")
  if not coins then return end
  coins.Value = coins.Value + amount
  print(player.Name .. " отримав " .. amount .. " монет. Всього: " .. coins.Value)
end

-- Отримати кількість монет
function CoinManager.getCoins(player)
  local stats = player:FindFirstChild("leaderstats")
  if not stats then return 0 end
  local coins = stats:FindFirstChild("Coins")
  return coins and coins.Value or 0
end

-- Скинути монети до нуля
function CoinManager.resetCoins(player)
  local stats = player:FindFirstChild("leaderstats")
  if not stats then return end
  local coins = stats:FindFirstChild("Coins")
  if coins then coins.Value = 0 end
end

-- Перевірити чи вистачає монет для покупки
function CoinManager.canAfford(player, price)
  return CoinManager.getCoins(player) >= price
end

-- Витратити монети (повертає true якщо успішно)
function CoinManager.spend(player, amount)
  if not CoinManager.canAfford(player, amount) then
    return false
  end
  CoinManager.addCoins(player, -amount)
  return true
end

return CoinManager

-- Використання в іншому Script:
--[[
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local CoinManager = require(ReplicatedStorage:WaitForChild("CoinManager"))

-- При підборі монети:
CoinManager.addCoins(player, 10)

-- При покупці в магазині:
if CoinManager.spend(player, 50) then
  -- видати товар
else
  -- показати "Недостатньо монет"
end
--]]`,
      teacherTips: [
        "require() повертає nil — перевір що ModuleScript має return в кінці і шлях до нього правильний.",
        "Зміни у ModuleScript не зберігаються між викликами — ModuleScript кешується, тому таблиця зі станом спільна для всіх хто робить require().",
        "Учень плутає ModuleScript і Script — ModuleScript сам по собі нічого не робить, він тільки надає функції іншим скриптам.",
        "Циклічний require — якщо A require B і B require A — помилка. Вирішення: виносити спільне у третій модуль."
      ]
    }
  },
  {
    id: 54,
    stage: 3,
    title: "Стрес-тест: 4 гравці одночасно",
    subtitle: "Мультиплеєр-тест: запускаємо 4 клієнти, перевіряємо синхронізацію та баги",
    tech: ["Local Server test", "Players simulation", "RemoteEvent debugging"],
    difficulty: 4,
    detail: {
      goal: "Запустити локальний мультиплеєр-тест з 4 клієнтами і знайти та виправити баги синхронізації.",
      prevLesson: "Урок 53 — ModuleScript та організація коду.",
      nextLesson: "Урок 55 — DataStore: збереження монет між сесіями.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: репетиція вистави",
          content: "Перш ніж вистава виходить на сцену — актори роблять генеральну репетицію. Ми зараз робимо те саме: запускаємо всіх 4 гравців одночасно і дивимося що ламається. Краще знайти баг на репетиції ніж на прем'єрі перед 1000 глядачів."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Як запустити Local Server",
          content: "Roblox Studio: Test → Local Server → вибрати кількість гравців (2-4) → Start. Відкриється кілька вікон: одне Server, решта Client. У Server вікні видно всіх гравців. Типові баги мультиплеєру: монета підбирається двома гравцями одночасно (race condition), leaderstats показує чужі дані, GUI одного гравця зʼявляється у всіх."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: тест і виправлення",
          content: "Чекліст тестування: 1. Обидва гравці підбирають одну монету — у кого нараховується? 2. Один гравець помирає — чи скидається рахунок іншого? 3. Сповіщення одного гравця чи не зʼявляється у другого? 4. Мінімапа — кожен бачить свою точку? 5. Скін зміненний одним — чи видно другому? Фіксувати знайдені баги у таблицю: Баг → Причина → Виправлення."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Підсумок Stage 3",
          content: "Це фінальний урок Stage 3! Учень пройшов шлях від базових скриптів до повноцінної мультиплеєрної гри з GUI, ефектами, скінами і сповіщеннями. Попроси показати гру другу або батькам прямо зараз. У Stage 4 чекають DataStore, монетизація і публікація."
        }
      ],
      luaScript: `-- Чекліст для тестування (вставити в Output як print-лог)
-- Script у ServerScriptService: дебаг-логи для тесту

local Players = game:GetService("Players")

-- Лог підключення гравців
Players.PlayerAdded:Connect(function(player)
  print("[SERVER] Гравець підключився: " .. player.Name)
  print("[SERVER] Всього гравців: " .. #Players:GetPlayers())
end)

Players.PlayerRemoving:Connect(function(player)
  print("[SERVER] Гравець вийшов: " .. player.Name)
end)

-- Перевірка race condition для монет
-- Якщо дві Touched події спрацьовують для однієї монети:
local pickedUp = {} -- захист від подвійного підбору

local function safeCoinPickup(coin, player)
  if pickedUp[coin] then
    print("[WARN] Монета " .. coin.Name .. " вже підібрана! Race condition!")
    return false
  end
  pickedUp[coin] = true
  return true
end

-- Приклад захищеного обробника:
--[[
coin.Touched:Connect(function(hit)
  local char = hit.Parent
  local player = Players:GetPlayerFromCharacter(char)
  if not player then return end

  if not safeCoinPickup(coin, player) then return end

  -- безпечне нарахування
  CoinManager.addCoins(player, 10)
  coin:Destroy()
  pickedUp[coin] = nil -- прибрати після знищення
end)
--]]

-- Перевірка GUI ізоляції: FireClient vs FireAllClients
-- НЕПРАВИЛЬНО: event:FireAllClients(player, "+10 монет") -- всі побачать повідомлення
-- ПРАВИЛЬНО:   event:FireClient(player, "+10 монет")     -- тільки цей гравець
print("[INFO] Дебаг-скрипт завантажено. Запусти Local Server з 4 гравцями.")`,
      teacherTips: [
        "Монету підбирають обидва гравці — класичний race condition. Вирішення: таблиця pickedUp або CanCollide = false одразу при першому торканні.",
        "Сповіщення бачать всі — хтось використав FireAllClients замість FireClient. Перевіри всі RemoteEvent виклики.",
        "Leaderstats показує не ті дані — перевір що Stats.Value.Changed підключений до конкретного гравця, а не через LocalScript до будь-якого.",
        "Один клієнт гальмує — можливо нескінченний цикл в LocalScript. Перевір Output у вікні цього клієнта."
      ]
    }
  },

  // ── STAGE 4: POLISH & PUBLISH (55–72) ─────────────────────────────────
  {
    id: 55,
    stage: 4,
    title: "DataStore: збереження монет та прогресу",
    subtitle: "Монети та рівень гравця зберігаються між сесіями через DataStoreService",
    tech: ["DataStoreService", "GetDataStore()", "SetAsync()", "GetAsync()"],
    difficulty: 4,
    detail: {
      goal: "Підключити DataStore: монети і рівень гравця зберігаються після виходу з гри і відновлюються при наступному вході.",
      prevLesson: "Урок 54 — стрес-тест з 4 гравцями.",
      nextLesson: "Урок 56 — DataStore: захист від втрати даних.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: збережена гра",
          content: "Ти грав у Minecraft, зібрав 100 алмазів і вимкнув комп'ютер. Наступного дня запустив — алмази на місці. Це і є DataStore: хмарна пам'ять Roblox де зберігаються дані кожного гравця. Без нього — кожен раз починаєш з нуля. Як якби кожен раз видаляти збережену гру."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "GetAsync і SetAsync",
          content: "DataStoreService:GetDataStore('назва') — отримати базу. GetAsync(ключ) — завантажити дані гравця (ключ = 'player_'..userId). SetAsync(ключ, значення) — зберегти. Важливо: ці функції можуть падати з помилкою — завжди використовувати pcall. Зберігати треба при PlayerRemoving і завантажувати при PlayerAdded."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: зберігаємо монети",
          content: "1. Увімкнути API Services у Game Settings. 2. Server Script: GetDataStore('PlayerData'). 3. PlayerAdded: GetAsync → якщо є дані — встановити leaderstats. 4. PlayerRemoving: SetAsync з поточними монетами. 5. Тест: заробити монети, вийти з гри (зупинити сервер), зайти знову — монети на місці. 6. Перевірити у Developer Console що немає помилок DataStore."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Що може піти не так",
          content: "Запитай: що станеться якщо сервер вилетить і PlayerRemoving не спрацює? (дані не збережуться). Як вирішити? Зберігати кожні 30-60 секунд автоматично через task.wait у циклі. Покажи концепцію — реалізацію з pcall у наступному уроці."
        }
      ],
      luaScript: `-- Script у ServerScriptService: PlayerDataManager
local DataStoreService = game:GetService("DataStoreService")
local Players = game:GetService("Players")

local playerDataStore = DataStoreService:GetDataStore("PlayerData_v1")

-- Завантаження даних при вході
local function loadData(player)
  local key = "player_" .. player.UserId

  local success, data = pcall(function()
    return playerDataStore:GetAsync(key)
  end)

  -- Дефолтні дані якщо нічого немає або помилка
  local coins = 0
  local level = 1

  if success and data then
    coins = data.coins or 0
    level = data.level or 1
    print("[DATA] Завантажено для " .. player.Name .. ": монети=" .. coins)
  elseif not success then
    warn("[DATA] Помилка завантаження для " .. player.Name .. ": " .. tostring(data))
  else
    print("[DATA] Новий гравець: " .. player.Name)
  end

  -- Встановити leaderstats
  local stats = player:WaitForChild("leaderstats")
  if stats then
    local coinsVal = stats:FindFirstChild("Coins")
    local levelVal = stats:FindFirstChild("Level")
    if coinsVal then coinsVal.Value = coins end
    if levelVal then levelVal.Value = level end
  end
end

-- Збереження даних при виході
local function saveData(player)
  local key = "player_" .. player.UserId
  local stats = player:FindFirstChild("leaderstats")
  if not stats then return end

  local data = {
    coins = (stats:FindFirstChild("Coins") and stats.Coins.Value) or 0,
    level = (stats:FindFirstChild("Level") and stats.Level.Value) or 1,
  }

  local success, err = pcall(function()
    playerDataStore:SetAsync(key, data)
  end)

  if success then
    print("[DATA] Збережено для " .. player.Name)
  else
    warn("[DATA] Помилка збереження: " .. tostring(err))
  end
end

Players.PlayerAdded:Connect(loadData)
Players.PlayerRemoving:Connect(saveData)

-- Автозбереження кожні 60 секунд
task.spawn(function()
  while true do
    task.wait(60)
    for _, player in ipairs(Players:GetPlayers()) do
      saveData(player)
    end
  end
end)`,
      teacherTips: [
        "GetAsync повертає nil — нормально для нового гравця. Завжди мати дефолтні значення після GetAsync.",
        "Помилка 'DataStore не доступний' — треба увімкнути API Services: Game Settings → Security → Enable Studio Access to API Services.",
        "Дані не зберігаються в Studio — в Studio DataStore працює тільки якщо увімкнено API Services і гравець залогінений.",
        "PlayerRemoving не встигає зберегти — у production додати game:BindToClose() щоб сервер чекав збереження перед вимкненням."
      ]
    }
  },
  {
    id: 56,
    stage: 4,
    title: "DataStore: захист від втрати даних",
    subtitle: "pcall() для безпечних запитів, retry-логіка при помилці збереження",
    tech: ["pcall()", "UpdateAsync()", "error handling", "retry loop"],
    difficulty: 5,
    detail: {
      goal: "Зробити DataStore надійним: retry при помилках, UpdateAsync замість SetAsync, захист від втрати даних при крашу сервера.",
      prevLesson: "Урок 55 — базовий DataStore для монет.",
      nextLesson: "Урок 57 — збереження інвентарю через JSON.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: відправка листа",
          content: "Уяви що ти відправляєш важливий лист поштою. Перший раз він може загубитися. Розумна людина зберігає квитанцію і якщо відповіді немає — відправляє ще раз. Retry-логіка — це саме так: якщо DataStore не відповів — спробувати ще 3 рази перед тим як здатись."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "UpdateAsync та pcall",
          content: "SetAsync просто перезаписує — якщо два сервери зберігають одночасно, один перезапише дані іншого. UpdateAsync отримує поточне значення і оновлює його безпечно (атомарно). pcall(func) перехоплює помилки: повертає (true, result) або (false, errorMessage). Retry: спробувати 3 рази з паузою між спробами."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: надійний DataStore",
          content: "1. Написати функцію retryAsync(func, maxAttempts) — повторює функцію до maxAttempts раз. 2. Замінити SetAsync на UpdateAsync для збереження. 3. Додати game:BindToClose() — при вимкненні сервера зберегти всіх гравців синхронно. 4. Тест: симулювати помилку (вимкнути WiFi на секунду) і подивитися чи retry спрацьовує. 5. Додати лог всіх помилок в Output."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Чому це важливо",
          content: "Запитай: що станеться якщо Roblox сервер вилетить прямо під час збереження? (BindToClose дає 30 секунд на збереження). Що якщо DataStore перевантажений і всі запити відхиляються? (ліміт: 60+numPlayers*10 запитів на хвилину). Це реальні проблеми у великих іграх."
        }
      ],
      luaScript: `-- Script у ServerScriptService: надійний DataStore
local DataStoreService = game:GetService("DataStoreService")
local Players = game:GetService("Players")

local playerDB = DataStoreService:GetDataStore("PlayerData_v2")

-- Функція з retry логікою
local function retryAsync(asyncFunc, maxAttempts)
  maxAttempts = maxAttempts or 3
  local lastError
  for attempt = 1, maxAttempts do
    local success, result = pcall(asyncFunc)
    if success then
      return true, result
    else
      lastError = result
      warn("[RETRY] Спроба " .. attempt .. "/" .. maxAttempts .. " не вдалась: " .. tostring(result))
      if attempt < maxAttempts then
        task.wait(2 ^ attempt) -- експоненційна затримка: 2, 4, 8 сек
      end
    end
  end
  return false, lastError
end

-- UpdateAsync: безпечне оновлення (не перезаписує паралельні зміни)
local function saveData(player)
  local key = "player_" .. player.UserId
  local stats = player:FindFirstChild("leaderstats")
  if not stats then return end

  local newData = {
    coins = stats:FindFirstChild("Coins") and stats.Coins.Value or 0,
    level = stats:FindFirstChild("Level") and stats.Level.Value or 1,
    savedAt = os.time()
  }

  local success, err = retryAsync(function()
    playerDB:UpdateAsync(key, function(oldData)
      -- Якщо нові монети більші — зберігаємо нові (захист від відкату)
      if oldData and oldData.coins and oldData.coins > newData.coins then
        newData.coins = oldData.coins
      end
      return newData
    end)
  end, 3)

  if success then
    print("[SAVE] " .. player.Name .. " збережено успішно")
  else
    warn("[SAVE] Не вдалось зберегти " .. player.Name .. ": " .. tostring(err))
  end
end

local function loadData(player)
  local key = "player_" .. player.UserId
  local success, data = retryAsync(function()
    return playerDB:GetAsync(key)
  end, 3)

  local coins = 0
  local level = 1
  if success and data then
    coins = data.coins or 0
    level = data.level or 1
  end

  local stats = player:WaitForChild("leaderstats")
  if stats then
    if stats:FindFirstChild("Coins") then stats.Coins.Value = coins end
    if stats:FindFirstChild("Level") then stats.Level.Value = level end
  end
end

-- Зберегти всіх при вимкненні сервера (30 секунд на все)
game:BindToClose(function()
  print("[SERVER] Збереження всіх гравців перед вимкненням...")
  for _, player in ipairs(Players:GetPlayers()) do
    saveData(player)
  end
  print("[SERVER] Збереження завершено.")
end)

Players.PlayerAdded:Connect(loadData)
Players.PlayerRemoving:Connect(saveData)`,
      teacherTips: [
        "UpdateAsync приймає функцію-трансформер — якщо вона повертає nil, DataStore НЕ оновлюється. Корисно для скасування при певних умовах.",
        "BindToClose не чекає async — треба обернути збереження у task.spawn і відстежити завершення через таблицю завершених.",
        "Ліміт DataStore — 60 + numPlayers*10 запитів на хвилину. При 20 гравцях це 260 запитів. Авто-збереження кожні 60 сек безпечно.",
        "Дані 'відкотились' — хтось використовував SetAsync паралельно. Перейди тільки на UpdateAsync у всіх місцях."
      ]
    }
  },
  {
    id: 57,
    stage: 4,
    title: "DataStore: збереження інвентарю",
    subtitle: "Зберігаємо таблицю предметів гравця у DataStore та відновлюємо при вході",
    tech: ["JSON encode/decode", "HttpService:JSONEncode()", "table serialization"],
    difficulty: 5,
    detail: {
      goal: "Зберігати і відновлювати інвентар гравця (куплені скіни, предмети) через DataStore з серіалізацією таблиць.",
      prevLesson: "Урок 56 — надійний DataStore з retry.",
      nextLesson: "Урок 58 — Game Passes та VIP.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: рюкзак у шафі",
          content: "Уяви що після школи ти кладеш рюкзак у шафу. Наступного ранку відкриваєш — все на місці: зошити, ручки, обіднє. Інвентар гравця — той самий рюкзак. DataStore — шафа. JSON — це спосіб 'скласти' рюкзак у плоский список щоб він поміщався в шафу (DataStore зберігає тільки рядки і числа, не таблиці напряму)."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Серіалізація таблиць",
          content: "DataStore може зберігати: числа, рядки, булеві, вкладені таблиці (Lua tables). Але НЕ може: Vector3, Color3, Instance. Тому інвентар {['sword'] = true, ['helmet'] = true} зберігається напряму як таблиця. Якщо інвентар складний — HttpService:JSONEncode() → рядок → зберегти. JSONDecode при завантаженні."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: інвентар зберігається",
          content: "1. Структура інвентарю: {skins = {'red', 'blue'}, items = {sword = true}}. 2. При купівлі скіну — додати до таблиці інвентарю в памʼяті. 3. При збереженні — включити inventory в загальний data. 4. При завантаженні — відновити інвентар і застосувати останній обраний скін. 5. GUI магазину: вже куплені скіни показувати як 'Обрати' замість 'Купити'. 6. Тест: купи скін, перезайди — скін застосований."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Де зберігати інвентар у памʼяті",
          content: "Запитай: де тримати інвентар поки гравець грає? Варіанти: таблиця на сервері {[player] = inventory}, або attributes на обʼєкті гравця. Покажи переваги серверної таблиці: безпечна, недоступна клієнту, легко читати з будь-якого скрипту."
        }
      ],
      luaScript: `-- Script у ServerScriptService: InventoryManager
local DataStoreService = game:GetService("DataStoreService")
local Players = game:GetService("Players")

local playerDB = DataStoreService:GetDataStore("PlayerData_v2")

-- Серверна пам'ять інвентарів (поки гравець онлайн)
local inventories = {}

local function getDefaultData()
  return {
    coins = 0,
    level = 1,
    inventory = {
      skins = {},      -- список куплених скінів: {"red", "blue"}
      activeSkin = "", -- поточний обраний скін
    }
  }
end

local function loadData(player)
  local key = "player_" .. player.UserId
  local success, data = pcall(function()
    return playerDB:GetAsync(key)
  end)

  if not success or not data then
    data = getDefaultData()
  end

  -- Заповнити відсутні поля
  data.inventory = data.inventory or getDefaultData().inventory
  data.inventory.skins = data.inventory.skins or {}

  -- Зберегти в серверній пам'яті
  inventories[player.UserId] = data.inventory

  -- Застосувати до leaderstats
  local stats = player:WaitForChild("leaderstats")
  if stats then
    if stats:FindFirstChild("Coins") then stats.Coins.Value = data.coins or 0 end
    if stats:FindFirstChild("Level") then stats.Level.Value = data.level or 1 end
  end

  print("[INV] Завантажено для " .. player.Name ..
    ", скінів: " .. #data.inventory.skins)
end

local function saveData(player)
  local key = "player_" .. player.UserId
  local stats = player:FindFirstChild("leaderstats")
  local inv = inventories[player.UserId] or getDefaultData().inventory

  local data = {
    coins = stats and stats:FindFirstChild("Coins") and stats.Coins.Value or 0,
    level = stats and stats:FindFirstChild("Level") and stats.Level.Value or 1,
    inventory = inv
  }

  local success, err = pcall(function()
    playerDB:SetAsync(key, data)
  end)

  inventories[player.UserId] = nil -- очистити пам'ять
  if not success then
    warn("[INV] Помилка збереження " .. player.Name .. ": " .. tostring(err))
  end
end

-- Додати скін до інвентарю (викликати з магазину)
local function giveItem(player, itemType, itemId)
  local inv = inventories[player.UserId]
  if not inv then return false end

  if itemType == "skin" then
    -- Перевірити чи вже є
    for _, id in ipairs(inv.skins) do
      if id == itemId then return false end -- вже куплено
    end
    table.insert(inv.skins, itemId)
    return true
  end
  return false
end

-- Перевірити чи є предмет (для GUI)
local function hasItem(player, itemType, itemId)
  local inv = inventories[player.UserId]
  if not inv then return false end
  if itemType == "skin" then
    for _, id in ipairs(inv.skins) do
      if id == itemId then return true end
    end
  end
  return false
end

Players.PlayerAdded:Connect(loadData)
Players.PlayerRemoving:Connect(saveData)`,
      teacherTips: [
        "Інвентар скидається — перевір що inventories[player.UserId] заповнюється в loadData і не nil при saveData.",
        "Таблиця skins порожня після завантаження — DataStore може зберігати порожні таблиці як nil. Завжди перевіряти: data.inventory.skins = data.inventory.skins or {}.",
        "Два скрипти намагаються змінити інвентар — використовувати тільки серверні функції giveItem/hasItem, не модифікувати inventories напряму.",
        "GUI показує 'Купити' після купівлі — GUI має запитувати сервер (RemoteFunction hasItem) або клієнт отримує копію інвентарю при завантаженні."
      ]
    }
  },
  {
    id: 58,
    stage: 4,
    title: "Game Passes: VIP та бонуси",
    subtitle: "Створюємо Game Pass у Dashboard, перевіряємо покупку в скрипті",
    tech: ["MarketplaceService", "UserOwnsGamePassAsync()", "GamePassPurchaseFinished"],
    difficulty: 4,
    detail: {
      goal: "Створити Game Pass у Roblox Dashboard і перевіряти його наявність у гравця — давати VIP-бонуси тим хто купив.",
      prevLesson: "Урок 57 — збереження інвентарю.",
      nextLesson: "Урок 59 — Developer Products для повторних покупок.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: квиток VIP на концерт",
          content: "На концерті є звичайні місця і VIP-зона з кращим виглядом і напоями. Game Pass — це VIP-квиток для гри. Купив один раз — отримав назавжди: більше монет, спеціальний скін, швидший персонаж. Roblox сам зберігає хто купив. Нам треба тільки перевірити."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "MarketplaceService",
          content: "MarketplaceService:UserOwnsGamePassAsync(userId, passId) — перевірити чи гравець має пас. Повертає true/false. PromptGamePassPurchase(player, passId) — відкрити вікно покупки. PromptGamePassPurchaseFinished — подія коли покупка завершена. passId — число, беремо з URL Game Pass у Creator Dashboard."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: VIP Game Pass",
          content: "1. Roblox Creator Dashboard → Create Game Pass → назва 'VIP', завантажити іконку, ціна. 2. Скопіювати Pass ID. 3. Server Script: при PlayerAdded перевіряти UserOwnsGamePassAsync → якщо true давати бонуси (2x монети, VIP скін, +50 стартових монет). 4. Кнопка у GUI 'Купити VIP' → PromptGamePassPurchase. 5. PromptGamePassPurchaseFinished → відразу застосувати бонуси. 6. Тест у Studio (у Studio покупка безкоштовна)."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Ідеї для VIP бонусів",
          content: "Разом з учнем придумати що дає VIP саме в його грі. Ідеї: прискорення x1.5, спеціальна аура (ParticleEmitter), особлива зброя, більше здоров'я, скіп реклами. Записати список — реалізувати найцікавіше."
        }
      ],
      luaScript: `-- Script у ServerScriptService: VIP Game Pass
local MarketplaceService = game:GetService("MarketplaceService")
local Players = game:GetService("Players")

-- ЗАМІНИТИ НА СВІЙ ID
local VIP_PASS_ID = 123456789

local function applyVIPBenefits(player)
  print("[VIP] Застосовую бонуси для " .. player.Name)

  -- Бонусні стартові монети
  local stats = player:FindFirstChild("leaderstats")
  if stats and stats:FindFirstChild("Coins") then
    stats.Coins.Value = stats.Coins.Value + 100
  end

  -- Позначка VIP (для UI та інших скриптів)
  local vipTag = Instance.new("BoolValue")
  vipTag.Name = "IsVIP"
  vipTag.Value = true
  vipTag.Parent = player

  -- Швидкість персонажа (якщо вже заспавнився)
  local character = player.Character
  if character then
    local humanoid = character:FindFirstChild("Humanoid")
    if humanoid then
      humanoid.WalkSpeed = 24 -- стандарт 16
    end
  end

  -- Застосувати при наступних респаунах
  player.CharacterAdded:Connect(function(char)
    local hum = char:WaitForChild("Humanoid")
    if hum then hum.WalkSpeed = 24 end
  end)
end

-- Перевірка при вході
local function checkVIP(player)
  local success, hasPass = pcall(function()
    return MarketplaceService:UserOwnsGamePassAsync(player.UserId, VIP_PASS_ID)
  end)

  if success and hasPass then
    applyVIPBenefits(player)
  end
end

-- Миттєве застосування після покупки (без перезаходу)
MarketplaceService.PromptGamePassPurchaseFinished:Connect(function(player, passId, purchased)
  if passId == VIP_PASS_ID and purchased then
    applyVIPBenefits(player)
  end
end)

Players.PlayerAdded:Connect(checkVIP)

-- LocalScript (кнопка купити VIP)
--[[
local MarketplaceService = game:GetService("MarketplaceService")
local Players = game:GetService("Players")
local VIP_PASS_ID = 123456789

local btn = script.Parent -- TextButton
btn.MouseButton1Click:Connect(function()
  MarketplaceService:PromptGamePassPurchase(Players.LocalPlayer, VIP_PASS_ID)
end)
--]]`,
      teacherTips: [
        "UserOwnsGamePassAsync кидає помилку — завжди огортати в pcall, бо сервіс може бути тимчасово недоступний.",
        "У Studio покупка завжди succeeds — це нормально для тестування. На живому сервері гравець платить Robux.",
        "Бонуси не застосовуються — перевір що VIP_PASS_ID відповідає реальному ID пасу з Dashboard.",
        "Персонаж не отримує швидкість — CharacterAdded може ще не спрацювати при PlayerAdded. Перевіряти player.Character і підключати CharacterAdded для майбутніх респаунів."
      ]
    }
  },
  {
    id: 59,
    stage: 4,
    title: "Developer Products: повторні покупки",
    subtitle: "Кнопка купити монети за Robux. ProcessReceipt та нарахування валюти",
    tech: ["Developer Product", "ProcessReceipt callback", "PurchaseGranted Enum"],
    difficulty: 4,
    detail: {
      goal: "Реалізувати покупку монет за Robux через Developer Product: гравець натискає кнопку, платить, отримує монети.",
      prevLesson: "Урок 58 — Game Pass та VIP.",
      nextLesson: "Урок 60 — VFX ефект Level Up та Finish.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: торговий автомат",
          content: "Торговий автомат: кидаєш монети → отримуєш чіпси. Можна купити ще раз і ще раз. Це Developer Product — на відміну від Game Pass, який купується один раз. Developer Product можна купувати необмежено: 100 монет за Robux, 500 монет за Robux, знову і знову."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "ProcessReceipt — критично важлива функція",
          content: "ProcessReceipt — особлива функція яку Roblox викликає після кожної покупки. Вона ОБОВЯЗКОВО має повернути Enum.ProductPurchaseDecision.PurchaseGranted щоб Roblox знав що ти видав товар. Якщо повернути NotProcessedYet — Roblox буде пробувати знову. Це захист від ситуації 'гравець заплатив але товар не отримав'."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: магазин монет",
          content: "1. Creator Dashboard → Developer Products → Create → назва '+100 монет', ціна 10 Robux, ID записати. 2. Таблиця продуктів: {[productId] = amount}. 3. ProcessReceipt: знайти гравця по receiptInfo.PlayerId, видати монети, повернути PurchaseGranted. 4. GUI: кнопки '100 монет - 10 Robux', '500 монет - 40 Robux'. 5. При кліку PromptProductPurchase. 6. Тест у Studio."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Безпека і надійність",
          content: "Запитай: що якщо гравець купив але розʼєднався до отримання? ProcessReceipt зберігається і буде викликаний при наступному вході. Що якщо сервер впав під час ProcessReceipt? Roblox повторить запит на іншому сервері. Тому ProcessReceipt має бути ідемпотентним (безпечним при повторному виклику)."
        }
      ],
      luaScript: `-- Script у ServerScriptService: Developer Products
local MarketplaceService = game:GetService("MarketplaceService")
local Players = game:GetService("Players")

-- Таблиця: Developer Product ID → кількість монет
-- ЗАМІНИТИ на свої реальні ID з Creator Dashboard
local COIN_PRODUCTS = {
  [111111111] = 100,   -- '+100 монет' за 10 Robux
  [222222222] = 500,   -- '+500 монет' за 40 Robux
  [333333333] = 1200,  -- '+1200 монет' за 80 Robux
}

-- ОБОВЯЗКОВА функція обробки покупок
MarketplaceService.ProcessReceipt = function(receiptInfo)
  local productId = receiptInfo.ProductId
  local playerId  = receiptInfo.PlayerId

  -- Знайти гравця
  local player = Players:GetPlayerByUserId(playerId)
  if not player then
    -- Гравець вийшов — повернути NotProcessedYet щоб спробувати пізніше
    return Enum.ProductPurchaseDecision.NotProcessedYet
  end

  -- Знайти кількість монет для цього продукту
  local coinsToGive = COIN_PRODUCTS[productId]
  if not coinsToGive then
    warn("[SHOP] Невідомий productId: " .. productId)
    return Enum.ProductPurchaseDecision.NotProcessedYet
  end

  -- Видати монети
  local stats = player:FindFirstChild("leaderstats")
  if stats and stats:FindFirstChild("Coins") then
    stats.Coins.Value = stats.Coins.Value + coinsToGive
    print("[SHOP] " .. player.Name .. " отримав " .. coinsToGive .. " монет")
  else
    -- leaderstats ще не готовий — затримка і повторна спроба
    return Enum.ProductPurchaseDecision.NotProcessedYet
  end

  -- Показати сповіщення гравцю
  local notifEvent = game.ReplicatedStorage:FindFirstChild("ShowNotif")
  if notifEvent then
    notifEvent:FireClient(player,
      "+" .. coinsToGive .. " монет! Дякуємо!",
      Color3.fromRGB(255, 215, 0)
    )
  end

  -- ОБОВЯЗКОВО повернути PurchaseGranted
  return Enum.ProductPurchaseDecision.PurchaseGranted
end

-- LocalScript: кнопки магазину
--[[
local MarketplaceService = game:GetService("MarketplaceService")
local Players = game:GetService("Players")

local PRODUCTS = {
  Btn100  = 111111111,
  Btn500  = 222222222,
  Btn1200 = 333333333,
}

local gui = Players.LocalPlayer.PlayerGui:WaitForChild("ShopGui")
for btnName, productId in pairs(PRODUCTS) do
  local btn = gui:FindFirstChild(btnName, true)
  if btn then
    btn.MouseButton1Click:Connect(function()
      MarketplaceService:PromptProductPurchase(Players.LocalPlayer, productId)
    end)
  end
end
--]]`,
      teacherTips: [
        "ProcessReceipt не викликається — це нормально в Studio без реальної покупки. Для тесту можна тимчасово виклик вручну.",
        "Повернення NotProcessedYet занадто часто — якщо leaderstats ще не готовий при ProcessReceipt, краще task.wait і повторна спроба всередині функції.",
        "Подвійне нарахування монет — ProcessReceipt може викликатись двічі якщо сервер впав. Захист: зберігати purchaseId у DataStore і перевіряти перед нарахуванням.",
        "ProcessReceipt може бути тільки одна — якщо два скрипти присвоюють MarketplaceService.ProcessReceipt, другий перезаписує перший. Всі продукти обробляти в одній функції."
      ]
    }
  },
  {
    id: 60,
    stage: 4,
    title: "VFX: ефект Level Up та Finish",
    subtitle: "Яскравий вибух частинок та спалах світла при досягненні нового рівня",
    tech: ["ParticleEmitter burst", "PointLight", "Tween brightness", "Sound fanfare"],
    difficulty: 3,
    detail: {
      goal: "Зробити видовищний VFX при Level Up: вибух кольорових частинок, спалах PointLight, звук фанфари і велике повідомлення на екрані.",
      prevLesson: "Урок 59 — Developer Products для покупок.",
      nextLesson: "Урок 61 — VFX зброї та пасток.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: феєрверк на день народження",
          content: "День народження без торта і феєрверку — нецікавий. Level Up без ефекту — теж. Ми хочемо щоб гравець відчув що відбулось щось важливе: побачив, почув, прочитав. Три канали сприйняття — три ефекти: частинки (очі), звук (вуха), текст (розум)."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "PointLight та Tween яскравості",
          content: "PointLight — джерело світла навколо BasePart. Brightness — яскравість. Range — радіус. Tween: різко збільшити Brightness до 10, потім плавно зменшити до 0 — ефект спалаху. Sound: SoundId з Roblox Audio Library (fanfare, achievement). Sound:Play() запускає звук. PlaybackSpeed змінює висоту тону."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: Level Up VFX",
          content: "1. LocalScript: функція playLevelUpVFX(). 2. ParticleEmitter на HumanoidRootPart: 50 різнокольорових частинок. 3. PointLight з Tween: Brightness 0 → 8 → 0 за 0.5 секунди. 4. Sound у LocalScript: fanfare звук. 5. GUI: великий текст 'LEVEL UP!' зʼявляється і зникає через Tween. 6. Підключити до події: коли Level у leaderstats змінюється — запустити VFX. 7. Тест."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Полірінг і варіації",
          content: "Дай учню 5 хвилин підібрати кольори і звук. Запитай: як зробити ефект Level 10 більш епічним ніж Level 2? (більше частинок, довший звук, триваліший спалах). Показати концепцію масштабування ефекту залежно від рівня."
        }
      ],
      luaScript: `-- LocalScript у StarterPlayerScripts: Level Up VFX
local Players = game:GetService("Players")
local TweenService = game:GetService("TweenService")

local player = Players.LocalPlayer
local gui = player.PlayerGui

-- Функція спалаху світла
local function lightFlash(part)
  local light = Instance.new("PointLight")
  light.Brightness = 0
  light.Range = 20
  light.Color = Color3.fromRGB(255, 220, 50)
  light.Parent = part

  local tweenIn = TweenService:Create(light,
    TweenInfo.new(0.15), {Brightness = 8})
  local tweenOut = TweenService:Create(light,
    TweenInfo.new(0.4), {Brightness = 0})

  tweenIn:Play()
  tweenIn.Completed:Connect(function()
    tweenOut:Play()
    tweenOut.Completed:Connect(function()
      light:Destroy()
    end)
  end)
end

-- Функція вибуху частинок
local function particleBurst(part, level)
  local emitter = Instance.new("ParticleEmitter")
  emitter.Color = ColorSequence.new({
    ColorSequenceKeypoint.new(0, Color3.fromRGB(255, 220, 0)),
    ColorSequenceKeypoint.new(0.5, Color3.fromRGB(0, 200, 255)),
    ColorSequenceKeypoint.new(1, Color3.fromRGB(200, 0, 255))
  })
  emitter.Size = NumberSequence.new({
    NumberSequenceKeypoint.new(0, 0.5),
    NumberSequenceKeypoint.new(1, 0)
  })
  emitter.Speed = NumberRange.new(10, 25)
  emitter.Lifetime = NumberRange.new(0.5, 1.2)
  emitter.Enabled = false
  emitter.Parent = part

  local count = math.min(20 + level * 5, 100) -- більше частинок для вищих рівнів
  emitter:Emit(count)
  task.delay(1.5, function() emitter:Destroy() end)
end

-- GUI повідомлення Level Up
local function showLevelUpText(level)
  local screenGui = Instance.new("ScreenGui")
  screenGui.ResetOnSpawn = false
  screenGui.ZIndexBehavior = Enum.ZIndexBehavior.Sibling

  local label = Instance.new("TextLabel")
  label.Size = UDim2.new(0.6, 0, 0.2, 0)
  label.Position = UDim2.new(0.2, 0, 0.35, 0)
  label.BackgroundTransparency = 1
  label.Text = "LEVEL " .. level .. "!"
  label.TextColor3 = Color3.fromRGB(255, 220, 0)
  label.TextScaled = true
  label.Font = Enum.Font.GothamBold
  label.TextStrokeTransparency = 0.3
  label.TextStrokeColor3 = Color3.fromRGB(100, 60, 0)
  label.TextTransparency = 1
  label.Parent = screenGui
  screenGui.Parent = gui

  local tweenIn = TweenService:Create(label,
    TweenInfo.new(0.3, Enum.EasingStyle.Back, Enum.EasingDirection.Out),
    {TextTransparency = 0})
  tweenIn:Play()
  task.delay(1.5, function()
    local tweenOut = TweenService:Create(label,
      TweenInfo.new(0.5), {TextTransparency = 1})
    tweenOut:Play()
    tweenOut.Completed:Connect(function() screenGui:Destroy() end)
  end)
end

-- Підключення до зміни Level
local function onLevelChanged(newLevel)
  local character = player.Character
  if not character then return end
  local root = character:FindFirstChild("HumanoidRootPart")
  if not root then return end

  particleBurst(root, newLevel)
  lightFlash(root)
  showLevelUpText(newLevel)

  -- Звук
  local sound = Instance.new("Sound")
  sound.SoundId = "rbxassetid://6518811702" -- fanfare (публічний звук)
  sound.Volume = 0.8
  sound.Parent = root
  sound:Play()
  game:GetService("Debris"):AddItem(sound, 5)
end

-- Відстежуємо зміну Level
local stats = player:WaitForChild("leaderstats")
local levelVal = stats:WaitForChild("Level")
local previousLevel = levelVal.Value

levelVal:GetPropertyChangedSignal("Value"):Connect(function()
  if levelVal.Value > previousLevel then
    onLevelChanged(levelVal.Value)
  end
  previousLevel = levelVal.Value
end)`,
      teacherTips: [
        "Частинки не зʼявляються — emitter.Enabled має бути false перед Emit(), а Parent встановлений до Emit.",
        "Звук не грає — перевір SoundId, він має бути у форматі rbxassetid://ЧИСЛО. Звуки в LocalScript граються тільки для цього гравця.",
        "Level Up спрацьовує при вході — previousLevel = levelVal.Value треба ставити ДО підключення :GetPropertyChangedSignal.",
        "PointLight залишається після ефекту — Destroy в Completed не спрацював. Додати task.delay(2, function() light:Destroy() end) як запасний варіант."
      ]
    }
  },
  {
    id: 61,
    stage: 4,
    title: "VFX: ефекти зброї та пасток",
    subtitle: "Слід від удару, іскри від пасток, слід руху — візуальний полірінг",
    tech: ["Trail object", "Attachment", "ParticleEmitter on activate", "Beam object"],
    difficulty: 4,
    detail: {
      goal: "Додати Trail ефект до руху гравця і іскри до пасток — щоб гра виглядала більш динамічно і полірована.",
      prevLesson: "Урок 60 — VFX Level Up та Finish.",
      nextLesson: "Урок 62 — пост-процесинг Bloom та Blur.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: лижний слід на снігу",
          content: "Коли лижник мчить по схилу — за ним залишається гарний слід у снігу. Trail в Roblox — те саме: обʼєкт залишає 'слід' у просторі де він тільки що був. Це робить рух швидким і динамічним. Іскри від пасток — це Particle Emitter що постійно горить як вогнище."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Trail та Attachment",
          content: "Trail потребує два Attachment (точки прикріплення). Roblox малює стрічку між ними. Розмістити Attachment0 і Attachment1 на частині тіла (наприклад HumanoidRootPart). Trail.Attachment0 і Trail.Attachment1 посилаються на них. Lifetime — скільки секунд видно слід. Width — ширина стрічки. Color — ColorSequence для градієнту."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: слід і іскри",
          content: "1. Trail на HumanoidRootPart через CharacterAdded: два Attachment + Trail між ними, синьо-білий колір, Lifetime 0.3. 2. Іскри на пастці: SparkEmitter або ParticleEmitter, Enabled = true, помаранчево-жовтий, Rate = 20. 3. Спалах при торканні пастки: emitter:Emit(30) + PointLight flash. 4. Опціонально: Beam між двома точками (лазерна пастка). 5. Тест: біжи через рівень з пастками."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Баланс між красою і продуктивністю",
          content: "Запитай: що станеться якщо Trail.Lifetime = 10 і 20 гравців? (дуже багато геометрії, гальмує). Правило великого пальця: Lifetime < 0.5 для руху, < 1 для зброї. Rate > 50 для ParticleEmitter — тільки для коротких ефектів (Emit), не постійно."
        }
      ],
      luaScript: `-- LocalScript у StarterCharacterScripts: Trail ефект
local player = game.Players.LocalPlayer
local character = script.Parent
local root = character:WaitForChild("HumanoidRootPart")

-- Створити два Attachment
local att0 = Instance.new("Attachment")
att0.Position = Vector3.new(0.5, 0, 0)  -- правий бік
att0.Parent = root

local att1 = Instance.new("Attachment")
att1.Position = Vector3.new(-0.5, 0, 0) -- лівий бік
att1.Parent = root

-- Створити Trail
local trail = Instance.new("Trail")
trail.Attachment0 = att0
trail.Attachment1 = att1
trail.Lifetime = 0.3
trail.MinLength = 0.05
trail.FaceCamera = true
trail.Color = ColorSequence.new({
  ColorSequenceKeypoint.new(0, Color3.fromRGB(100, 180, 255)),
  ColorSequenceKeypoint.new(1, Color3.fromRGB(255, 255, 255))
})
trail.Transparency = NumberSequence.new({
  NumberSequenceKeypoint.new(0, 0.2),
  NumberSequenceKeypoint.new(1, 1)
})
trail.Width0 = 0.4
trail.Width1 = 0.1
trail.Parent = root

-- Script у ServerScriptService: іскри на пастках
--[[
for _, trap in ipairs(workspace:GetDescendants()) do
  if trap.Name == "TrapPart" then
    -- Постійні іскри
    local sparks = Instance.new("ParticleEmitter")
    sparks.Color = ColorSequence.new({
      ColorSequenceKeypoint.new(0, Color3.fromRGB(255, 150, 0)),
      ColorSequenceKeypoint.new(1, Color3.fromRGB(255, 50, 0))
    })
    sparks.Rate = 15
    sparks.Lifetime = NumberRange.new(0.2, 0.5)
    sparks.Speed = NumberRange.new(2, 5)
    sparks.Size = NumberSequence.new(0.15)
    sparks.Enabled = true
    sparks.Parent = trap

    -- Вибух при торканні
    trap.Touched:Connect(function(hit)
      local char = hit.Parent
      if not game.Players:GetPlayerFromCharacter(char) then return end
      sparks:Emit(40)
    end)
  end
end
--]]`,
      teacherTips: [
        "Trail не видно — перевір що Attachment0 і Attachment1 різні (якщо однакові — стрічка нульової ширини).",
        "Trail зʼявляється тільки в одного гравця — LocalScript у StarterCharacterScripts виконується на клієнті, Trail видно тільки собі. Для всіх — Server Script.",
        "Іскри гальмують — зменшити Rate або Lifetime. Для пасток Rate 10-20 достатньо.",
        "Beam потребує двох Attachment у різних обʼєктах — якщо пастка лазерна, розмістити Attachment на двох Parts по краях лазера."
      ]
    }
  },
  {
    id: 62,
    stage: 4,
    title: "Пост-процесинг: Bloom та Blur",
    subtitle: "Налаштовуємо Bloom, ColorCorrection та SunRays для фінального вигляду",
    tech: ["BloomEffect", "ColorCorrectionEffect", "SunRaysEffect", "DepthOfFieldEffect"],
    difficulty: 3,
    detail: {
      goal: "Налаштувати пост-ефекти через Lighting: додати Bloom, ColorCorrection і Atmosphere щоб гра виглядала як AAA-проєкт а не тест-сцена.",
      prevLesson: "Урок 61 — VFX зброї та пасток.",
      nextLesson: "Урок 63 — головне меню гри.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: Instagram фільтри",
          content: "Ти робиш фото — виглядає нормально. Накладаєш фільтр Valencia — стає теплим і красивим. Пост-ефекти в Roblox — це фільтри для всієї гри. Bloom робить яскраві предмети 'світитися'. ColorCorrection змінює контраст і насиченість. Atmosphere додає туман і серпанок як у реальному повітрі."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Ефекти у Lighting",
          content: "Всі пост-ефекти додаються всередину обʼєкта Lighting в Explorer. BloomEffect: Intensity (сила), Size (розмір), Threshold (поріг яскравості). ColorCorrectionEffect: Brightness, Contrast, Saturation, TintColor. Atmosphere: Density (густота туману), Offset, Color, Decay, Glare, Haze. SunRaysEffect: Intensity, Spread."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: фінальний вигляд гри",
          content: "1. Відкрити Explorer → Lighting. 2. Вставити BloomEffect: Intensity 0.5, Size 24, Threshold 0.95. 3. ColorCorrectionEffect: Brightness 0, Contrast 0.1, Saturation 0.1. 4. Atmosphere: Density 0.3, Haze 0.5, Glare 0. 5. SunRays: Intensity 0.2, Spread 0.5. 6. Налаштувати Lighting.Ambient і Lighting.OutdoorAmbient під стиль гри. 7. Порівняти до/після."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Стиль і атмосфера",
          content: "Запитай: яку атмосферу хоче передати гра? Пригода у джунглях (теплі тони, туман), космос (темно, холодно, без атмосфери), зимовий ліс (синьо-білі тони, Haze 1)? Нехай учень сам налаштує під свій концепт. Зберегти скріншот до/після."
        }
      ],
      luaScript: `-- Script або просто налаштування через Explorer → Lighting
-- Цей скрипт встановлює пост-ефекти програмно (опціонально)

local Lighting = game:GetService("Lighting")

-- Очистити старі ефекти
for _, effect in ipairs(Lighting:GetChildren()) do
  if effect:IsA("PostEffect") or effect:IsA("Atmosphere") then
    effect:Destroy()
  end
end

-- Bloom: яскраві предмети світяться
local bloom = Instance.new("BloomEffect")
bloom.Intensity = 0.5
bloom.Size = 24
bloom.Threshold = 0.95
bloom.Parent = Lighting

-- ColorCorrection: контраст і насиченість
local cc = Instance.new("ColorCorrectionEffect")
cc.Brightness = 0
cc.Contrast = 0.1
cc.Saturation = 0.15
cc.TintColor = Color3.fromRGB(255, 252, 245) -- легкий теплий відтінок
cc.Parent = Lighting

-- SunRays: промені сонця
local sunRays = Instance.new("SunRaysEffect")
sunRays.Intensity = 0.2
sunRays.Spread = 0.5
sunRays.Parent = Lighting

-- Atmosphere: серпанок і туман
local atmo = Instance.new("Atmosphere")
atmo.Density = 0.3
atmo.Offset = 0.25
atmo.Color = Color3.fromRGB(199, 170, 140)
atmo.Decay = Color3.fromRGB(100, 80, 60)
atmo.Glare = 0.1
atmo.Haze = 1.5
atmo.Parent = Lighting

-- Налаштування самого Lighting
Lighting.Ambient = Color3.fromRGB(80, 80, 100)
Lighting.OutdoorAmbient = Color3.fromRGB(120, 120, 140)
Lighting.Brightness = 2.5
Lighting.ClockTime = 14 -- 14:00 — денне освітлення
Lighting.GeographicLatitude = 48 -- широта (впливає на кут сонця)

-- Пресет для нічної сцени (розкоментувати якщо потрібна ніч)
--[[
Lighting.ClockTime = 22
Lighting.Ambient = Color3.fromRGB(20, 20, 40)
bloom.Intensity = 1.5  -- яскравіший bloom вночі
bloom.Threshold = 0.6
cc.Brightness = -0.1
cc.TintColor = Color3.fromRGB(200, 210, 255) -- синюватий нічний відтінок
--]]`,
      teacherTips: [
        "Bloom занадто сильний — зменшити Intensity до 0.2-0.3 або збільшити Threshold до 0.98 (тільки найяскравіші світяться).",
        "Туман закриває весь рівень — Density > 0.6 робить все непроглядним. Починати з 0.2-0.3.",
        "Гра виглядає розмитою — DepthOfFieldEffect з невеликим FarIntensity. Для платформера краще без нього.",
        "Різний вигляд на різних ПК — якість ефектів залежить від графічних налаштувань гравця. Тестувати на Quality Level 5 (середній)."
      ]
    }
  },
  {
    id: 63,
    stage: 4,
    title: "Головне меню гри",
    subtitle: "Лобі з кнопкою Play, таблицею рекордів та вибором персонажа",
    tech: ["Lobby place", "TeleportService", "ScreenGui main menu", "Leaderboard GUI"],
    difficulty: 4,
    detail: {
      goal: "Зробити красиве головне меню: екран завантаження, кнопка Play, відображення імені та монет гравця.",
      prevLesson: "Урок 62 — пост-процесинг Bloom та Blur.",
      nextLesson: "Урок 64 — глобальна таблиця рекордів.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: обкладинка книги",
          content: "Книгу зустрічають по обкладинці. Якщо обкладинка нудна і сіра — ніхто не відкриє. Головне меню — обкладинка гри. Перше що бачить гравець. Воно має показати: що за гра, чи цікаво грати, як почати. Добре меню = більше гравців залишаться."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Структура головного меню",
          content: "ScreenGui з ResetOnSpawn = false. Фоновий Frame або ImageLabel з красивим зображенням. Поверх: назва гри (великий TextLabel), кнопка Play (TextButton), ім'я гравця, кількість монет. Анімація при відкритті: елементи влітають по черзі через Tween. При натисканні Play: приховати меню і запустити гру (або Teleport у ігровий place)."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: будуємо меню",
          content: "1. ScreenGui MainMenu у StarterGui. 2. Frame повна ширина — фон (темний градієнт або зображення). 3. Назва гри зверху: великий шрифт, золотий колір. 4. Кнопка Play: зелена, велика, по центру. UICorner для закруглення. 5. Внизу: ім'я гравця і кількість монет. 6. Анімація: при старті елементи прилітають знизу/зверху. 7. Play ховає меню і відображає HUD. 8. Тест."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Полірінг меню",
          content: "Ефект ховер на кнопці Play (MouseEnter/MouseLeave — змінювати розмір або колір). Фонова музика починається з меню. Тест: чи відчувається меню як у справжній грі? Покажи приклади меню в Adopt Me або Tower of Hell для порівняння."
        }
      ],
      luaScript: `-- LocalScript у StarterGui: головне меню
local Players = game:GetService("Players")
local TweenService = game:GetService("TweenService")

local player = Players.LocalPlayer
local gui = player.PlayerGui:WaitForChild("MainMenu")

local bg = gui:WaitForChild("Background")
local titleLabel = bg:WaitForChild("TitleLabel")
local playBtn = bg:WaitForChild("PlayButton")
local playerNameLabel = bg:WaitForChild("PlayerNameLabel")
local coinsLabel = bg:WaitForChild("CoinsLabel")

-- Встановити дані гравця
playerNameLabel.Text = "Гравець: " .. player.DisplayName
local stats = player:WaitForChild("leaderstats")
local coins = stats:WaitForChild("Coins")
coinsLabel.Text = "Монети: " .. coins.Value
coins.Changed:Connect(function(val)
  coinsLabel.Text = "Монети: " .. val
end)

-- Анімація появи
local function animateIn()
  titleLabel.Position = UDim2.new(0.1, 0, -0.2, 0)
  playBtn.Position   = UDim2.new(0.35, 0, 1.1, 0)

  local t1 = TweenService:Create(titleLabel,
    TweenInfo.new(0.6, Enum.EasingStyle.Back, Enum.EasingDirection.Out),
    {Position = UDim2.new(0.1, 0, 0.15, 0)})
  local t2 = TweenService:Create(playBtn,
    TweenInfo.new(0.5, Enum.EasingStyle.Back, Enum.EasingDirection.Out),
    {Position = UDim2.new(0.35, 0, 0.5, 0)})

  t1:Play()
  task.wait(0.15)
  t2:Play()
end

-- Ховер ефект на Play
playBtn.MouseEnter:Connect(function()
  TweenService:Create(playBtn,
    TweenInfo.new(0.15),
    {Size = UDim2.new(0.32, 0, 0.1, 0)}):Play()
end)
playBtn.MouseLeave:Connect(function()
  TweenService:Create(playBtn,
    TweenInfo.new(0.15),
    {Size = UDim2.new(0.3, 0, 0.09, 0)}):Play()
end)

-- Кнопка Play: ховаємо меню
playBtn.MouseButton1Click:Connect(function()
  local tweenOut = TweenService:Create(bg,
    TweenInfo.new(0.4, Enum.EasingStyle.Quad, Enum.EasingDirection.In),
    {BackgroundTransparency = 1})
  -- Ховаємо дочірні елементи
  for _, child in ipairs(bg:GetDescendants()) do
    if child:IsA("GuiObject") then
      TweenService:Create(child,
        TweenInfo.new(0.3),
        {BackgroundTransparency = 1, TextTransparency = 1}):Play()
    end
  end
  tweenOut.Completed:Connect(function()
    gui.Enabled = false
    -- Показати HUD гравця
    local hud = player.PlayerGui:FindFirstChild("HudGui")
    if hud then hud.Enabled = true end
  end)
  tweenOut:Play()
end)

-- Старт анімації
task.wait(0.5) -- дати час завантажитись
animateIn()`,
      teacherTips: [
        "Меню не зʼявляється при старті — перевір що HudGui.Enabled = false на початку і MainMenu.Enabled = true.",
        "Ім'я гравця порожнє — player.DisplayName доступне одразу, але leaderstats потребує WaitForChild.",
        "Анімація виглядає смикано — TweenInfo.new(0.6, EasingStyle.Back) з великим OvershootOrAmplitude може виглядати надмірно. Зменшити до 0.3 або змінити стиль на Quad.",
        "Play кнопка не ховає меню — перевір що tweenOut.Completed спрацьовує. Альтернатива: task.delay(0.4, function() gui.Enabled = false end)."
      ]
    }
  },
  {
    id: 64,
    stage: 4,
    title: "Таблиця рекордів (Global Leaderboard)",
    subtitle: "OrderedDataStore для зберігання та показу топ-10 гравців глобально",
    tech: ["OrderedDataStore", "GetSortedAsync()", "Pages object", "leaderboard GUI"],
    difficulty: 5,
    detail: {
      goal: "Зробити глобальну таблицю топ-10 гравців за монетами — зберігається між сесіями і оновлюється раз на хвилину.",
      prevLesson: "Урок 63 — головне меню гри.",
      nextLesson: "Урок 65 — оптимізація LOD та StreamingEnabled.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: шкільна дошка пошани",
          content: "У школі є дошка де вивішують найкращих учнів: перший, другий, третій... Вони змінюються кожну чверть. Наша таблиця рекордів — те саме, тільки автоматична. Gравці змагаються хто набере більше монет. Топ-10 видно всім. Це сильний мотиватор продовжувати грати."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "OrderedDataStore",
          content: "Звичайний DataStore зберігає будь-що. OrderedDataStore зберігає числа і може їх сортувати. GetSortedAsync(ascending, pageSize) — отримати відсортований список. Повертає Pages обʼєкт. pages:GetCurrentPage() — масив {key, value} пар. pages:AdvanceToNextPageAsync() — наступна сторінка. Для топ-10 за монетами: GetSortedAsync(false, 10) — спадний порядок, 10 записів."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: глобальний leaderboard",
          content: "1. OrderedDataStore LeaderboardCoins. 2. При зміні Coins у гравця — SetAsync(userId, coinsValue). 3. Функція updateLeaderboard(): GetSortedAsync → отримати топ-10 → заповнити GUI рядками. 4. GUI: 10 рядків з місцем, іменем, монетами. 5. Оновлювати кожні 60 секунд через task.spawn + while loop. 6. Тест: кілька гравців набирають монети, перевірити сортування."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Обмеження і хаки",
          content: "Запитай: як хтось може обманути таблицю? (дати собі мільярд монет через exploit). Захист: server-side validation — монети можуть змінюватись тільки через CoinManager на сервері, клієнт не може напряму записувати в DataStore."
        }
      ],
      luaScript: `-- Script у ServerScriptService: Global Leaderboard
local DataStoreService = game:GetService("DataStoreService")
local Players = game:GetService("Players")

local leaderboardStore = DataStoreService:GetOrderedDataStore("LeaderboardCoins")

-- Зберегти результат гравця
local function saveScore(player)
  local stats = player:FindFirstChild("leaderstats")
  if not stats then return end
  local coins = stats:FindFirstChild("Coins")
  if not coins then return end

  pcall(function()
    leaderboardStore:SetAsync(tostring(player.UserId), coins.Value)
  end)
end

-- Отримати топ-10
local function getTopPlayers(count)
  local success, pages = pcall(function()
    return leaderboardStore:GetSortedAsync(false, count or 10)
  end)
  if not success then return {} end

  local results = {}
  local page = pages:GetCurrentPage()
  for rank, entry in ipairs(page) do
    -- entry.key = userId (рядок), entry.value = монети
    local userId = tonumber(entry.key)
    local displayName = "[" .. entry.key .. "]"
    pcall(function()
      displayName = Players:GetNameFromUserIdAsync(userId)
    end)
    table.insert(results, {
      rank = rank,
      name = displayName,
      coins = entry.value
    })
  end
  return results
end

-- Оновлення GUI leaderboard (через RemoteEvent на всіх клієнтів)
local updateEvent = Instance.new("RemoteEvent")
updateEvent.Name = "UpdateLeaderboard"
updateEvent.Parent = game.ReplicatedStorage

local function refreshLeaderboard()
  local top = getTopPlayers(10)
  updateEvent:FireAllClients(top)
end

-- Автооновлення кожні 60 секунд
task.spawn(function()
  while true do
    refreshLeaderboard()
    task.wait(60)
  end
end)

-- Зберігати результат при зміні монет
Players.PlayerAdded:Connect(function(player)
  local stats = player:WaitForChild("leaderstats")
  local coins = stats:WaitForChild("Coins")
  coins:GetPropertyChangedSignal("Value"):Connect(function()
    saveScore(player)
  end)
end)

-- LocalScript: відображення лідерборду
--[[
local event = game.ReplicatedStorage:WaitForChild("UpdateLeaderboard")
local frame = -- твій Frame з рядками

event.OnClientEvent:Connect(function(topList)
  for i, row in ipairs(topList) do
    local rowFrame = frame:FindFirstChild("Row" .. i)
    if rowFrame then
      rowFrame.RankLabel.Text  = "#" .. row.rank
      rowFrame.NameLabel.Text  = row.name
      rowFrame.CoinsLabel.Text = row.coins .. " монет"
    end
  end
end)
--]]`,
      teacherTips: [
        "GetSortedAsync повертає Pages, а не таблицю — треба GetCurrentPage() щоб отримати масив.",
        "GetNameFromUserIdAsync може падати — завжди в pcall, і мати fallback '[userId]' якщо не вдалося.",
        "Лідерборд не оновлюється в реальному часі — це нормально. Раз на хвилину або при вході гравця — достатньо.",
        "Один гравець на першому місці з мільярдом — перевір server-side validation у CoinManager. Максимальне значення монет обмежити розумним числом."
      ]
    }
  },
  {
    id: 65,
    stage: 4,
    title: "Оптимізація: LOD та StreamingEnabled",
    subtitle: "Вмикаємо Streaming та прибираємо зайві деталі для плавної роботи на слабких ПК",
    tech: ["StreamingEnabled", "LOD", "UnionOperation", "Mesh optimize"],
    difficulty: 4,
    detail: {
      goal: "Зробити гру плавною на слабких пристроях: StreamingEnabled, Destroy непотрібних частин, оптимізація скриптів.",
      prevLesson: "Урок 64 — глобальна таблиця рекордів.",
      nextLesson: "Урок 66 — оптимізація скриптів.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: книжкова полиця",
          content: "Уяви що вся твоя кімната завалена книгами — і ті що читаєш зараз, і ті що лежать в ящику. Важко ходити. Оптимізація — це прибрати зайві книги з підлоги: ті що далеко поклади в шафу (streaming), ті що непотрібні — викинь (Destroy). Гра стає 'просторішою' і швидшою."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "StreamingEnabled і Part Count",
          content: "StreamingEnabled: Roblox автоматично не завантажує на клієнт далекі обʼєкти. Вмикається у Game Settings → Workspace. Зменшує RAM і GPU навантаження. Part Count: кожна Part додає навантаження. Деталізовані моделі з 1000 частин гальмують. Рішення: Union (зʼєднати деталі в одну), видалити невидимі частини, використовувати MeshPart замість Part."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: оптимізація рівня",
          content: "1. Workspace → StreamingEnabled = true. 2. Відкрити Model Stats (plugin або F9) — подивитись Part Count. 3. Знайти моделі з > 50 частин — спростити або Union. 4. Script: Destroy підібрані монети і зброю що більше не потрібні. 5. Перевірити чи немає скриптів що постійно виконуються у Heartbeat без причини. 6. Тест: Performance Stats (Shift+F5) — FPS до і після."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Цільові показники",
          content: "Хороші показники для шкільного проєкту: FPS > 30 на слабкому ПК, Part Count < 5000, Server Script Activity < 5%. Запитай: на якому пристрої грає більшість гравців? (телефон, слабкий ноутбук → більш агресивна оптимізація)"
        }
      ],
      luaScript: `-- Script у ServerScriptService: утиліти оптимізації

-- 1. Автоматичний Destroy відпрацьованих ефектів
-- (Вже використовуємо Debris в уроці 60, повторимо)
local Debris = game:GetService("Debris")

-- Замість task.delay + Destroy:
-- Debris:AddItem(object, lifetimeSeconds)
-- Приклад: Debris:AddItem(emitter, 2)

-- 2. Підрахунок Part Count
local function countParts(parent)
  local count = 0
  for _, obj in ipairs(parent:GetDescendants()) do
    if obj:IsA("BasePart") then
      count = count + 1
    end
  end
  return count
end

print("[OPT] Part Count у Workspace: " .. countParts(workspace))

-- 3. Знайти обʼєкти з найбільшою кількістю частин
local function findHeavyModels(threshold)
  threshold = threshold or 30
  for _, model in ipairs(workspace:GetDescendants()) do
    if model:IsA("Model") then
      local c = countParts(model)
      if c > threshold then
        warn("[OPT] Важка модель: " .. model:GetFullName() .. " (" .. c .. " частин)")
      end
    end
  end
end

findHeavyModels(30)

-- 4. Вимкнути тіні для дрібних деталей (зменшує GPU навантаження)
local function disableShadowsOnSmall(parent, threshold)
  threshold = threshold or 2
  for _, part in ipairs(parent:GetDescendants()) do
    if part:IsA("BasePart") then
      local size = part.Size
      if size.X < threshold and size.Y < threshold and size.Z < threshold then
        part.CastShadow = false
      end
    end
  end
end

-- Виклик: disableShadowsOnSmall(workspace.Decorations)

-- 5. Замінити Heartbeat на подієве оновлення де можливо
-- ПОГАНО:
--[[
game:GetService("RunService").Heartbeat:Connect(function()
  if condition then doSomething() end  -- виконується 60 разів/сек навіть якщо не треба
end)
--]]

-- ДОБРЕ: використовувати Changed або .Touched або task.wait у циклі з паузою
--[[
value.Changed:Connect(function(newVal)
  doSomething(newVal)  -- тільки коли значення змінилось
end)
--]]

print("[OPT] Аналіз завершено. Перевір Output для важких моделей.")`,
      teacherTips: [
        "StreamingEnabled ламає WaitForChild — деякі обʼєкти можуть ще не завантажитись на клієнті. Додати таймаут: WaitForChild('Name', 10).",
        "Union ламає скрипти — якщо скрипт шукає дочірні частини по імені, після Union вони зникнуть. Перевір всі FindFirstChild після Union.",
        "FPS не покращився після оптимізації — проблема може бути у скриптах, не у Part Count. Перевірити через F9 → Scripts.",
        "Debris не Destroys негайно — він знищує через вказаний час. Для негайного видалення: object:Destroy() напряму."
      ]
    }
  },
  {
    id: 66,
    stage: 4,
    title: "Оптимізація скриптів",
    subtitle: "Прибираємо зайві цикли, замінюємо Heartbeat на Events, де можливо",
    tech: ["RunService.Heartbeat vs Events", "disconnect()", "weak references", "profiler"],
    difficulty: 5,
    detail: {
      goal: "Знайти і виправити типові проблеми продуктивності скриптів: зайві цикли, незакриті підключення, memory leaks.",
      prevLesson: "Урок 65 — оптимізація рівня та StreamingEnabled.",
      nextLesson: "Урок 67 — Bug Hunt тестування.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: кран що капає",
          content: "Невеликий кран що капає — здається дрібниця. Але за день набігає відро, за тиждень — ванна. Memory leak у скриптах — те саме: маленька витік памʼяті непомітна одразу, але через годину гри сервер починає гальмувати. Ми навчимось знаходити і заткнути ці 'крани'."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "disconnect() і memory leaks",
          content: "Кожен :Connect() повертає RBXScriptConnection. Якщо не зберегти і не виклика disconnect() — підключення 'висить' вічно. Якщо скрипт підключає подію в циклі (наприклад кожного разу при CharacterAdded) — кількість підключень росте. Рішення: зберігати connection, викликати :Disconnect() при очищенні. Або одноразово підключати поза циклом."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: профайлінг і виправлення",
          content: "1. F9 в Studio → Performance → Server Scripts — знайти скрипти з великим Activity%. 2. Перевірити чи немає while true do без task.wait (нескінченний цикл без паузи = 100% CPU). 3. Знайти всі :Connect() що не зберігаються у змінну — оцінити чи вони справді потрібні вічно. 4. CharacterAdded + Touched підключення: переконатись що вони Disconnect при смерті/виході. 5. Замінити while true для перевірки умови на .Changed подію."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Правило мінімальних прав",
          content: "Запитай: чи потрібно перевіряти позицію гравця 60 разів на секунду якщо нам треба знати тільки коли він увійшов у зону? (ні — TouchedEvent краще). Принцип: подія краще циклу. Цикл з task.wait(1) краще ніж Heartbeat. Heartbeat тільки для анімацій і фізики."
        }
      ],
      luaScript: `-- Приклади оптимізації скриптів

-- ПРОБЛЕМА 1: нескінченний цикл без паузи (100% CPU)
-- ПОГАНО:
--[[
while true do
  if workspace.Part.Position.Y > 10 then
    print("Вище 10!")
  end
end
--]]
-- ДОБРЕ: пауза або подія
--[[
while true do
  task.wait(0.5) -- перевіряємо двічі на секунду, не 60 разів
  if workspace.Part.Position.Y > 10 then
    print("Вище 10!")
  end
end
--]]

-- ПРОБЛЕМА 2: підключення в циклі (memory leak)
-- ПОГАНО:
--[[
game.Players.PlayerAdded:Connect(function(player)
  player.CharacterAdded:Connect(function(character)
    -- КОЖЕН РАЗ додається нове підключення, старе не видаляється
    character.Humanoid.Died:Connect(function()
      print("Помер")
    end)
  end)
end)
--]]
-- ДОБРЕ: зберегти і відключити
local connections = {}

game.Players.PlayerAdded:Connect(function(player)
  player.CharacterAdded:Connect(function(character)
    local humanoid = character:WaitForChild("Humanoid")

    -- Зберегти підключення
    local conn = humanoid.Died:Connect(function()
      print(player.Name .. " помер")
    end)

    -- Відключити при видаленні персонажа
    character.AncestryChanged:Connect(function(_, parent)
      if not parent then
        conn:Disconnect()
        conn = nil
      end
    end)
  end)
end)

-- ПРОБЛЕМА 3: GetChildren у Heartbeat
-- ПОГАНО:
--[[
game:GetService("RunService").Heartbeat:Connect(function()
  local coins = workspace:GetChildren() -- повільно! сканує весь workspace щокадру
  for _, c in ipairs(coins) do
    if c.Name == "Coin" then -- ...
    end
  end
end)
--]]
-- ДОБРЕ: кешувати список і оновлювати при змінах
local coinsFolder = workspace:WaitForChild("Coins")
local coinsList = coinsFolder:GetChildren() -- один раз

coinsFolder.ChildAdded:Connect(function(child)
  table.insert(coinsList, child)
end)
coinsFolder.ChildRemoved:Connect(function(child)
  local idx = table.find(coinsList, child)
  if idx then table.remove(coinsList, idx) end
end)

print("[OPT] Скрипти оптимізовано. Перевір F9 → Performance.")`,
      teacherTips: [
        "100% Script Activity у профайлері — знайди while true без task.wait або Heartbeat без умови виходу.",
        "Memory росте з часом — шукай :Connect() всередині циклів або PlayerAdded без очищення при виході гравця.",
        "task.wait(0) vs RunService.Heartbeat — task.wait(0) чекає один кадр. Для більшості завдань достатньо task.wait(0.1) або більше.",
        "Складно знайти витік — додати print([кількість зʼєднань]) і слідкувати чи росте число з часом."
      ]
    }
  },
  {
    id: 67,
    stage: 4,
    title: "Тестування: Bug Hunt #1",
    subtitle: "Організований пошук багів: чекліст, журнал помилок, пріоритизація",
    tech: ["Bug checklist", "Output errors", "pcall review", "edge case testing"],
    difficulty: 3,
    detail: {
      goal: "Провести організований Bug Hunt: систематично пройтися по грі з чеклістом і задокументувати всі знайдені баги.",
      prevLesson: "Урок 66 — оптимізація скриптів.",
      nextLesson: "Урок 68 — Bug Hunt #2 мультиплеєр.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: технічний огляд авто",
          content: "Перед тим як продати авто — механік проводить технічний огляд по чеклісту: гальма, фари, двигун, колеса. Не просто їздить і дивиться. Ми зробимо те саме: пройдемося по кожній системі гри методично, а не навмання. Баги що знайдено і записано — можна виправити. Незнайдені баги знайдуть гравці у найгірший момент."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Класифікація багів",
          content: "Critical — гра падає або зависає (виправити негайно). Major — важлива функція не працює, наприклад монети не рахуються (виправити до публікації). Minor — косметичний або рідкісний баг (виправити якщо є час). Enhancement — не баг, але покращення. Записувати: опис, кроки відтворення, очікувана/реальна поведінка, пріоритет."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: Bug Hunt з чеклістом",
          content: "Системний огляд: 1. Spawn: гравець спаунується коректно? GUI зʼявляється? 2. Монети: підбирання, рахунок, звук, частинки. 3. Пастки: наносять урон? Ефект? Смерть і респаун. 4. Чекпоінти: зберігаються? Після смерті — правильний спаун? 5. GUI: HUD оновлюється? Меню паузи? Сповіщення? 6. Фініш: ефект? Перехід? Рахунок фіксується? 7. Записувати всі баги у таблицю."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Пріоритизація і план",
          content: "Переглянути список знайдених багів. Відсортувати: Critical і Major — виправити до кінця наступного уроку. Разом з учнем розібрати 2-3 найскладніших бага і намітити план виправлення."
        }
      ],
      luaScript: `-- Шаблон Bug Hunt чеклісту (запустити у Output як коментар-структура)
--[[
=== BUG HUNT ЧЕКЛІСТ ===

[ ] SPAWN
  [ ] Гравець спаунується у правильному місці
  [ ] leaderstats зʼявляються у списку гравців
  [ ] HUD відображається правильно
  [ ] Головне меню відкривається

[ ] МОНЕТИ
  [ ] Монета підбирається при торканні
  [ ] Рахунок збільшується на правильну суму
  [ ] Звук підбирання грає
  [ ] Частинки зʼявляються
  [ ] Монета видаляється
  [ ] Два гравці не можуть підібрати одну монету
  [ ] Сповіщення "+X монет" зʼявляється

[ ] ПАСТКИ
  [ ] Пастка наносить урон
  [ ] Гравець гине при 0 HP
  [ ] Ефект смерті (частинки/звук)
  [ ] Респаун на правильному чекпоінті

[ ] ЧЕКПОІНТИ
  [ ] Чекпоінт зберігається при торканні
  [ ] Після смерті гравець появляється на чекпоінті
  [ ] Сповіщення "Checkpoint!" зʼявляється

[ ] GUI
  [ ] Меню паузи (Escape): відкривається/закривається
  [ ] Кнопка Resume закриває меню
  [ ] Сповіщення зʼявляються і зникають
  [ ] Level Up ефект спрацьовує
  [ ] Мінімапа відображається і оновлюється

[ ] МАГАЗИН
  [ ] Купівля скіну списує монети
  [ ] Скін застосовується одразу
  [ ] Вже куплені скіни показують "Обрати"

[ ] ФІНІШ
  [ ] Досягнення фінішу фіксується
  [ ] VFX і звук грають
  [ ] Рахунок записується у DataStore

=== ЗНАЙДЕНІ БАГИ ===
# | Пріоритет | Опис | Кроки | Статус
1 | Critical  | ...  | ...   | OPEN
2 | Major     | ...  | ...   | OPEN
--]]

print("Bug Hunt чекліст завантажено. Починай тестування!")`,
      teacherTips: [
        "Учень каже 'все працює' — попроси відтворити кожен пункт чеклісту покроково, не просто 'я знаю що працює'.",
        "Складно відтворити баг — попроси описати точні кроки: що натиснув, де стояв, що сталося. Без точних кроків баг неможливо виправити.",
        "Output показує помилки — кожна червона помилка має бути проінвестигована, навіть якщо 'гра здається нормальною'.",
        "Учень хоче виправляти замість тестувати — спочатку ЗНАЙТИ всі баги, потім виправляти. Інакше при виправленні одного можна зламати інше."
      ]
    }
  },
  {
    id: 68,
    stage: 4,
    title: "Тестування: Bug Hunt #2 (multiplayer)",
    subtitle: "Специфічні мультиплеєр-баги: десинхронізація, дублювання предметів, гонки даних",
    tech: ["Race condition", "RemoteEvent order", "server authority check"],
    difficulty: 5,
    detail: {
      goal: "Знайти і виправити мультиплеєрні баги: підняти Local Server з 4 клієнтами і перевірити всі race condition і sync проблеми.",
      prevLesson: "Урок 67 — Bug Hunt #1 одиночний.",
      nextLesson: "Урок 69 — іконка та опис гри.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: командний спорт",
          content: "В одиночній грі баги прості: зробив — побачив. У мультиплеєрі — як у футболі: щось ламається коли всі 11 гравців одночасно намагаються штовхнути м'яч. Race condition — це коли два гравці одночасно 'тягнуться' за одним предметом. Виграє хтось один, але код не знає хто — і дає обом."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Типові мультиплеєрні баги",
          content: "1. Race condition на монетах — два Touched спрацьовують одночасно. Захист: таблиця підібраних + перевірка перед нарахуванням. 2. Сповіщення для всіх — FireAllClients замість FireClient. 3. Скін одного гравця видно неправильно іншому — Server vs Client стан розійшовся. 4. DataStore перезаписує дані іншого гравця — ключ не унікальний."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: мультиплеєр-тест",
          content: "Test → Local Server → 4 players. Чекліст: 1. Два гравці одночасно підходять до монети — хто отримує? 2. Один гравець вмирає — чи змінюється щось у іншого? 3. VIP гравець — чи видно його скін іншим? 4. Сповіщення — чи бачить тільки правильний гравець? 5. Лідерборд — чи оновлюється для всіх? 6. DataStore — після виходу 1 гравця і повернення — дані коректні?"
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Виправлення критичних багів",
          content: "Разом виправити найважливіші знайдені баги. Тест-цикл: виправив → запустив → переконався що не зламав інше. Після виправлення зробити повторний quick-тест усього чеклісту з уроку 67."
        }
      ],
      luaScript: `-- Script: захист від типових мультиплеєрних багів

-- 1. ЗАХИСТ від race condition на монетах
local pickedCoins = {} -- {[coin] = true}
local coinsLock = {} -- mutex per coin

local function tryPickupCoin(coin, player)
  -- Якщо вже підбирається або підібрана
  if pickedCoins[coin] or coinsLock[coin] then
    return false
  end
  coinsLock[coin] = true -- заблокувати

  -- Мінімальна затримка щоб другий Touched не встиг пройти
  task.defer(function()
    coinsLock[coin] = nil
  end)

  pickedCoins[coin] = true
  return true
end

-- Використання:
--[[
coin.Touched:Connect(function(hit)
  local char = hit.Parent
  local player = game.Players:GetPlayerFromCharacter(char)
  if not player then return end

  if not tryPickupCoin(coin, player) then
    return -- інший гравець вже підбирає
  end

  CoinManager.addCoins(player, 10)
  coin:Destroy()
  pickedCoins[coin] = nil
end)
--]]

-- 2. ПЕРЕВІРКА: FireClient vs FireAllClients
-- Швидкий аудит усіх RemoteEvent у грі
local ReplicatedStorage = game:GetService("ReplicatedStorage")

for _, obj in ipairs(ReplicatedStorage:GetDescendants()) do
  if obj:IsA("RemoteEvent") then
    print("[AUDIT] RemoteEvent: " .. obj:GetFullName())
    -- Ручно перевір у коді: всі :FireClient() мають конкретного player
    -- Підозрілі: :FireAllClients() без вагомої причини
  end
end

-- 3. ПЕРЕВІРКА унікальності ключів DataStore
-- Правильно: "player_" .. player.UserId  (число, унікальне)
-- Неправильно: player.Name (може змінитись або бути однаковим)
local function getDataKey(player)
  return "player_" .. player.UserId
end

-- 4. Server authority check: гравець не може сам собі дати монети
local function validateCoinRequest(player, amount)
  -- Максимум за одну дію — не більше ніж може дати гра
  local MAX_COINS_PER_ACTION = 1000
  if amount <= 0 or amount > MAX_COINS_PER_ACTION then
    warn("[SECURITY] Підозрілий запит монет від " .. player.Name ..
      ": " .. tostring(amount))
    return false
  end
  return true
end

print("[MP-TEST] Захист від мультиплеєрних багів встановлено.")`,
      teacherTips: [
        "Local Server закривається відразу — Studio потребує мінімум 2 клієнти, обидва мають бути відкриті.",
        "Баги не відтворюються при тесті — мультиплеєрні race condition рідко відтворюються з першого разу. Спробувати натиснути одночасно на двох екранах.",
        "Один клієнт гальмує — відкрий F9 саме у тому вікні. Може бути нескінченний цикл або помилка тільки для цього гравця.",
        "DataStore не працює в Local Server — нормально для деяких конфігурацій Studio. Тестувати DataStore тільки з реальним запуском через Roblox."
      ]
    }
  },
  {
    id: 69,
    stage: 4,
    title: "Іконка гри та опис",
    subtitle: "Малюємо або завантажуємо іконку 512×512, пишемо опис та теги для discovery",
    tech: ["Game icon upload", "Game description", "Game tags", "Thumbnail"],
    difficulty: 1,
    detail: {
      goal: "Підготувати гру до публікації: намалювати або відредагувати іконку 512×512, написати зрозумілий опис і вибрати правильні теги.",
      prevLesson: "Урок 68 — Bug Hunt #2 мультиплеєр.",
      nextLesson: "Урок 70 — Anti-Cheat основи.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: обкладинка ютуб-відео",
          content: "Ти прокручуєш YouTube — клікаєш на ті відео де гарна обкладинка і зрозуміла назва. На Roblox те саме: сотні ігор у пошуку. Гравець бачить іконку і назву. Є 2 секунди щоб зацікавити. Гарна іконка з яскравим персонажем і дією — набагато більше кліків ніж сіра замочена картинка."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Що робить хорошу іконку",
          content: "Розмір: 512×512 пікселів (обовʼязково). Вміст: головний персонаж або сцена, яскраві кольори, читаєма назва (якщо є текст). Не більше 2-3 обʼєктів на іконці. Контраст: темний персонаж на світлому фоні або навпаки. Thumbnail (обкладинка): 1920×1080, показує геймплей. Теги: обрати 5 найточніших — Adventure, Obby, Platformer тощо."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: іконка і сторінка гри",
          content: "1. Зробити скріншот найкрасивішої сцени у грі. 2. Відредагувати у Paint, Canva або будь-якому редакторі: кадрувати 512×512, додати назву гри. 3. Creator Dashboard → Experiences → вибрати гру → Icon, Upload. 4. Написати опис (3-5 речень): що це за гра, що можна робити, що унікального. 5. Додати Thumbnail (скріншот геймплею). 6. Вибрати Genre і Tags."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Назва і опис",
          content: "Переглянути написаний опис разом. Чи зрозуміло що це за гра? Чи є заклик до дії ('Спробуй пройти всі рівні!')? Чи використані ключові слова які шукатимуть гравці? Покращити опис разом."
        }
      ],
      luaScript: `-- Цей урок не потребує Lua-коду — вся робота в Creator Dashboard.
-- Але ось корисний скрипт для автоматичного скріншоту з правильного кута:

-- Script: зробити красивий скріншот для іконки
-- (Запустити у Studio, зупинити після позиціонування камери)

local RunService = game:GetService("RunService")

-- Налаштування ракурсу для іконки
local camera = workspace.CurrentCamera
camera.CameraType = Enum.CameraType.Scriptable

-- Позиціонувати камеру для гарного кадру
-- Змінити ці значення під свій рівень:
camera.CFrame = CFrame.new(
  Vector3.new(0, 15, 25),    -- позиція камери (X, Y, Z)
  Vector3.new(0, 5, 0)       -- точка куди дивиться
)

-- Чекліст підготовки до публікації:
--[[
=== ЧЕКЛІСТ ПЕРЕД ПУБЛІКАЦІЄЮ ===

[ ] Іконка 512×512 пікселів завантажена
[ ] Thumbnail 1920×1080 завантажений
[ ] Назва гри відображає зміст
[ ] Опис написаний (мінімум 3 речення)
[ ] Genre вибрано (Adventure, Obby тощо)
[ ] Теги додані (мінімум 3)
[ ] Max Players встановлено (рекомендовано 6-20)
[ ] Privacy = Public (або Friends для тесту)
[ ] Studio Access to API Services увімкнено (якщо є DataStore)
[ ] Chat Setting = Default
--]]

print("Налаштуй камеру і зроби скріншот (Print Screen або F12).")`,
      teacherTips: [
        "Іконка не проходить модерацію — Roblox не дозволяє: реалістичні обличчя, зброю, страшний контент, брендовані логотипи. Іконка перевіряється автоматично.",
        "Іконка виглядає пікселізовано — переконайся що вихідне зображення рівно 512×512, не менше.",
        "Опис занадто довгий — 2-4 речення оптимально. Гравці не читають довгі описи.",
        "Теги важливі для пошуку — вибирати точні теги що відповідають геймплею, не загальні типу 'fun' або 'cool'."
      ]
    }
  },
  {
    id: 70,
    stage: 4,
    title: "Безпека: Anti-Cheat основи",
    subtitle: "Server-side validation: перевіряємо дії гравця на сервері, не довіряємо клієнту",
    tech: ["Server authority", "sanity checks", "RemoteEvent validation", "exploit prevention"],
    difficulty: 5,
    detail: {
      goal: "Зрозуміти золоте правило безпеки Roblox: ніколи не довіряти клієнту. Додати базові перевірки на сервері для захисту від читерів.",
      prevLesson: "Урок 69 — іконка та опис гри.",
      nextLesson: "Урок 71 — фінальний плейтест повного циклу.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: касир і покупець",
          content: "Уяви магазин де касир просто вірить покупцю: 'Скільки у тебе грошей?' — '1000 гривень'. 'Ок, бери товар'. Будь-який шахрай скаже 'мільярд' і отримає все безплатно. Правильний магазин: касир сам рахує гроші. Сервер у Roblox — це касир. Клієнт — покупець. Ніколи не вір клієнту без перевірки."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Що може зробити читер",
          content: "Читерські програми можуть: змінювати значення UI і відправляти фейкові RemoteEvent. Але НЕ можуть: змінювати Server Script напряму, модифікувати серверні змінні. Тому: ніколи не рахувати монети на клієнті і відправляти на сервер. Не давати клієнту можливість напряму вказувати скільки йому дати монет. Сервер рахує сам і сам вирішує."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: додаємо перевірки",
          content: "Аудит RemoteEvent: 1. Знайти всі .OnServerEvent. 2. Для кожного: чи перевіряємо хто відправив? Чи перевіряємо значення? Чи може зловмисник надіслати будь-яке значення? 3. Додати sanity checks: максимальні значення, перевірка cooldown, перевірка дистанції (гравець має бути поруч з монетою). 4. Логувати підозрілі дії."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Баланс безпеки і складності",
          content: "Запитай: чи треба захищати абсолютно від всього? (ні — для шкільного проєкту базовий захист достатній). Розкажи: великі ігри мають цілі команди Anti-Cheat. Нам треба захистити найважливіше: монети і DataStore. Решта — косметика."
        }
      ],
      luaScript: `-- Script у ServerScriptService: Anti-Cheat базовий захист

local Players = game:GetService("Players")

-- Cooldown: гравець не може підбирати монети частіше ніж раз на 0.1 сек
local pickupCooldowns = {}

local function canPickup(player)
  local now = tick()
  local last = pickupCooldowns[player.UserId] or 0
  if now - last < 0.1 then
    warn("[AC] Підозрілий pickup від " .. player.Name .. " (cooldown)")
    return false
  end
  pickupCooldowns[player.UserId] = now
  return true
end

-- Перевірка дистанції: гравець має бути поруч з монетою
local MAX_PICKUP_DISTANCE = 15 -- studs

local function isNearCoin(player, coinPosition)
  local character = player.Character
  if not character then return false end
  local root = character:FindFirstChild("HumanoidRootPart")
  if not root then return false end

  local distance = (root.Position - coinPosition).Magnitude
  if distance > MAX_PICKUP_DISTANCE then
    warn("[AC] " .. player.Name .. " підбирає монету з відстані " ..
      math.floor(distance) .. " studs (підозрілo)")
    return false
  end
  return true
end

-- Перевірка валідності суми монет
local function validateCoinAmount(player, amount)
  local MAX_REASONABLE = 100 -- максимум за одну дію
  if type(amount) ~= "number" then
    warn("[AC] Невалідний тип amount від " .. player.Name)
    return false
  end
  if amount <= 0 or amount > MAX_REASONABLE or amount ~= math.floor(amount) then
    warn("[AC] Невалідна сума від " .. player.Name .. ": " .. tostring(amount))
    return false
  end
  return true
end

-- Захищений RemoteEvent обробник
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local coinEvent = ReplicatedStorage:WaitForChild("CoinPickup")

coinEvent.OnServerEvent:Connect(function(player, coinId, amount)
  -- 1. Перевірити cooldown
  if not canPickup(player) then return end

  -- 2. Перевірити суму
  if not validateCoinAmount(player, amount) then return end

  -- 3. Знайти монету і перевірити дистанцію
  local coin = workspace:FindFirstChild(coinId, true)
  if not coin then return end
  if not isNearCoin(player, coin.Position) then return end

  -- 4. Перевірити чи не підібрана вже
  if coin:GetAttribute("PickedUp") then return end
  coin:SetAttribute("PickedUp", true)

  -- 5. Безпечне нарахування (сервер вирішує суму, не клієнт)
  local FIXED_COIN_VALUE = 10 -- ігноруємо amount від клієнта, використовуємо фіксовану суму
  local stats = player:FindFirstChild("leaderstats")
  if stats and stats:FindFirstChild("Coins") then
    stats.Coins.Value = stats.Coins.Value + FIXED_COIN_VALUE
  end

  coin:Destroy()
end)

print("[AC] Anti-Cheat захист активовано.")`,
      teacherTips: [
        "Учень думає що клієнтський код безпечний — покажи як легко читерська програма може відправити довільний RemoteEvent. Це не страшно, просто треба знати.",
        "Занадто багато перевірок сповільнюють гру — basic sanity check (тип, діапазон, cooldown) не помітний. Важкі перевірки (pathfinding, physics) — тільки для критичного.",
        "Гравець банується без причини — MAX_PICKUP_DISTANCE і cooldown мають бути з запасом. Краще пропустити одного читера ніж забанити чесного гравця.",
        "warn() видно в Output — у продакшн замінити на приватний лог (DataStore або зовнішній сервіс). Не показувати читерам що їх бачать."
      ]
    }
  },
  {
    id: 71,
    stage: 4,
    title: "Фінальний плейтест: повний цикл",
    subtitle: "Проходимо всю гру від А до Я, документуємо будь-які проблеми",
    tech: ["Full game run-through", "Multi-player test", "Performance monitor"],
    difficulty: 3,
    detail: {
      goal: "Фінальний плейтест: пройти всю гру повністю, виправити критичні проблеми, підготувати до публікації.",
      prevLesson: "Урок 70 — Anti-Cheat основи.",
      nextLesson: "Урок 72 — публікація гри!",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Аналогія: генеральна репетиція",
          content: "Завтра прем'єра вистави. Сьогодні — остання генеральна репетиція від початку до кінця без зупинок. Якщо щось пішло не так — записати, але продовжувати. Після — виправити все критичне. Наш плейтест сьогодні — це та репетиція. Завтра — публікація."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Фінальний чекліст готовності",
          content: "Гра готова до публікації якщо: немає Critical багів, всі основні системи працюють стабільно, FPS > 30 на середньому ПК, DataStore зберігає і завантажує коректно, іконка і опис завантажені, немає помилок в Output при нормальній грі."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Практика: фінальний плейтест",
          content: "Запуск з реальним гравцем (другом або батьком): 1. Вхід у гру — все завантажилось? 2. Головне меню — виглядає? 3. Пройти 1-й рівень повністю. 4. Зібрати монети, вмерти, пройти чекпоінт. 5. Купити скін у магазині. 6. Дістатись фінішу. 7. Перевірити DataStore — вийти і зайти знову. 8. Зафіксувати все що не сподобалось."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Виправлення і фінальний поліш",
          content: "Останній шанс на виправлення. Пріоритет: тільки Critical і Major баги. Косметику залишити на потім. Запитай учня: що тобі найбільше подобається у грі? Що хотів би додати у версії 2.0? Записати ідеї для майбутнього розвитку."
        }
      ],
      luaScript: `-- Фінальний чекліст-скрипт: перевіряє базові умови готовності гри

local function check(condition, message)
  if condition then
    print("[OK] " .. message)
  else
    warn("[FAIL] " .. message)
  end
end

-- Перевірка наявності необхідних обʼєктів
local RS = game:GetService("ReplicatedStorage")
local SS = game:GetService("ServerScriptService")

check(workspace:FindFirstChild("SpawnLocation") ~= nil,
  "SpawnLocation існує")

check(RS:FindFirstChild("ShowNotif") ~= nil,
  "RemoteEvent ShowNotif у ReplicatedStorage")

check(RS:FindFirstChild("ChangeAppearance") ~= nil,
  "RemoteEvent ChangeAppearance у ReplicatedStorage")

check(RS:FindFirstChild("UpdateLeaderboard") ~= nil,
  "RemoteEvent UpdateLeaderboard у ReplicatedStorage")

check(workspace:FindFirstChild("FinishPart") ~= nil,
  "FinishPart у Workspace")

-- Перевірка Lighting ефектів
local Lighting = game:GetService("Lighting")
check(Lighting:FindFirstChildOfClass("BloomEffect") ~= nil,
  "BloomEffect у Lighting")

check(Lighting:FindFirstChildOfClass("Atmosphere") ~= nil,
  "Atmosphere у Lighting")

-- Перевірка StreamingEnabled
check(workspace.StreamingEnabled == true,
  "StreamingEnabled увімкнено")

-- Підрахунок Part Count
local partCount = 0
for _, obj in ipairs(workspace:GetDescendants()) do
  if obj:IsA("BasePart") then partCount = partCount + 1 end
end

if partCount < 3000 then
  print("[OK] Part Count: " .. partCount .. " (добре)")
elseif partCount < 6000 then
  print("[WARN] Part Count: " .. partCount .. " (прийнятно але оптимізуй)")
else
  warn("[FAIL] Part Count: " .. partCount .. " (занадто багато!)")
end

print("")
print("=== ФІНАЛЬНИЙ ЧЕКЛІСТ ЗАВЕРШЕНО ===")
print("Виправ всі [FAIL] перед публікацією!")`,
      teacherTips: [
        "Тестер знайшов критичний баг за хвилину до кінця уроку — Normal. Записати, виправити між уроками, не панікувати.",
        "Учень хоче додати нові фічі замість тестувати — нові фічі = нові баги = не готовий до публікації. Feature freeze: нічого нового, тільки виправлення.",
        "Гра виглядає 'незакінченою' — це нормально для першої версії. Краща незакінчена гра що виходить ніж ідеальна що ніколи не виходить.",
        "Учень нервує перед публікацією — підтримати: будь-яка гра краще ніж відсутність гри. Версія 1.0 завжди не ідеальна. Це тільки початок."
      ]
    }
  },
  {
    id: 72,
    stage: 4,
    title: "🎉 Публікація гри у світ!",
    subtitle: "Натискаємо Publish, ділимося посиланням, святкуємо перший реліз!",
    tech: ["Publish to Roblox", "Privacy settings", "Share link", "Game analytics"],
    difficulty: 2,
    detail: {
      goal: "Опублікувати гру на Roblox, поділитися посиланням з друзями, налаштувати аналітику і намітити план розвитку.",
      prevLesson: "Урок 71 — фінальний плейтест.",
      nextLesson: "Вітаємо! Ти пройшов повний курс Roblox Game Dev.",
      blocks: [
        {
          time: "00–10 хв",
          type: "soft",
          label: "Момент що варто запамʼятати",
          content: "Сьогодні особливий день. Кілька місяців тому ти не знав що таке Script. Тепер ти маєш повноцінну гру з GUI, DataStore, монетизацією, ефектами і мультиплеєром. Більшість людей кажуть 'я хотів би зробити гру'. Ти один з небагатьох хто це зробив. Натиснемо Publish разом."
        },
        {
          time: "10–20 хв",
          type: "theory",
          label: "Налаштування публікації",
          content: "File → Publish to Roblox As... або Ctrl+Alt+P. Назва, опис — перевірити останній раз. Privacy: Public (видно всім) або Friends (тільки друзям для початку). Max Players: рекомендовано 6-20. Genre і Tags. Server Fill: Standard. После публікації — скопіювати URL з Creator Dashboard і поділитися."
        },
        {
          time: "20–50 хв",
          type: "hard",
          label: "Публікація і перший запуск",
          content: "1. File → Publish to Roblox. 2. Перевірити всі поля. 3. Publish! 4. Відкрити Creator Dashboard → Experiences → знайти гру. 5. Скопіювати посилання на гру. 6. Надіслати другу або батьку — нехай зайдуть прямо зараз. 7. Разом зіграти перший раз. 8. Перевірити Analytics через кілька хвилин."
        },
        {
          time: "50–60 хв",
          type: "feedback",
          label: "Святкування і план на майбутнє",
          content: "Вітаємо з релізом! Тепер запитай учня: що б ти додав у версії 2.0? Новий рівень? Більше скінів? PvP режим? Нові Boss? Записати 5 ідей. Перший крок до Version 2.0 — вибрати одну ідею і почати наступного заняття. Ти тепер Roblox розробник. Офіційно."
        }
      ],
      luaScript: `-- Немає нового коду — це урок публікації!
-- Але ось скрипт аналітики: відстеження базових подій гри

-- Script у ServerScriptService: базова аналітика
local Players = game:GetService("Players")
local Analytics = game:GetService("AnalyticsService")

-- Подія: гравець увійшов
Players.PlayerAdded:Connect(function(player)
  -- Roblox автоматично відстежує PlayerAdded, але можна додати кастомні події:
  pcall(function()
    Analytics:LogCustomEvent(player, "PlayerJoined", {})
  end)
end)

-- Подія: гравець досяг фінішу (викликати у відповідному скрипті)
local function trackFinish(player, level)
  pcall(function()
    Analytics:LogCustomEvent(player, "LevelComplete", {
      levelNumber = level
    })
  end)
end

-- Подія: покупка скіну
local function trackSkinPurchase(player, skinId, cost)
  pcall(function()
    Analytics:LogEconomyEvent(player,
      Enum.AnalyticsEconomyFlowType.Sink,
      "Coins",
      cost,
      skinId,
      Enum.AnalyticsEconomyTransactionType.IAP,
      {}
    )
  end)
end

--[[
=== ЩО ДАЛІ? ІДЕЇ ДЛЯ VERSION 2.0 ===

[ ] Новий рівень (Stage 5)
[ ] Boss Fight: фінальний бос з патернами атак
[ ] Co-op режим: два гравці разом
[ ] PvP арена: гравці проти гравців
[ ] Щоденні завдання (Daily Quests)
[ ] Система друзів і гільдій
[ ] Мобільна підтримка (TouchScreen контролі)
[ ] Більше скінів і косметики
[ ] Сезонні події (Хеловін, Різдво)
[ ] Власний Discord сервер для гравців

Обери одне → реалізуй → реліз Version 2.0!
--]]

print("Вітаємо з публікацією! Твоя гра тепер живе на Roblox!")
print("Поділись посиланням: https://www.roblox.com/games/[YOUR_PLACE_ID]")`,
      teacherTips: [
        "Гра не зʼявляється у пошуку — нові ігри потрапляють у пошук через 24-48 годин. Спочатку доступна тільки за прямим посиланням.",
        "Privacy = Friends для першого тижня — безпечніше: можна отримати відгуки від друзів перед тим як відкрити всьому світу.",
        "Analytics не одразу — дані зʼявляються через кілька годин і потребують мінімум кількох сесій.",
        "Учень хоче одразу монетизувати — спочатку набрати гравців (хоча б 10-100 daily active), потім монетизація. Порожній магазин нікому не принесе дохід."
      ]
    }
  }
];
