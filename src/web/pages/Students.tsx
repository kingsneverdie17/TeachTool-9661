import { useState, useEffect, useCallback } from "react";
import {
  Student, ProjectType,
  getStudents, createStudent, updateProgress, updateStudent, deleteStudent,
  getStageForLesson, progressPercent,
  PROJECT_TYPES, STAGE_META, curriculum,
} from "../lib/storage";

// ─── Small helpers ────────────────────────────────────────────────────────────

const S_COLOR = (s: 1|2|3|4) => STAGE_META[s].color;

function Badge({ text, color }: { text: string; color: string }) {
  return (
    <span style={{
      background: `${color}20`, border: `1px solid ${color}50`,
      color, borderRadius: 8, padding: "2px 10px",
      fontSize: 11, fontWeight: 800, whiteSpace: "nowrap",
    }}>{text}</span>
  );
}

function ProgressBar({ lesson, color }: { lesson: number; color: string }) {
  const pct = progressPercent(lesson);
  return (
    <div style={{ position: "relative" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <span style={{ fontSize: 11, color: "#8B949E", fontWeight: 700 }}>Урок {lesson} / 72</span>
        <span style={{ fontSize: 11, color, fontWeight: 800 }}>{pct}%</span>
      </div>
      <div style={{ height: 8, background: "#30363D", borderRadius: 8, overflow: "hidden" }}>
        <div style={{
          height: "100%", width: `${pct}%`, background: color,
          borderRadius: 8, transition: "width 0.4s ease",
          boxShadow: `0 0 8px ${color}60`,
        }} />
      </div>
    </div>
  );
}

// ─── Add Student Modal ────────────────────────────────────────────────────────

function AddModal({ onClose, onAdd }: { onClose: () => void; onAdd: (s: Student) => void }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("10");
  const [projectType, setProjectType] = useState<ProjectType>("Obby");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  function submit() {
    setError("");
    try {
      const s = createStudent(name, Number(age), projectType, notes || undefined);
      onAdd(s);
    } catch (e: any) {
      setError(e.message);
    }
  }

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 100,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#161B22", border: "2px solid #30363D", borderRadius: 20,
        padding: 32, width: "100%", maxWidth: 460,
        boxShadow: "0 0 60px rgba(0,208,132,0.15)",
      }}>
        <h2 style={{ fontFamily: "'Fredoka One',cursive", fontSize: 26, color: "#F0F6FC", marginBottom: 24 }}>
          ➕ Новий учень
        </h2>

        {[
          { label: "Ім'я учня", el: (
            <input value={name} onChange={e => setName(e.target.value)}
              placeholder="Наприклад: Максим"
              style={inputStyle} />
          )},
          { label: "Вік", el: (
            <input type="number" min={5} max={18} value={age}
              onChange={e => setAge(e.target.value)}
              style={inputStyle} />
          )},
          { label: "Тип гри", el: (
            <select value={projectType}
              onChange={e => setProjectType(e.target.value as ProjectType)}
              style={inputStyle}>
              {PROJECT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          )},
          { label: "Нотатки (необов'язково)", el: (
            <textarea value={notes} onChange={e => setNotes(e.target.value)}
              placeholder="Особливості, побажання..."
              rows={3} style={{ ...inputStyle, resize: "none", lineHeight: 1.5 }} />
          )},
        ].map(({ label, el }) => (
          <div key={label} style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 12, color: "#8B949E", fontWeight: 800, marginBottom: 6 }}>{label}</label>
            {el}
          </div>
        ))}

        {error && (
          <div style={{ background: "rgba(255,80,80,0.1)", border: "1px solid rgba(255,80,80,0.3)",
            borderRadius: 10, padding: "10px 14px", color: "#ff6b6b", fontSize: 13, marginBottom: 16 }}>
            ⚠️ {error}
          </div>
        )}

        <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
          <button onClick={onClose} style={btnSecondary}>Скасувати</button>
          <button onClick={submit} style={btnPrimary}>✅ Додати учня</button>
        </div>
      </div>
    </div>
  );
}

// ─── Edit Progress Modal ──────────────────────────────────────────────────────

