import { useState, useEffect, useCallback, useRef } from "react";
import {
  Student, ProjectType, CourseKey, LessonLog,
  getStudents, createStudent, updateCourseProgress, updateStudent, deleteStudent,
  upsertLessonLog, getLessonLog,
  getStageForLesson, progressPercent,
  PROJECT_TYPES, STAGE_META, GRADE_META, COURSE_MAX, curriculum,
} from "../lib/storage";
import { lessons, Lesson } from "../data/curriculum";
import { pythonLessons } from "../data/curriculum-python";
import { flaskLessons } from "../data/curriculum-flask";
import LessonView from "../components/LessonView";

// ─── Constants ────────────────────────────────────────────────────────────────

const STAGE_COLOR = (s: 1 | 2 | 3 | 4) => STAGE_META[s].color;

const PROJECT_EMOJI: Record<ProjectType, string> = {
  Obby: "🏃", Simulator: "🌍", Tycoon: "🏭", FPS: "🔫",
  RPG: "⚔️", Racing: "🏎️", Platformer: "🕹️", Other: "🎮",
};

const COURSE_META: Record<CourseKey, { label: string; emoji: string; color: string; lessons: Lesson[] }> = {
  roblox: { label: "Roblox Studio", emoji: "🎮", color: "#FF6B35", lessons },
  python: { label: "Python Core",   emoji: "🐍", color: "#3B82F6", lessons: pythonLessons },
  flask:  { label: "Flask / Web",   emoji: "🌐", color: "#EF4444", lessons: flaskLessons },
};

// ─── Shared styles ────────────────────────────────────────────────────────────

const inputSt: React.CSSProperties = {
  background: "#0D1117", border: "2px solid #30363D", borderRadius: 10,
  padding: "10px 14px", color: "#F0F6FC",
  fontFamily: "'Nunito',sans-serif", fontSize: 14, outline: "none", width: "100%",
  transition: "border-color 0.15s",
};

// ─── ProgressBar ─────────────────────────────────────────────────────────────

function ProgressBar({ lesson, max = 72, color, height = 8 }: { lesson: number; max?: number; color: string; height?: number }) {
  const pct = progressPercent(lesson, max);
  return (
    <div style={{ height, background: "#0D1117", borderRadius: height, overflow: "hidden" }}>
      <div style={{
        height: "100%", width: `${pct}%`, background: color,
        borderRadius: height, transition: "width 0.35s ease",
        boxShadow: `0 0 6px ${color}60`,
      }} />
    </div>
  );
}

// ─── Add Student Modal ────────────────────────────────────────────────────────

function AddModal({ onClose, onAdd }: { onClose: () => void; onAdd: (s: Student) => void }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("10");
  const [projectType, setProjectType] = useState<ProjectType>("Obby");
  const [error, setError] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => { nameRef.current?.focus(); }, []);

  function submit(e?: React.FormEvent) {
    e?.preventDefault();
    setError("");
    try {
      const s = createStudent(name, Number(age), projectType);
      onAdd(s);
    } catch (err: any) { setError(err.message); }
  }

  return (
    <div
      style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 200,
        display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
      }}
      onClick={onClose}
    >
      <form
        onSubmit={submit}
        onClick={e => e.stopPropagation()}
        style={{
          background: "#161B22", border: "2px solid #30363D", borderRadius: 22,
          padding: 32, width: "100%", maxWidth: 420,
          boxShadow: "0 0 60px rgba(0,208,132,0.18)",
        }}
      >
        <h2 style={{ fontFamily: "'Fredoka One',cursive", fontSize: 24, color: "#F0F6FC", marginBottom: 24 }}>
          ➕ Новий учень
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <input ref={nameRef} value={name} onChange={e => setName(e.target.value)}
            placeholder="Ім'я учня" style={inputSt} />
          <input value={age} onChange={e => setAge(e.target.value)}
            type="number" min={5} max={18} placeholder="Вік" style={inputSt} />
          <select value={projectType} onChange={e => setProjectType(e.target.value as ProjectType)}
            style={{ ...inputSt }}>
            {PROJECT_TYPES.map(t => (
              <option key={t} value={t}>{PROJECT_EMOJI[t]} {t}</option>
            ))}
          </select>
          {error && <div style={{ color: "#ff6b6b", fontSize: 13, fontWeight: 700 }}>⚠️ {error}</div>}
          <button type="submit"
            style={{
              background: "#00D084", border: "none", color: "#0D1117",
              borderRadius: 12, padding: "12px 0", width: "100%",
              fontFamily: "'Fredoka One',cursive", fontSize: 18, cursor: "pointer",
              boxShadow: "0 0 20px rgba(0,208,132,0.3)",
              marginTop: 4,
            }}>
            Додати учня
          </button>
        </div>
      </form>
    </div>
  );
}

// ─── Edit Student Modal ───────────────────────────────────────────────────────

