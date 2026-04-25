// ─── Types ────────────────────────────────────────────────────────────────────

export type ProjectType =
  | "Obby"
  | "Simulator"
  | "Tycoon"
  | "FPS"
  | "RPG"
  | "Racing"
  | "Platformer"
  | "Other";

export type CourseKey = "roblox" | "python" | "flask";

// Журнал одного уроку: оцінка + нотатка
export interface LessonLog {
  lessonId: number;
  course: CourseKey;
  grade: 1 | 2 | 3 | 4 | 5;   // 1=дуже погано, 5=відмінно
  note: string;                 // коротка нотатка викладача
  date: number;                 // timestamp
}

export interface Student {
  id: string;
  name: string;
  age: number;
  projectType: ProjectType;
  currentLesson: number;        // прогрес по Roblox (legacy, зберігаємо для сумісності)
  progress: Record<CourseKey, number>; // прогрес по кожному курсу
  createdAt: number;
  notes?: string;               // загальна нотатка
  lessonLog: LessonLog[];       // журнал оцінок per-урок
}

// ─── Curriculum ───────────────────────────────────────────────────────────────

export const curriculum: { id: number; title: string }[] = Array.from(
  { length: 72 },
  (_, i) => ({ id: i + 1, title: `Урок ${i + 1}` })
);

export const COURSE_MAX: Record<CourseKey, number> = {
  roblox: 72,
  python: 60,
  flask: 24,
};

// ─── Storage key ──────────────────────────────────────────────────────────────

const KEY = "roblox_students";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function generateId(): string {
  return `s_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function clampLesson(n: number, max = 72): number {
  return Math.max(1, Math.min(max, Math.round(n)));
}

/** Міграція старих даних — додає нові поля якщо їх немає */
function migrate(raw: any): Student {
  return {
    ...raw,
    progress: raw.progress ?? {
      roblox: raw.currentLesson ?? 1,
      python: 1,
      flask: 1,
    },
    lessonLog: raw.lessonLog ?? [],
  };
}

// ─── Core API ─────────────────────────────────────────────────────────────────

export function getStudents(): Student[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as any[];
    return parsed.map(migrate);
  } catch {
    return [];
  }
}

function saveStudents(students: Student[]): void {
  localStorage.setItem(KEY, JSON.stringify(students));
}

export function createStudent(
  name: string,
  age: number,
  projectType: ProjectType,
  notes?: string
): Student {
  if (!name.trim()) throw new Error("Ім'я не може бути порожнім");
  if (age < 5 || age > 18) throw new Error("Вік має бути від 5 до 18");

  const student: Student = {
    id: generateId(),
    name: name.trim(),
    age,
    projectType,
    currentLesson: 1,
    progress: { roblox: 1, python: 1, flask: 1 },
    createdAt: Date.now(),
    notes,
    lessonLog: [],
  };

  const students = getStudents();
  students.push(student);
  saveStudents(students);
  return student;
}

/** Оновлює прогрес по конкретному курсу */
export function updateCourseProgress(
  id: string,
  course: CourseKey,
  lesson: number
): Student | null {
  const students = getStudents();
  const idx = students.findIndex((s) => s.id === id);
  if (idx === -1) return null;

  const max = COURSE_MAX[course];
  students[idx].progress = {
    ...students[idx].progress,
    [course]: clampLesson(lesson, max),
  };
  // оновлюємо legacy поле для сумісності
  if (course === "roblox") students[idx].currentLesson = students[idx].progress.roblox;
  saveStudents(students);
  return students[idx];
}

/** Зберігає або оновлює запис журналу для конкретного уроку */
export function upsertLessonLog(
  studentId: string,
  entry: Omit<LessonLog, "date"> & { date?: number }
): Student | null {
  const students = getStudents();
  const idx = students.findIndex((s) => s.id === studentId);
  if (idx === -1) return null;

  const log = students[idx].lessonLog;
  const existing = log.findIndex(
    (e) => e.lessonId === entry.lessonId && e.course === entry.course
  );

  const record: LessonLog = {
    ...entry,
    date: entry.date ?? Date.now(),
    grade: entry.grade,
  };

  if (existing >= 0) {
    log[existing] = { ...log[existing], ...record };
  } else {
    log.push(record);
  }

  saveStudents(students);
  return students[idx];
}

/** Повертає запис журналу для конкретного уроку */
export function getLessonLog(
  student: Student,
  course: CourseKey,
  lessonId: number
): LessonLog | undefined {
  return student.lessonLog.find(
    (e) => e.lessonId === lessonId && e.course === course
  );
}

/** Legacy: updateProgress для Roblox */
export function updateProgress(id: string, lesson: number): Student | null {
  return updateCourseProgress(id, "roblox", lesson);
}

export function updateStudent(
  id: string,
  patch: Partial<Omit<Student, "id" | "createdAt">>
): Student | null {
  const students = getStudents();
  const idx = students.findIndex((s) => s.id === id);
  if (idx === -1) return null;

  if (patch.currentLesson !== undefined) {
    patch.currentLesson = clampLesson(patch.currentLesson);
  }

  students[idx] = { ...students[idx], ...patch };
  saveStudents(students);
  return students[idx];
}

export function deleteStudent(id: string): boolean {
  const students = getStudents();
  const next = students.filter((s) => s.id !== id);
  if (next.length === students.length) return false;
  saveStudents(next);
  return true;
}

export function getStageForLesson(lesson: number): 1 | 2 | 3 | 4 {
  if (lesson <= 18) return 1;
  if (lesson <= 36) return 2;
  if (lesson <= 54) return 3;
  return 4;
}

export function progressPercent(lesson: number, max = 72): number {
  return Math.round(((lesson - 1) / (max - 1)) * 100);
}

export const PROJECT_TYPES: ProjectType[] = [
  "Obby", "Simulator", "Tycoon", "FPS", "RPG", "Racing", "Platformer", "Other"
];

export const STAGE_META = {
  1: { name: "Prototype",            color: "#FF6B35", emoji: "🏗️" },
  2: { name: "Scripting Essentials", color: "#4ECDC4", emoji: "⚡" },
  3: { name: "Advanced Systems",     color: "#A855F7", emoji: "🚀" },
  4: { name: "Polish & Publish",     color: "#F59E0B", emoji: "🌟" },
} as const;

export const GRADE_META: Record<number, { label: string; color: string; emoji: string }> = {
  1: { label: "Не зрозумів",   color: "#EF4444", emoji: "😕" },
  2: { label: "Слабко",        color: "#F97316", emoji: "😐" },
  3: { label: "Нормально",     color: "#EAB308", emoji: "🙂" },
  4: { label: "Добре",         color: "#22C55E", emoji: "😊" },
  5: { label: "Відмінно",      color: "#00D084", emoji: "🌟" },
};