function EditModal({ student, onClose, onSave }: {
  student: Student; onClose: () => void; onSave: (s: Student) => void;
}) {
  const [lesson, setLesson] = useState(student.currentLesson);
  const [name, setName] = useState(student.name);
  const [notes, setNotes] = useState(student.notes ?? "");

  const stage = getStageForLesson(lesson);
  const color = S_COLOR(stage);

  function save() {
    let s = updateStudent(student.id, { name, notes: notes || undefined });
    if (s) s = updateProgress(student.id, lesson) ?? s;
    if (s) onSave(s);
  }

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 100,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#161B22", border: `2px solid ${color}50`, borderRadius: 20,
        padding: 32, width: "100%", maxWidth: 500,
        boxShadow: `0 0 60px ${color}25`,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <span style={{ fontSize: 32 }}>{STAGE_META[stage].emoji}</span>
          <div>
            <h2 style={{ fontFamily: "'Fredoka One',cursive", fontSize: 22, color: "#F0F6FC", lineHeight: 1 }}>
              Редагувати: {student.name}
            </h2>
            <span style={{ fontSize: 13, color: "#8B949E" }}>
              {student.projectType} · {student.age} р.
            </span>
          </div>
        </div>

        {/* Name */}
        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Ім'я учня</label>
          <input value={name} onChange={e => setName(e.target.value)} style={inputStyle} />
        </div>

        {/* Lesson slider */}
        <div style={{ marginBottom: 20 }}>
          <label style={labelStyle}>
            Поточний урок —
            <span style={{ color, fontWeight: 800 }}> {lesson}</span>
            <span style={{ color: "#8B949E" }}> ({curriculum[lesson - 1].title})</span>
          </label>
          <input
            type="range" min={1} max={72} value={lesson}
            onChange={e => setLesson(Number(e.target.value))}
            style={{ width: "100%", accentColor: color, marginBottom: 10 }}
          />
          <ProgressBar lesson={lesson} color={color} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
            {([1,2,3,4] as const).map(st => (
              <button key={st}
                onClick={() => setLesson(st === 1 ? 1 : st === 2 ? 19 : st === 3 ? 37 : 55)}
                style={{
                  background: stage === st ? S_COLOR(st) : "transparent",
                  border: `1px solid ${S_COLOR(st)}`,
                  color: stage === st ? "#0D1117" : S_COLOR(st),
                  borderRadius: 8, padding: "4px 10px",
                  fontSize: 11, fontWeight: 800, cursor: "pointer",
                }}>
                {STAGE_META[st].emoji} {STAGE_META[st].name.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div style={{ marginBottom: 20 }}>
          <label style={labelStyle}>Нотатки</label>
          <textarea value={notes} onChange={e => setNotes(e.target.value)}
            rows={3} style={{ ...inputStyle, resize: "none", lineHeight: 1.5 }}
            placeholder="Коментарі до учня..." />
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          <button onClick={onClose} style={btnSecondary}>Скасувати</button>
          <button onClick={save} style={{ ...btnPrimary, background: color, borderColor: color }}>
            💾 Зберегти
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Delete Confirm ───────────────────────────────────────────────────────────

function DeleteConfirm({ name, onCancel, onConfirm }: {
  name: string; onCancel: () => void; onConfirm: () => void;
}) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 100,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
    }} onClick={onCancel}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#161B22", border: "2px solid rgba(255,80,80,0.4)", borderRadius: 20,
        padding: 32, width: "100%", maxWidth: 380, textAlign: "center",
      }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>🗑️</div>
        <h3 style={{ fontFamily: "'Fredoka One',cursive", fontSize: 22, color: "#F0F6FC", marginBottom: 8 }}>
          Видалити учня?
        </h3>
        <p style={{ color: "#8B949E", fontSize: 14, marginBottom: 24 }}>
          <strong style={{ color: "#F0F6FC" }}>{name}</strong> та весь його прогрес будуть видалені назавжди.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button onClick={onCancel} style={btnSecondary}>Скасувати</button>
          <button onClick={onConfirm} style={{
            ...btnPrimary, background: "rgba(255,80,80,0.15)",
            border: "2px solid rgba(255,80,80,0.5)", color: "#ff6b6b",
          }}>Так, видалити</button>
        </div>
      </div>
    </div>
  );
}