function EditModal({ student, onClose, onSave }: {
  student: Student; onClose: () => void; onSave: (s: Student) => void;
}) {
  const [name, setName] = useState(student.name);
  const [notes, setNotes] = useState(student.notes ?? "");

  function submit(e?: React.FormEvent) {
    e?.preventDefault();
    let s = updateStudent(student.id, { name, notes: notes || undefined });
    if (s) onSave(s);
    onClose();
  }

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 200,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
    }} onClick={onClose}>
      <form onSubmit={submit} onClick={e => e.stopPropagation()} style={{
        background: "#161B22", border: "2px solid #30363D", borderRadius: 22,
        padding: 32, width: "100%", maxWidth: 420,
      }}>
        <h2 style={{ fontFamily: "'Fredoka One',cursive", fontSize: 22, color: "#F0F6FC", marginBottom: 20 }}>
          ✏️ Редагування
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Ім'я" style={inputSt} />
          <textarea value={notes} onChange={e => setNotes(e.target.value)}
            placeholder="Загальна нотатка про учня..."
            rows={3}
            style={{ ...inputSt, resize: "none" }} />
          <button type="submit" style={{
            background: "#4ECDC4", border: "none", color: "#0D1117",
            borderRadius: 12, padding: "11px 0", fontFamily: "'Fredoka One',cursive",
            fontSize: 16, cursor: "pointer", marginTop: 4,
          }}>Зберегти</button>
        </div>
      </form>
    </div>
  );
}

// ─── Lesson Log Modal ─────────────────────────────────────────────────────────