// ─── Student Card ──────────────────────────────────────────────────────────────

function StudentCard({ student, onEdit, onDelete }: {
  student: Student;
  onEdit: (s: Student) => void;
  onDelete: (s: Student) => void;
}) {
  const stage = getStageForLesson(student.currentLesson);
  const color = S_COLOR(stage);
  const sm = STAGE_META[stage];

  return (
    <div style={{
      background: "#161B22",
      border: `2px solid #30363D`,
      borderRadius: 18,
      padding: "20px 22px",
      transition: "all 0.2s",
      display: "flex",
      flexDirection: "column",
      gap: 14,
    }}
    onMouseEnter={e => {
      (e.currentTarget as HTMLDivElement).style.borderColor = color;
      (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 20px ${color}30`;
    }}
    onMouseLeave={e => {
      (e.currentTarget as HTMLDivElement).style.borderColor = "#30363D";
      (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
    }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
        {/* Avatar */}
        <div style={{
          width: 46, height: 46, borderRadius: 14,
          background: `${color}20`, border: `2px solid ${color}40`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 22, flexShrink: 0,
        }}>
          {student.projectType === "Obby" ? "🏃" :
           student.projectType === "Simulator" ? "🌍" :
           student.projectType === "Tycoon" ? "🏭" :
           student.projectType === "FPS" ? "🔫" :
           student.projectType === "RPG" ? "⚔️" :
           student.projectType === "Racing" ? "🏎️" :
           student.projectType === "Platformer" ? "🕹️" : "🎮"}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontFamily: "'Fredoka One',cursive", fontSize: 18,
            color: "#F0F6FC", lineHeight: 1.1, marginBottom: 4,
          }}>{student.name}</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <Badge text={`${student.age} р.`} color="#8B949E" />
            <Badge text={student.projectType} color={color} />
          </div>
        </div>
      </div>

      {/* Stage badge */}
      <div style={{
        background: `${color}15`, border: `1px solid ${color}30`,
        borderRadius: 10, padding: "8px 12px",
        display: "flex", alignItems: "center", gap: 8,
      }}>
        <span style={{ fontSize: 18 }}>{sm.emoji}</span>
        <div>
          <div style={{ fontSize: 12, color, fontWeight: 800 }}>Етап {stage} · {sm.name}</div>
          <div style={{ fontSize: 12, color: "#8B949E", marginTop: 1 }}>
            {curriculum[student.currentLesson - 1].title}
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <ProgressBar lesson={student.currentLesson} color={color} />

      {/* Notes */}
      {student.notes && (
        <div style={{
          background: "#0D1117", borderRadius: 10, padding: "8px 12px",
          fontSize: 12, color: "#8B949E", lineHeight: 1.5,
        }}>
          📝 {student.notes}
        </div>
      )}

      {/* Actions */}
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => onEdit(student)} style={{
          flex: 1, background: `${color}15`,
          border: `1px solid ${color}40`, color,
          borderRadius: 10, padding: "8px 0",
          fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: 13,
          cursor: "pointer", transition: "all 0.15s",
        }}
        onMouseEnter={e => (e.currentTarget.style.background = `${color}25`)}
        onMouseLeave={e => (e.currentTarget.style.background = `${color}15`)}>
          ✏️ Редагувати
        </button>
        <button onClick={() => onDelete(student)} style={{
          background: "transparent",
          border: "1px solid #30363D", color: "#8B949E",
          borderRadius: 10, padding: "8px 14px",
          fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: 13,
          cursor: "pointer", transition: "all 0.15s",
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = "rgba(255,80,80,0.4)";
          e.currentTarget.style.color = "#ff6b6b";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = "#30363D";
          e.currentTarget.style.color = "#8B949E";
        }}>🗑️</button>
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [editTarget, setEditTarget] = useState<Student | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Student | null>(null);
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState<0|1|2|3|4>(0);
  const [sortBy, setSortBy] = useState<"name"|"progress"|"recent">("recent");

  const reload = useCallback(() => setStudents(getStudents()), []);
  useEffect(() => { reload(); }, [reload]);

  // Derived
  const filtered = students
    .filter(s => {
      if (stageFilter !== 0 && getStageForLesson(s.currentLesson) !== stageFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return s.name.toLowerCase().includes(q) || s.projectType.toLowerCase().includes(q);
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name, "uk");
      if (sortBy === "progress") return b.currentLesson - a.currentLesson;
      return b.createdAt - a.createdAt; // recent
    });

  // Stats
  const totalStudents = students.length;
  const avgLesson = totalStudents
    ? Math.round(students.reduce((s, c) => s + c.currentLesson, 0) / totalStudents)
    : 0;
  const stageCount = [1,2,3,4].map(st =>
    students.filter(s => getStageForLesson(s.currentLesson) === st).length
  );

  return (
    <div style={{ minHeight: "100vh", background: "#0D1117", fontFamily: "'Nunito',sans-serif" }}>

      {/* ── Header ── */}
      <div style={{
        background: "#161B22", borderBottom: "1px solid #30363D",
        padding: "0 24px",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "20px 0", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
          <a href="/" style={{ textDecoration: "none" }}>
            <div style={{ fontFamily: "'Fredoka One',cursive", fontSize: 20, color: "#8B949E", cursor: "pointer" }}>
              ← Навчальний план
            </div>
          </a>
          <div style={{ flex: 1 }} />
          <h1 style={{ fontFamily: "'Fredoka One',cursive", fontSize: 28, color: "#F0F6FC" }}>
            👥 Мої учні
          </h1>
          <div style={{ flex: 1 }} />
          <button onClick={() => setShowAdd(true)} style={{
            background: "#00D084", border: "none", color: "#0D1117",
            borderRadius: 12, padding: "10px 22px",
            fontFamily: "'Fredoka One',cursive", fontSize: 16,
            cursor: "pointer", boxShadow: "0 0 20px rgba(0,208,132,0.3)",
            transition: "all 0.15s",
          }}
          onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 0 30px rgba(0,208,132,0.5)")}
          onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 0 20px rgba(0,208,132,0.3)")}>
            ➕ Додати учня
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px" }}>

        {/* ── Stats row ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 14, marginBottom: 32 }}>
          {[
            { icon: "👥", value: totalStudents, label: "Всього учнів", color: "#00D084" },
            { icon: "📚", value: avgLesson || "—", label: "Середній урок", color: "#4ECDC4" },
            ...([1,2,3,4] as const).map(st => ({
              icon: STAGE_META[st].emoji,
              value: stageCount[st-1],
              label: STAGE_META[st].name.split(" ")[0],
              color: STAGE_META[st].color,
            })),
          ].map((stat, i) => (
            <div key={i} style={{
              background: "#161B22", border: "1px solid #30363D",
              borderRadius: 14, padding: "16px 18px",
              display: "flex", alignItems: "center", gap: 12,
            }}>
              <span style={{ fontSize: 26 }}>{stat.icon}</span>
              <div>
                <div style={{ fontFamily: "'Fredoka One',cursive", fontSize: 24, color: stat.color, lineHeight: 1 }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: 11, color: "#8B949E", fontWeight: 700, marginTop: 2 }}>
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Filters ── */}
        <div style={{
          background: "#161B22", border: "1px solid #30363D",
          borderRadius: 14, padding: "14px 18px",
          display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap",
          marginBottom: 28,
        }}>
          {/* Search */}
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#8B949E", fontSize: 13 }}>🔍</span>
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Пошук учня..."
              style={{ ...inputStyle, paddingLeft: 30, width: 180 }} />
          </div>

          {/* Stage filter */}
          <div style={{ display: "flex", gap: 6 }}>
            {([0,1,2,3,4] as const).map(st => (
              <button key={st} onClick={() => setStageFilter(st)} style={{
                background: stageFilter === st ? (st === 0 ? "#00D084" : STAGE_META[st as 1|2|3|4].color) : "transparent",
                border: `2px solid ${st === 0 ? (stageFilter===0 ? "#00D084" : "#30363D") : STAGE_META[st as 1|2|3|4].color}`,
                color: stageFilter === st ? "#0D1117" : "#8B949E",
                borderRadius: 10, padding: "5px 12px",
                fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: 12,
                cursor: "pointer", transition: "all 0.15s",
              }}>
                {st === 0 ? "Всі" : `${STAGE_META[st as 1|2|3|4].emoji} Етап ${st}`}
              </button>
            ))}
          </div>

          <div style={{ flex: 1 }} />

          {/* Sort */}
          <select value={sortBy} onChange={e => setSortBy(e.target.value as any)}
            style={{ ...inputStyle, width: "auto", paddingRight: 28 }}>
            <option value="recent">Нові спочатку</option>
            <option value="progress">За прогресом</option>
            <option value="name">За іменем</option>
          </select>

          <span style={{ fontSize: 13, color: "#8B949E", fontWeight: 700, whiteSpace: "nowrap" }}>
            {filtered.length} учнів
          </span>
        </div>

        {/* ── Empty state ── */}
        {students.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>👤</div>
            <div style={{ fontFamily: "'Fredoka One',cursive", fontSize: 28, color: "#F0F6FC", marginBottom: 8 }}>
              Ще немає учнів
            </div>
            <p style={{ color: "#8B949E", fontSize: 15, marginBottom: 24 }}>
              Додай першого учня, щоб почати відстежувати прогрес
            </p>
            <button onClick={() => setShowAdd(true)} style={{
              ...btnPrimary, fontSize: 16, padding: "12px 28px",
            }}>➕ Додати першого учня</button>
          </div>
        )}

        {students.length > 0 && filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 0", color: "#8B949E" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
            <div style={{ fontFamily: "'Fredoka One',cursive", fontSize: 22 }}>Нічого не знайдено</div>
          </div>
        )}

        {/* ── Grid ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
          gap: 18,
        }}>
          {filtered.map(s => (
            <StudentCard
              key={s.id}
              student={s}
              onEdit={setEditTarget}
              onDelete={setDeleteTarget}
            />
          ))}
        </div>
      </div>

      {/* ── Modals ── */}
      {showAdd && (
        <AddModal
          onClose={() => setShowAdd(false)}
          onAdd={() => { reload(); setShowAdd(false); }}
        />
      )}
      {editTarget && (
        <EditModal
          student={editTarget}
          onClose={() => setEditTarget(null)}
          onSave={() => { reload(); setEditTarget(null); }}
        />
      )}
      {deleteTarget && (
        <DeleteConfirm
          name={deleteTarget.name}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={() => {
            deleteStudent(deleteTarget.id);
            reload();
            setDeleteTarget(null);
          }}
        />
      )}
    </div>
  );
}

// ─── Shared styles ─────────────────────────────────────────────────────────────

const inputStyle: React.CSSProperties = {
  background: "#0D1117",
  border: "2px solid #30363D",
  borderRadius: 10,
  padding: "9px 14px",
  color: "#F0F6FC",
  fontFamily: "'Nunito',sans-serif",
  fontSize: 14,
  outline: "none",
  width: "100%",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: 12,
  color: "#8B949E",
  fontWeight: 800,
  marginBottom: 6,
};

const btnPrimary: React.CSSProperties = {
  flex: 1,
  background: "#00D084",
  border: "2px solid #00D084",
  color: "#0D1117",
  borderRadius: 12,
  padding: "10px 0",
  fontFamily: "'Fredoka One',cursive",
  fontSize: 15,
  cursor: "pointer",
  fontWeight: 900,
};

const btnSecondary: React.CSSProperties = {
  flex: 1,
  background: "transparent",
  border: "2px solid #30363D",
  color: "#8B949E",
  borderRadius: 12,
  padding: "10px 0",
  fontFamily: "'Nunito',sans-serif",
  fontSize: 14,
  cursor: "pointer",
  fontWeight: 800,
};