function LessonLogModal({
  student, course, lessonId, lessonTitle, onClose, onSave,
}: {
  student: Student; course: CourseKey; lessonId: number; lessonTitle: string;
  onClose: () => void; onSave: (s: Student) => void;
}) {
  const existing = getLessonLog(student, course, lessonId);
  const [grade, setGrade] = useState<1|2|3|4|5>(existing?.grade ?? 3);
  const [note, setNote] = useState(existing?.note ?? "");

  function save() {
    const updated = upsertLessonLog(student.id, { lessonId, course, grade, note });
    if (updated) onSave(updated);
    onClose();
  }

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 300,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#161B22", border: "2px solid #30363D", borderRadius: 22,
        padding: 32, width: "100%", maxWidth: 440,
        boxShadow: "0 0 60px rgba(78,205,196,0.15)",
      }}>
        <h2 style={{ fontFamily: "'Fredoka One',cursive", fontSize: 20, color: "#F0F6FC", marginBottom: 4 }}>
          📝 Журнал уроку {lessonId}
        </h2>
        <p style={{ color: "#8B949E", fontSize: 13, marginBottom: 20 }}>{lessonTitle}</p>

        {/* Grade selector */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, color: "#8B949E", fontWeight: 800, marginBottom: 10 }}>ОЦІНКА</div>
          <div style={{ display: "flex", gap: 8 }}>
            {([1,2,3,4,5] as const).map(g => {
              const m = GRADE_META[g];
              const active = grade === g;
              return (
                <button key={g} onClick={() => setGrade(g)} style={{
                  flex: 1, padding: "10px 4px",
                  background: active ? `${m.color}25` : "#0D1117",
                  border: `2px solid ${active ? m.color : "#30363D"}`,
                  borderRadius: 12, cursor: "pointer",
                  transition: "all 0.15s", textAlign: "center",
                }}>
                  <div style={{ fontSize: 20 }}>{m.emoji}</div>
                  <div style={{ fontSize: 9, color: active ? m.color : "#5B636D", fontWeight: 800, marginTop: 2 }}>
                    {m.label}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Note */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, color: "#8B949E", fontWeight: 800, marginBottom: 8 }}>НОТАТКА</div>
          <textarea
            value={note} onChange={e => setNote(e.target.value)}
            placeholder="Що відбулось на уроці? Що не вийшло? Що повторити?"
            rows={3}
            style={{ ...inputSt, resize: "none", fontSize: 13 }}
          />
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={onClose} style={{
            flex: 1, background: "transparent", border: "2px solid #30363D",
            color: "#8B949E", borderRadius: 12, padding: "10px 0",
            fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: 14, cursor: "pointer",
          }}>Скасувати</button>
          <button onClick={save} style={{
            flex: 2, background: GRADE_META[grade].color, border: "none",
            color: "#0D1117", borderRadius: 12, padding: "10px 0",
            fontFamily: "'Fredoka One',cursive", fontSize: 16, cursor: "pointer",
          }}>
            {GRADE_META[grade].emoji} Зберегти оцінку
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Sidebar Student Card ─────────────────────────────────────────────────────

function SidebarCard({
  student, isActive, onClick,
}: { student: Student; isActive: boolean; onClick: () => void }) {
  const stage = getStageForLesson(student.currentLesson);
  const color = STAGE_COLOR(stage);

  return (
    <div
      onClick={onClick}
      style={{
        background: isActive ? `${color}15` : "transparent",
        border: `2px solid ${isActive ? color : "transparent"}`,
        borderRadius: 14, padding: "12px 14px",
        cursor: "pointer", transition: "all 0.15s", marginBottom: 6,
      }}
      onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLDivElement).style.background = "#1C2128"; }}
      onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLDivElement).style.background = "transparent"; }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: `${color}20`, border: `2px solid ${color}40`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18, flexShrink: 0,
        }}>
          {PROJECT_EMOJI[student.projectType]}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontFamily: "'Fredoka One',cursive", fontSize: 15, color: "#F0F6FC",
            lineHeight: 1.1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
          }}>
            {student.name}
          </div>
          <div style={{ fontSize: 11, color: "#8B949E", fontWeight: 700, marginTop: 2 }}>
            {student.age} р. · {student.projectType}
          </div>
        </div>
        {isActive && (
          <div style={{
            width: 8, height: 8, borderRadius: "50%",
            background: color, boxShadow: `0 0 6px ${color}`, flexShrink: 0,
          }} />
        )}
      </div>
      {/* Multi-course progress bars */}
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {(["roblox", "python", "flask"] as CourseKey[]).map(ck => {
          const cm = COURSE_META[ck];
          const prog = student.progress?.[ck] ?? 1;
          const max = COURSE_MAX[ck];
          const pct = progressPercent(prog, max);
          return (
            <div key={ck}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 2 }}>
                <span style={{ fontSize: 9, color: "#5B636D", fontWeight: 800 }}>{cm.emoji} {cm.label.split(" ")[0]}</span>
                <span style={{ fontSize: 9, color: cm.color, fontWeight: 800 }}>{prog}/{max}</span>
              </div>
              <ProgressBar lesson={prog} max={max} color={cm.color} height={4} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Lesson Timer ─────────────────────────────────────────────────────────────

const TIMER_PHASES = [
  { label: "Перевірка ДЗ",  emoji: "📋", minutes: 10, color: "#4ECDC4" },
  { label: "Теорія",         emoji: "📖", minutes: 10, color: "#A855F7" },
  { label: "Практика",       emoji: "💻", minutes: 30, color: "#FF6B35" },
  { label: "Підсумок",       emoji: "🏆", minutes: 10, color: "#00D084" },
];

function LessonTimer() {
  const [phase, setPhase] = useState(0);
  const [secsLeft, setSecsLeft] = useState(TIMER_PHASES[0].minutes * 60);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // tick
  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSecsLeft(s => {
          if (s <= 1) {
            // auto-advance phase
            setPhase(p => {
              const next = p + 1;
              if (next < TIMER_PHASES.length) {
                setSecsLeft(TIMER_PHASES[next].minutes * 60);
                return next;
              } else {
                setRunning(false);
                return p;
              }
            });
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running]);

  function goPhase(idx: number) {
    setPhase(idx);
    setSecsLeft(TIMER_PHASES[idx].minutes * 60);
    setRunning(false);
  }

  function reset() {
    setRunning(false);
    setPhase(0);
    setSecsLeft(TIMER_PHASES[0].minutes * 60);
  }

  const cur = TIMER_PHASES[phase];
  const mins = Math.floor(secsLeft / 60);
  const secs = secsLeft % 60;
  const totalSecs = cur.minutes * 60;
  const pct = Math.round(((totalSecs - secsLeft) / totalSecs) * 100);
  const done = !running && secsLeft === 0 && phase === TIMER_PHASES.length - 1;

  return (
    <>
      <div style={{
          background: "#161B22", border: `2px solid ${cur.color}50`,
          borderRadius: 18, padding: "18px 20px",
          boxShadow: `0 0 30px ${cur.color}18`,
        }}>
          {/* Phase tabs */}
          <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
            {TIMER_PHASES.map((p, i) => (
              <button key={i} onClick={() => goPhase(i)} style={{
                flex: 1, minWidth: 64, padding: "6px 4px",
                background: phase === i ? `${p.color}20` : "#0D1117",
                border: `2px solid ${phase === i ? p.color : "#30363D"}`,
                borderRadius: 10, cursor: "pointer", transition: "all 0.15s",
                opacity: i < phase ? 0.45 : 1,
              }}>
                <div style={{ fontSize: 16 }}>{p.emoji}</div>
                <div style={{ fontSize: 9, color: phase === i ? p.color : "#5B636D", fontWeight: 800, marginTop: 2 }}>{p.label}</div>
                <div style={{ fontSize: 9, color: "#5B636D", fontWeight: 700 }}>{p.minutes}хв</div>
              </button>
            ))}
          </div>

          {/* Big time display */}
          <div style={{ textAlign: "center", marginBottom: 14 }}>
            <div style={{
              fontFamily: "'Fredoka One',cursive",
              fontSize: 56, color: done ? "#00D084" : cur.color,
              lineHeight: 1, letterSpacing: 2,
              textShadow: `0 0 24px ${cur.color}60`,
            }}>
              {done ? "✓" : `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`}
            </div>
            <div style={{ fontSize: 13, color: "#8B949E", fontWeight: 700, marginTop: 4 }}>
              {done ? "Урок завершено!" : `${cur.emoji} ${cur.label} · ${pct}%`}
            </div>
            {/* Progress bar */}
            <div style={{ height: 6, background: "#0D1117", borderRadius: 6, overflow: "hidden", marginTop: 10 }}>
              <div style={{
                height: "100%", width: `${pct}%`,
                background: cur.color, borderRadius: 6,
                transition: "width 0.5s linear",
                boxShadow: `0 0 8px ${cur.color}80`,
              }} />
            </div>
          </div>

          {/* Controls */}
          <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
            <button onClick={reset} style={{
              background: "transparent", border: "2px solid #30363D",
              color: "#8B949E", borderRadius: 10, padding: "8px 16px",
              fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: 13, cursor: "pointer",
            }}>↺</button>
            <button onClick={() => setRunning(r => !r)} style={{
              background: running ? "rgba(255,80,80,0.15)" : `${cur.color}20`,
              border: `2px solid ${running ? "rgba(255,80,80,0.5)" : cur.color}`,
              color: running ? "#ff6b6b" : cur.color,
              borderRadius: 10, padding: "8px 32px",
              fontFamily: "'Fredoka One',cursive", fontSize: 16, cursor: "pointer",
              transition: "all 0.15s",
            }}>
              {running ? "⏸ Пауза" : "▶ Старт"}
            </button>
            {phase < TIMER_PHASES.length - 1 && (
              <button onClick={() => goPhase(phase + 1)} style={{
                background: "transparent", border: "2px solid #30363D",
                color: "#8B949E", borderRadius: 10, padding: "8px 16px",
                fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: 13, cursor: "pointer",
              }}>→</button>
            )}
          </div>
        </div>
    </>
  );
}

// ─── Main Content Panel ───────────────────────────────────────────────────────

function MainPanel({
  student, onUpdate, onDelete,
}: { student: Student; onUpdate: (s: Student) => void; onDelete: () => void }) {
  // Курс-вкладка
  const [activeCourse, setActiveCourse] = useState<CourseKey>("roblox");

  const courseMeta = COURSE_META[activeCourse];
  const maxLesson = COURSE_MAX[activeCourse];
  const courseProgress = student.progress?.[activeCourse] ?? 1;

  const [lesson, setLesson] = useState(courseProgress);
  const [saved, setSaved] = useState(false);
  const [timerOpen, setTimerOpen] = useState(false);
  const [deletingConfirm, setDeletingConfirm] = useState(false);
  const [detailLesson, setDetailLesson] = useState<Lesson | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [logLesson, setLogLesson] = useState<{ id: number; title: string } | null>(null);
  const saveTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // sync when student or course changes
  useEffect(() => {
    setLesson(student.progress?.[activeCourse] ?? 1);
  }, [student.id, activeCourse]);

  const stage = activeCourse === "roblox" ? getStageForLesson(lesson) : 1;
  const color = activeCourse === "roblox" ? STAGE_COLOR(stage) : courseMeta.color;
  const sm = STAGE_META[stage];
  const pct = progressPercent(lesson, maxLesson);

  const lessonData = courseMeta.lessons.find(l => l.id === lesson);
  const currentLog = lessonData
    ? getLessonLog(student, activeCourse, lessonData.id)
    : undefined;

  function handleSlider(val: number) {
    setLesson(val);
    if (saveTimeout.current) clearTimeout(saveTimeout.current);
    saveTimeout.current = setTimeout(() => {
      const updated = updateCourseProgress(student.id, activeCourse, val);
      if (updated) { onUpdate(updated); flashSaved(); }
    }, 400);
  }

  function flashSaved() {
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  }

  function stepLesson(delta: number) {
    const next = Math.max(1, Math.min(maxLesson, lesson + delta));
    setLesson(next);
    const updated = updateCourseProgress(student.id, activeCourse, next);
    if (updated) { onUpdate(updated); flashSaved(); }
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

      {/* ── Top bar ── */}
      <div style={{
        background: "#161B22", border: "1px solid #30363D",
        borderRadius: 18, padding: "16px 20px",
        display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap",
      }}>
        <div style={{
          width: 48, height: 48, borderRadius: 14,
          background: `${STAGE_COLOR(getStageForLesson(student.currentLesson))}20`,
          border: `2px solid ${STAGE_COLOR(getStageForLesson(student.currentLesson))}50`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 24, flexShrink: 0,
        }}>
          {PROJECT_EMOJI[student.projectType]}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: "'Fredoka One',cursive", fontSize: 22, color: "#F0F6FC", lineHeight: 1 }}>
            {student.name}
          </div>
          <div style={{ fontSize: 12, color: "#8B949E", marginTop: 3, fontWeight: 600 }}>
            {student.age} років · {student.projectType}
            {student.notes && <span style={{ marginLeft: 8, color: "#5B636D" }}>· {student.notes}</span>}
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          {saved && (
            <span style={{
              background: "rgba(0,208,132,0.15)", border: "1px solid rgba(0,208,132,0.4)",
              color: "#00D084", borderRadius: 20, padding: "4px 14px",
              fontSize: 12, fontWeight: 800,
            }}>✓ Збережено</span>
          )}
          <button onClick={() => setTimerOpen(o => !o)} style={{
            background: timerOpen ? "rgba(255,107,53,0.15)" : "transparent",
            border: `2px solid ${timerOpen ? "#FF6B35" : "#30363D"}`,
            color: timerOpen ? "#FF6B35" : "#8B949E",
            borderRadius: 10, padding: "7px 12px",
            fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: 12, cursor: "pointer",
            transition: "all 0.15s", whiteSpace: "nowrap",
          }}>⏱ Таймер</button>
          <button onClick={() => setEditOpen(true)} style={{
            background: "transparent", border: "2px solid #30363D",
            color: "#8B949E", borderRadius: 10, padding: "7px 12px",
            fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: 12, cursor: "pointer",
          }}>✏️ Редагувати</button>
          <button
            onClick={() => setDeletingConfirm(true)}
            style={{
              background: "transparent", border: "2px solid #30363D",
              color: "#8B949E", borderRadius: 10, padding: "7px 12px",
              fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: 12, cursor: "pointer",
            }}
          >🗑️</button>
        </div>
      </div>

      {/* ── Lesson Timer panel ── */}
      {timerOpen && <LessonTimer />}

      {/* ── Course Tabs ── */}
      <div style={{
        background: "#161B22", border: "1px solid #30363D",
        borderRadius: 14, padding: 6,
        display: "flex", gap: 6,
      }}>
        {(Object.keys(COURSE_META) as CourseKey[]).map(key => {
          const m = COURSE_META[key];
          const active = activeCourse === key;
          const prog = student.progress?.[key] ?? 1;
          const max = COURSE_MAX[key];
          const pctCourse = progressPercent(prog, max);
          return (
            <button key={key} onClick={() => setActiveCourse(key)} style={{
              flex: 1, padding: "8px 6px",
              background: active ? `${m.color}20` : "transparent",
              border: `2px solid ${active ? m.color : "transparent"}`,
              borderRadius: 10, cursor: "pointer", transition: "all 0.15s",
              textAlign: "center",
            }}>
              <div style={{ fontSize: 18, marginBottom: 2 }}>{m.emoji}</div>
              <div style={{ fontFamily: "'Fredoka One',cursive", fontSize: 12, color: active ? m.color : "#8B949E", lineHeight: 1 }}>
                {m.label.split(" ")[0]}
              </div>
              <div style={{ fontSize: 10, color: active ? m.color : "#5B636D", fontWeight: 700, marginTop: 2 }}>
                Ур. {prog}/{max} · {pctCourse}%
              </div>
            </button>
          );
        })}
      </div>

      {/* ── Lesson card ── */}
      <div style={{
        background: "#161B22", border: `2px solid ${color}40`,
        borderRadius: 18, padding: "20px 24px",
        boxShadow: `0 0 30px ${color}10`,
      }}>
        {/* Current lesson display */}
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 12,
            background: `${color}15`, border: `2px solid ${color}40`,
            borderRadius: 20, padding: "8px 24px", marginBottom: 12,
          }}>
            <span style={{ fontSize: 24 }}>
              {activeCourse === "roblox" ? sm.emoji : courseMeta.emoji}
            </span>
            <div>
              <div style={{ fontFamily: "'Fredoka One',cursive", fontSize: 28, color, lineHeight: 1 }}>
                Урок {lesson}
              </div>
              <div style={{ fontSize: 11, color: "#8B949E", fontWeight: 700 }}>
                {activeCourse === "roblox" ? `Етап ${stage} · ${sm.name}` : courseMeta.label}
              </div>
            </div>
            <div style={{
              background: color, color: "#0D1117",
              borderRadius: 10, padding: "3px 12px",
              fontFamily: "'Fredoka One',cursive", fontSize: 16,
            }}>
              {pct}%
            </div>
          </div>

          {lessonData && (
            <div style={{
              background: "#0D1117", border: "1px solid #30363D",
              borderRadius: 14, padding: "12px 18px",
              textAlign: "left", maxWidth: 580, margin: "0 auto",
            }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, marginBottom: 6 }}>
                <div style={{ fontFamily: "'Fredoka One',cursive", fontSize: 16, color: "#F0F6FC", lineHeight: 1.2, flex: 1 }}>
                  {lessonData.title}
                </div>
                {/* Оцінка-бейдж */}
                {currentLog ? (
                  <div style={{
                    background: `${GRADE_META[currentLog.grade].color}20`,
                    border: `2px solid ${GRADE_META[currentLog.grade].color}50`,
                    borderRadius: 10, padding: "4px 10px",
                    display: "flex", alignItems: "center", gap: 5, flexShrink: 0,
                  }}>
                    <span style={{ fontSize: 16 }}>{GRADE_META[currentLog.grade].emoji}</span>
                    <span style={{ fontSize: 11, color: GRADE_META[currentLog.grade].color, fontWeight: 800 }}>
                      {currentLog.grade}/5
                    </span>
                  </div>
                ) : null}
              </div>
              <div style={{ fontSize: 12, color: "#8B949E", lineHeight: 1.5, marginBottom: 10 }}>
                {lessonData.subtitle}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 10 }}>
                {lessonData.tech.map(t => (
                  <span key={t} style={{
                    background: `${color}18`, border: `1px solid ${color}40`,
                    color, borderRadius: 6, padding: "2px 8px",
                    fontSize: 10, fontWeight: 800,
                  }}>{t}</span>
                ))}
              </div>

              {/* Нотатка з журналу */}
              {currentLog?.note && (
                <div style={{
                  background: `${GRADE_META[currentLog.grade].color}10`,
                  border: `1px solid ${GRADE_META[currentLog.grade].color}30`,
                  borderRadius: 8, padding: "8px 12px", marginBottom: 10,
                  fontSize: 12, color: "#8B949E", fontStyle: "italic",
                }}>
                  💬 {currentLog.note}
                </div>
              )}

              <div style={{ display: "flex", gap: 8 }}>
                {/* Журнал */}
                <button
                  onClick={() => setLogLesson({ id: lessonData.id, title: lessonData.title })}
                  style={{
                    flex: 1, background: currentLog ? `${GRADE_META[currentLog.grade].color}18` : "#161B22",
                    border: `2px solid ${currentLog ? GRADE_META[currentLog.grade].color + "60" : "#30363D"}`,
                    color: currentLog ? GRADE_META[currentLog.grade].color : "#8B949E",
                    borderRadius: 10, padding: "8px 0",
                    fontFamily: "'Fredoka One',cursive", fontSize: 13,
                    cursor: "pointer", transition: "all 0.15s",
                  }}
                >
                  {currentLog ? `${GRADE_META[currentLog.grade].emoji} Змінити оцінку` : "📝 Оцінити урок"}
                </button>
                {/* Методичний план */}
                {lessonData.detail && (
                  <button
                    onClick={() => setDetailLesson(lessonData)}
                    style={{
                      flex: 2, background: `${color}15`,
                      border: `2px solid ${color}50`, color,
                      borderRadius: 10, padding: "8px 0",
                      fontFamily: "'Fredoka One',cursive", fontSize: 13,
                      cursor: "pointer", transition: "all 0.15s",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = `${color}25`)}
                    onMouseLeave={e => (e.currentTarget.style.background = `${color}15`)}
                  >
                    📋 Методичний план →
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Slider */}
        <div style={{ padding: "0 4px" }}>
          <style>{`
            .lesson-slider {
              -webkit-appearance: none; appearance: none;
              width: 100%; height: 10px; border-radius: 10px;
              background: linear-gradient(to right, ${color} ${pct}%, #30363D ${pct}%);
              outline: none; cursor: pointer; transition: background 0.1s;
            }
            .lesson-slider::-webkit-slider-thumb {
              -webkit-appearance: none; appearance: none;
              width: 28px; height: 28px; border-radius: 50%;
              background: ${color}; cursor: pointer;
              box-shadow: 0 0 0 4px ${color}30, 0 0 16px ${color}60;
              transition: transform 0.15s, box-shadow 0.15s;
            }
            .lesson-slider::-webkit-slider-thumb:hover {
              transform: scale(1.2);
              box-shadow: 0 0 0 6px ${color}30, 0 0 24px ${color}80;
            }
            .lesson-slider::-moz-range-thumb {
              width: 28px; height: 28px; border-radius: 50%;
              background: ${color}; cursor: pointer; border: none;
              box-shadow: 0 0 16px ${color}60;
            }
            @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
          `}</style>

          <input
            type="range" min={1} max={maxLesson} value={lesson}
            onChange={e => handleSlider(Number(e.target.value))}
            className="lesson-slider"
          />

          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
            <span style={{ fontSize: 10, color: "#5B636D", fontWeight: 800 }}>1</span>
            <span style={{ fontSize: 10, color: "#5B636D", fontWeight: 800 }}>{maxLesson}</span>
          </div>
        </div>

        {/* Step buttons */}
        <div style={{ display: "flex", gap: 8, marginTop: 16, justifyContent: "center", alignItems: "center" }}>
          {[-5, -1].map(d => (
            <button key={d} onClick={() => stepLesson(d)} style={{
              background: "#0D1117", border: "2px solid #30363D", color: "#8B949E",
              borderRadius: 10, padding: "8px 14px",
              fontFamily: "'Fredoka One',cursive", fontSize: 15, cursor: "pointer",
              transition: "all 0.15s", minWidth: 44, textAlign: "center",
            }}>{d}</button>
          ))}
          <div style={{
            background: "#0D1117", border: `2px solid ${color}50`,
            borderRadius: 12, padding: "8px 20px",
            fontFamily: "'Fredoka One',cursive", fontSize: 20, color,
            minWidth: 70, textAlign: "center",
          }}>
            {lesson}
          </div>
          {[1, 5].map(d => (
            <button key={d} onClick={() => stepLesson(d)} style={{
              background: `${color}15`, border: `2px solid ${color}40`, color,
              borderRadius: 10, padding: "8px 14px",
              fontFamily: "'Fredoka One',cursive", fontSize: 15, cursor: "pointer",
              transition: "all 0.15s", minWidth: 44, textAlign: "center",
            }}>+{d}</button>
          ))}
        </div>
      </div>

      {/* ── Mini log history ── */}
      {student.lessonLog.filter(e => e.course === activeCourse).length > 0 && (
        <div style={{
          background: "#161B22", border: "1px solid #30363D",
          borderRadius: 14, padding: "14px 18px",
        }}>
          <div style={{ fontSize: 12, color: "#8B949E", fontWeight: 800, marginBottom: 10 }}>
            📚 ОСТАННІ ОЦІНКИ — {COURSE_META[activeCourse].label}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {student.lessonLog
              .filter(e => e.course === activeCourse)
              .sort((a, b) => b.date - a.date)
              .slice(0, 5)
              .map(e => {
                const m = GRADE_META[e.grade];
                const ld = courseMeta.lessons.find(l => l.id === e.lessonId);
                return (
                  <div key={`${e.course}-${e.lessonId}`} style={{
                    display: "flex", alignItems: "center", gap: 10,
                    background: "#0D1117", borderRadius: 8, padding: "7px 12px",
                  }}>
                    <span style={{ fontSize: 18 }}>{m.emoji}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12, color: "#F0F6FC", fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        Ур. {e.lessonId} · {ld?.title ?? "—"}
                      </div>
                      {e.note && (
                        <div style={{ fontSize: 11, color: "#8B949E", marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                          {e.note}
                        </div>
                      )}
                    </div>
                    <span style={{ fontSize: 11, color: m.color, fontWeight: 800, flexShrink: 0 }}>
                      {m.label}
                    </span>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* Delete confirm */}
      {deletingConfirm && (
        <div style={{
          background: "rgba(255,80,80,0.08)", border: "2px solid rgba(255,80,80,0.35)",
          borderRadius: 16, padding: "14px 18px",
          display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap",
        }}>
          <span style={{ color: "#ff6b6b", fontWeight: 700, flex: 1 }}>
            🗑️ Видалити <strong>{student.name}</strong>? Незворотньо.
          </span>
          <button onClick={() => setDeletingConfirm(false)} style={{
            background: "transparent", border: "2px solid #30363D", color: "#8B949E",
            borderRadius: 10, padding: "7px 16px",
            fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: 13, cursor: "pointer",
          }}>Скасувати</button>
          <button onClick={() => { deleteStudent(student.id); onDelete(); }} style={{
            background: "rgba(255,80,80,0.15)", border: "2px solid rgba(255,80,80,0.5)",
            color: "#ff6b6b", borderRadius: 10, padding: "7px 16px",
            fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: 13, cursor: "pointer",
          }}>Видалити</button>
        </div>
      )}

      {/* Modals */}
      {detailLesson && <LessonView lesson={detailLesson} onClose={() => setDetailLesson(null)} />}
      {editOpen && (
        <EditModal student={student} onClose={() => setEditOpen(false)} onSave={s => { onUpdate(s); }} />
      )}
      {logLesson && (
        <LessonLogModal
          student={student}
          course={activeCourse}
          lessonId={logLesson.id}
          lessonTitle={logLesson.title}
          onClose={() => setLogLesson(null)}
          onSave={s => { onUpdate(s); }}
        />
      )}
    </div>
  );
}

// ─── Empty state ──────────────────────────────────────────────────────────────

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 400, gap: 16, textAlign: "center", padding: 40 }}>
      <div style={{ fontSize: 64 }}>👆</div>
      <div style={{ fontFamily: "'Fredoka One',cursive", fontSize: 26, color: "#F0F6FC" }}>
        Обери учня зліва
      </div>
      <p style={{ color: "#8B949E", fontSize: 15, maxWidth: 320, lineHeight: 1.6 }}>
        Вибери учня з панелі, щоб керувати його прогресом, або додай нового
      </p>
      <button onClick={onAdd} style={{
        background: "#00D084", border: "none", color: "#0D1117",
        borderRadius: 14, padding: "12px 28px",
        fontFamily: "'Fredoka One',cursive", fontSize: 17,
        cursor: "pointer", boxShadow: "0 0 24px rgba(0,208,132,0.35)", marginTop: 8,
      }}>➕ Додати першого учня</button>
    </div>
  );
}

// ─── Dashboard Page ───────────────────────────────────────────────────────────

export default function Dashboard() {
  const [students, setStudents] = useState<Student[]>([]);
  const [selected, setSelected] = useState<Student | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const reload = useCallback(() => {
    const all = getStudents();
    setStudents(all);
    setSelected(prev => prev ? (all.find(s => s.id === prev.id) ?? null) : null);
  }, []);

  useEffect(() => { reload(); }, [reload]);

  // Auto-collapse sidebar on mobile
  useEffect(() => {
    const check = () => { if (window.innerWidth < 768) setSidebarOpen(false); };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const filtered = students.filter(s =>
    !search.trim() || s.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalStudents = students.length;
  const avgLesson = totalStudents
    ? Math.round(students.reduce((sum, s) => sum + s.currentLesson, 0) / totalStudents)
    : 0;
  const finished = students.filter(s => s.currentLesson >= 72).length;
  const totalLogs = students.reduce((sum, s) => sum + s.lessonLog.length, 0);

  return (
    <div style={{
      height: "100vh", display: "flex", flexDirection: "column",
      background: "#0D1117", fontFamily: "'Nunito',sans-serif", overflow: "hidden",
    }}>
      {/* ── Top nav ── */}
      <header style={{
        background: "#161B22", borderBottom: "1px solid #30363D",
        padding: "0 16px", flexShrink: 0, zIndex: 10,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, height: 56, flexWrap: "wrap" }}>
          <button
            onClick={() => setSidebarOpen(o => !o)}
            style={{
              background: "transparent", border: "2px solid #30363D",
              color: "#8B949E", borderRadius: 9, padding: "6px 10px",
              cursor: "pointer", fontSize: 14, lineHeight: 1, flexShrink: 0,
            }}
          >{sidebarOpen ? "◀" : "▶"}</button>

          <a href="/" style={{ textDecoration: "none", flexShrink: 0 }}>
            <span style={{ fontFamily: "'Fredoka One',cursive", fontSize: 18, color: "#F0F6FC" }}>
              🎮 TeachKit
            </span>
          </a>

          <div style={{
            background: "#00D08418", border: "1px solid #00D08440",
            borderRadius: 8, padding: "3px 10px", flexShrink: 0,
          }}>
            <span style={{ color: "#00D084", fontSize: 11, fontWeight: 800 }}>DASHBOARD</span>
          </div>

          <div style={{ flex: 1 }} />

          {/* Stats */}
          <div className="dash-stats" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {[
              { label: "Учнів", value: totalStudents, color: "#00D084" },
              { label: "Сер. урок", value: avgLesson || "—", color: "#4ECDC4" },
              { label: "Оцінок", value: totalLogs, color: "#A855F7" },
              { label: "Фінішували", value: finished, color: "#F59E0B" },
            ].map(s => (
              <div key={s.label} style={{
                background: "#0D1117", border: "1px solid #30363D",
                borderRadius: 10, padding: "4px 12px",
                display: "flex", alignItems: "center", gap: 6,
              }}>
                <span style={{ fontFamily: "'Fredoka One',cursive", fontSize: 16, color: s.color }}>{s.value}</span>
                <span style={{ fontSize: 10, color: "#8B949E", fontWeight: 700 }}>{s.label}</span>
              </div>
            ))}
          </div>

          <button
            onClick={() => setShowAdd(true)}
            style={{
              background: "#00D084", border: "none", color: "#0D1117",
              borderRadius: 12, padding: "7px 18px",
              fontFamily: "'Fredoka One',cursive", fontSize: 14,
              cursor: "pointer", flexShrink: 0,
            }}
          >➕ Учень</button>

          <a href="/students" style={{ textDecoration: "none", flexShrink: 0 }}>
            <button style={{
              background: "transparent", border: "2px solid #30363D",
              color: "#8B949E", borderRadius: 12, padding: "6px 14px",
              fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: 12, cursor: "pointer",
            }}>Учні →</button>
          </a>
        </div>
      </header>

      {/* ── Body ── */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>

        {/* ── Sidebar ── */}
        <aside className={`dash-sidebar${sidebarOpen ? "" : " dash-sidebar-closed"}`} style={{
          width: sidebarOpen ? 264 : 0,
          flexShrink: 0,
          background: "#161B22",
          borderRight: "1px solid #30363D",
          display: "flex", flexDirection: "column",
          overflow: "hidden",
          transition: "width 0.25s ease",
        }}>
          <div style={{ padding: "12px 12px 0", flexShrink: 0 }}>
            <div style={{ position: "relative", marginBottom: 12 }}>
              <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", fontSize: 13, color: "#8B949E" }}>🔍</span>
              <input
                value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Пошук..."
                style={{ ...inputSt, paddingLeft: 30, fontSize: 13 }}
              />
            </div>
            <div style={{ fontSize: 11, color: "#5B636D", fontWeight: 800, marginBottom: 8, paddingLeft: 2 }}>
              {filtered.length} УЧНІВ
            </div>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: "0 12px 12px" }}>
            {filtered.length === 0 && (
              <div style={{ textAlign: "center", padding: "28px 0", color: "#5B636D", fontSize: 13 }}>
                {students.length === 0 ? "Немає учнів" : "Не знайдено"}
              </div>
            )}
            {filtered.map(s => (
              <SidebarCard
                key={s.id} student={s}
                isActive={selected?.id === s.id}
                onClick={() => setSelected(s)}
              />
            ))}
          </div>
        </aside>

        {/* ── Main ── */}
        <main className="dash-main" style={{
          flex: 1, overflowY: "auto", padding: 16,
          display: "flex", flexDirection: "column",
        }}>
          {selected ? (
            <MainPanel
              student={selected}
              onUpdate={updated => {
                setStudents(prev => prev.map(s => s.id === updated.id ? updated : s));
                setSelected(updated);
              }}
              onDelete={() => { reload(); setSelected(null); }}
            />
          ) : (
            <EmptyState onAdd={() => setShowAdd(true)} />
          )}
        </main>
      </div>

      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="dash-mobile-backdrop"
          onClick={() => setSidebarOpen(false)}
          style={{
            display: "none", // shown via CSS on mobile
            position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)",
            zIndex: 99,
          }}
        />
      )}

      {showAdd && (
        <AddModal
          onClose={() => setShowAdd(false)}
          onAdd={s => { reload(); setSelected(s); setShowAdd(false); }}
        />
      )}
    </div>
  );
}
