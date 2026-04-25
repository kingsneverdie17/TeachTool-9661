import { useState, useMemo, useEffect } from "react";
import { lessons, stages, Lesson } from "../data/curriculum";
import { pythonLessons, pythonStages } from "../data/curriculum-python";
import { flaskLessons, flaskStages } from "../data/curriculum-flask";
import LessonView from "../components/LessonView";

type CourseKey = "roblox" | "python" | "flask";

const COURSE_META: Record<CourseKey, {
  label: string;
  emoji: string;
  color: string;
  lessons: Lesson[];
  stages: typeof stages;
  badge: string;
  totalLessons: number;
  ageRange: string;
}> = {
  roblox: {
    label: "Roblox Studio",
    emoji: "🎮",
    color: "#FF6B35",
    lessons,
    stages,
    badge: "72 УРОКИ · 8–12 РОКІВ",
    totalLessons: 72,
    ageRange: "8–12 років",
  },
  python: {
    label: "Python Core",
    emoji: "🐍",
    color: "#3B82F6",
    lessons: pythonLessons,
    stages: pythonStages,
    badge: "60 УРОКІВ · 10–14 РОКІВ",
    totalLessons: 60,
    ageRange: "10–14 років",
  },
  flask: {
    label: "Flask / Web",
    emoji: "🌐",
    color: "#EF4444",
    lessons: flaskLessons,
    stages: flaskStages,
    badge: "24 УРОКИ · 12–16 РОКІВ",
    totalLessons: 24,
    ageRange: "12–16 років",
  },
};

const STAGE_BG: Record<number, string> = {
  1: "rgba(255, 107, 53, 0.12)",
  2: "rgba(78, 205, 196, 0.12)",
  3: "rgba(168, 85, 247, 0.12)",
  4: "rgba(245, 158, 11, 0.12)",
};

const STAGE_BORDER: Record<number, string> = {
  1: "rgba(255, 107, 53, 0.35)",
  2: "rgba(78, 205, 196, 0.35)",
  3: "rgba(168, 85, 247, 0.35)",
  4: "rgba(245, 158, 11, 0.35)",
};

const STAGE_COLOR: Record<number, string> = {
  1: "#FF6B35",
  2: "#4ECDC4",
  3: "#A855F7",
  4: "#F59E0B",
};

const STAGE_GLOW: Record<number, string> = {
  1: "0 0 20px rgba(255, 107, 53, 0.4)",
  2: "0 0 20px rgba(78, 205, 196, 0.4)",
  3: "0 0 20px rgba(168, 85, 247, 0.4)",
  4: "0 0 20px rgba(245, 158, 11, 0.4)",
};

function StarRating({ count }: { count: number }) {
  return (
    <div style={{ display: "flex", gap: 2 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} style={{ fontSize: 12, opacity: i <= count ? 1 : 0.2 }}>⭐</span>
      ))}
    </div>
  );
}

function TechTag({ tag, stageColor }: { tag: string; stageColor: string }) {
  return (
    <span
      style={{
        background: `${stageColor}18`,
        border: `1px solid ${stageColor}40`,
        color: stageColor,
        borderRadius: 6,
        padding: "2px 8px",
        fontSize: 11,
        fontFamily: "'Nunito', sans-serif",
        fontWeight: 700,
        whiteSpace: "nowrap",
      }}
    >
      {tag}
    </span>
  );
}

export default function Home() {
  // ── URL sync: read params on mount ──
  const _initParams = () => {
    const p = new URLSearchParams(window.location.search);
    const c = p.get("course") as CourseKey | null;
    const s = Number(p.get("stage") ?? "0");
    return {
      course: c && COURSE_META[c] ? c : "roblox" as CourseKey,
      stage: isFinite(s) ? s : 0,
    };
  };
  const _init = _initParams();

  const [activeCourse, setActiveCourse] = useState<CourseKey>(_init.course);
  const [activeStage, setActiveStage] = useState<number>(_init.stage);
  const [expandedLesson, setExpandedLesson] = useState<number | null>(null);
  const [detailLesson, setDetailLesson] = useState<Lesson | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // ── URL sync: write params on change ──
  useEffect(() => {
    const url = activeStage > 0
      ? `?course=${activeCourse}&stage=${activeStage}`
      : `?course=${activeCourse}`;
    history.replaceState(null, "", url);
  }, [activeCourse, activeStage]);

  const course = COURSE_META[activeCourse];

  const codeMatchIds = useMemo(() => {
    if (!searchQuery.trim()) return new Set<number>();
    const q = searchQuery.toLowerCase();
    const ids = new Set<number>();
    course.lessons.forEach(l => {
      const inMeta = l.title.toLowerCase().includes(q) || l.subtitle.toLowerCase().includes(q) || l.tech.some(t => t.toLowerCase().includes(q));
      const inCode = (l.detail?.luaScript ?? "").toLowerCase().includes(q) || ((l.detail as any)?.pythonScript ?? "").toLowerCase().includes(q);
      if (!inMeta && inCode) ids.add(l.id);
    });
    return ids;
  }, [activeCourse, searchQuery]);

  const filtered = useMemo(() => {
    let result = course.lessons;
    if (activeStage !== 0) result = result.filter((l) => l.stage === activeStage);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.subtitle.toLowerCase().includes(q) ||
          l.tech.some((t) => t.toLowerCase().includes(q)) ||
          (l.detail?.luaScript ?? "").toLowerCase().includes(q) ||
          ((l.detail as any)?.pythonScript ?? "").toLowerCase().includes(q)
      );
    }
    return result;
  }, [activeCourse, activeStage, searchQuery]);

  const progress = useMemo(() => {
    const byStage: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0 };
    course.lessons.forEach((l) => byStage[l.stage]++);
    return byStage;
  }, [activeCourse]);

  return (
    <div style={{ minHeight: "100vh", background: "#0D1117", fontFamily: "'Nunito', sans-serif" }}>
      {/* ── HERO ────────────────────────────────────────── */}
      <div
        className="pixel-bg"
        style={{
          position: "relative",
          overflow: "hidden",
          paddingBottom: 60,
        }}
      >
        {/* gradient blobs */}
        <div style={{ position: "absolute", top: -80, left: -80, width: 400, height: 400, background: "radial-gradient(circle, rgba(255,107,53,0.15) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: 0, right: -60, width: 350, height: 350, background: "radial-gradient(circle, rgba(168,85,247,0.12) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -40, left: "40%", width: 300, height: 300, background: "radial-gradient(circle, rgba(78,205,196,0.1) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />

        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 24px 0" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
            {/* ── COURSE SELECTOR ──────────────────────── */}
            <div className="course-selector" style={{ display: "flex", gap: 8, marginBottom: 28, background: "#161B22", borderRadius: 16, padding: 6, border: "1px solid #30363D" }}>
              {(Object.keys(COURSE_META) as CourseKey[]).map((key) => {
                const meta = COURSE_META[key];
                const active = activeCourse === key;
                return (
                  <button
                    key={key}
                    onClick={() => { setActiveCourse(key); setActiveStage(0); setExpandedLesson(null); setDetailLesson(null); setSearchQuery(""); }}
                    style={{
                      background: active ? meta.color : "transparent",
                      border: "none",
                      borderRadius: 10,
                      padding: "8px 18px",
                      color: active ? "#fff" : "#8B949E",
                      fontFamily: "'Fredoka One', cursive",
                      fontSize: 15,
                      cursor: "pointer",
                      transition: "all 0.2s",
                      fontWeight: 700,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {meta.emoji} {meta.label}
                  </button>
                );
              })}
            </div>

            {/* badge */}
            <div style={{ background: "rgba(0,208,132,0.12)", border: "1px solid rgba(0,208,132,0.35)", borderRadius: 20, padding: "6px 16px", marginBottom: 20 }}>
              <span style={{ color: "#00D084", fontSize: 13, fontWeight: 800, letterSpacing: 1 }}>PROJECT-BASED LEARNING · {course.badge}</span>
            </div>

            {/* floating character */}
            <div className="float-anim" style={{ fontSize: 80, marginBottom: 8, lineHeight: 1, filter: `drop-shadow(0 0 24px ${course.color}80)` }}>
              {course.emoji}
            </div>

            {/* title */}
            <h1
              className="font-display"
              style={{
                fontSize: "clamp(40px, 7vw, 72px)",
                lineHeight: 1.1,
                marginBottom: 16,
                background: `linear-gradient(135deg, ${course.color} 0%, #F59E0B 50%, #A855F7 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {course.label}
            </h1>
            <h2
              className="font-display"
              style={{ fontSize: "clamp(22px, 4vw, 40px)", color: "#F0F6FC", marginBottom: 20, lineHeight: 1.2 }}
            >
              Навчальний план курсу
            </h2>
            <p style={{ fontSize: 18, color: "#8B949E", maxWidth: 560, lineHeight: 1.7, marginBottom: 40 }}>
              {activeCourse === "roblox" && "Обери ідею власної гри на першому уроці — та розвивай її протягом усього курсу. Від порожньої сцени до опублікованої гри!"}
              {activeCourse === "python" && "Від першого print() до власного Telegram-бота. Навчаємось Python з аналогіями, міні-проєктами і справжнім кодом."}
              {activeCourse === "flask" && "Будуємо справжні веб-сайти на Python. Flask + база даних + HTML — твій перший сайт в інтернеті."}
            </p>

            {/* stats row */}
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap", justifyContent: "center", marginBottom: 48 }}>
              {[
                { icon: "📚", value: String(course.totalLessons), label: "уроки" },
                { icon: "🕐", value: "60хв", label: "тривалість" },
                { icon: "🎯", value: String(course.stages.length), label: "етапи" },
                { icon: "🚀", value: "1", label: activeCourse === "roblox" ? "твоя гра" : "твій проєкт" },
              ].map((s) => (
                <div
                  key={s.label}
                  style={{
                    background: "#161B22",
                    border: "1px solid #30363D",
                    borderRadius: 16,
                    padding: "16px 24px",
                    textAlign: "center",
                    minWidth: 100,
                  }}
                >
                  <div style={{ fontSize: 28, marginBottom: 4 }}>{s.icon}</div>
                  <div className="font-display" style={{ fontSize: 26, color: "#F0F6FC", lineHeight: 1 }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: "#8B949E", marginTop: 4, fontWeight: 600 }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* stage overview cards */}
            <div className="stage-cards-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, width: "100%", maxWidth: 960 }}>
              {course.stages.map((stage) => {
                const stageBg = activeStage === stage.id ? `${stage.color}20` : "#161B22";
                const stageGlow = activeStage === stage.id ? `0 0 20px ${stage.color}66` : "none";
                return (
                  <div
                    key={stage.id}
                    onClick={() => setActiveStage(activeStage === stage.id ? 0 : stage.id)}
                    style={{
                      background: stageBg,
                      border: `2px solid ${activeStage === stage.id ? stage.color : "#30363D"}`,
                      borderRadius: 16,
                      padding: "20px 18px",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                      boxShadow: stageGlow,
                      textAlign: "left",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                      <span style={{ fontSize: 28 }}>{stage.emoji}</span>
                      <div>
                        <div className="font-display" style={{ fontSize: 17, color: stage.color, lineHeight: 1 }}>{stage.name}</div>
                        <div style={{ fontSize: 12, color: "#8B949E", fontWeight: 600 }}>{stage.range}</div>
                      </div>
                    </div>
                    <p style={{ fontSize: 13, color: "#8B949E", lineHeight: 1.5 }}>{stage.description}</p>
                    <div style={{ marginTop: 10, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span style={{ fontSize: 12, color: stage.color, fontWeight: 700 }}>{progress[stage.id]} уроків</span>
                      {activeStage === stage.id && <span style={{ fontSize: 11, color: stage.color, fontWeight: 800 }}>● ОБРАНО</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ── FILTERS & SEARCH ─────────────────────────────── */}
      <div style={{ background: "#161B22", borderBottom: "1px solid #30363D", position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "14px 24px", display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          {/* filter pills */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button
              onClick={() => setActiveStage(0)}
              style={{
                background: activeStage === 0 ? "#00D084" : "transparent",
                border: `2px solid ${activeStage === 0 ? "#00D084" : "#30363D"}`,
                color: activeStage === 0 ? "#0D1117" : "#8B949E",
                borderRadius: 20,
                padding: "6px 16px",
                fontFamily: "'Nunito', sans-serif",
                fontWeight: 800,
                fontSize: 13,
                cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              Всі уроки
            </button>
            {course.stages.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveStage(activeStage === s.id ? 0 : s.id)}
                style={{
                  background: activeStage === s.id ? s.color : "transparent",
                  border: `2px solid ${activeStage === s.id ? s.color : "#30363D"}`,
                  color: activeStage === s.id ? "#0D1117" : "#8B949E",
                  borderRadius: 20,
                  padding: "6px 16px",
                  fontFamily: "'Nunito', sans-serif",
                  fontWeight: 800,
                  fontSize: 13,
                  cursor: "pointer",
                  transition: "all 0.15s",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span>{s.emoji}</span>
                <span>{s.name}</span>
              </button>
            ))}
          </div>

          {/* spacer */}
          <div style={{ flex: 1 }} />

          {/* search */}
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 14, color: "#8B949E" }}>🔍</span>
            <input
              type="text"
              placeholder="Пошук уроків..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                background: "#0D1117",
                border: "2px solid #30363D",
                borderRadius: 20,
                padding: "7px 16px 7px 34px",
                color: "#F0F6FC",
                fontFamily: "'Nunito', sans-serif",
                fontSize: 13,
                outline: "none",
                width: 200,
              }}
            />
          </div>

          {/* count */}
          <span style={{ color: "#8B949E", fontSize: 13, fontWeight: 700, whiteSpace: "nowrap" }}>
            {filtered.length} / {lessons.length} уроків
          </span>

          {/* nav links */}
          <a href="/students" style={{ textDecoration: "none" }}>
            <button style={{
              background: "rgba(0,208,132,0.1)",
              border: "2px solid rgba(0,208,132,0.35)",
              color: "#00D084",
              borderRadius: 20, padding: "6px 16px",
              fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: 13,
              cursor: "pointer", whiteSpace: "nowrap",
            }}>👥 Учні</button>
          </a>
          <a href="/dashboard" style={{ textDecoration: "none" }}>
            <button style={{
              background: "rgba(245,158,11,0.1)",
              border: "2px solid rgba(245,158,11,0.35)",
              color: "#F59E0B",
              borderRadius: 20, padding: "6px 16px",
              fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: 13,
              cursor: "pointer", whiteSpace: "nowrap",
            }}>🎛️ Dashboard</button>
          </a>
        </div>
      </div>

      {/* ── LESSONS GRID ────────────────────────────────── */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px 80px" }}>
        {activeStage === 0 ? (
          /* grouped by stage */
          course.stages.map((stage) => {
            const stageLessons = filtered.filter((l) => l.stage === stage.id);
            if (stageLessons.length === 0) return null;
            const stageBg = `${stage.color}15`;
            const stageBorder = `${stage.color}45`;
            return (
              <div key={stage.id} style={{ marginBottom: 56 }}>
                {/* stage header */}
                <div
                  style={{
                    background: stageBg,
                    border: `2px solid ${stageBorder}`,
                    borderRadius: 20,
                    padding: "20px 28px",
                    marginBottom: 24,
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  <span style={{ fontSize: 40 }}>{stage.emoji}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                      <h2 className="font-display" style={{ fontSize: 28, color: stage.color }}>{stage.name}</h2>
                      <span style={{ background: stage.color, color: "#0D1117", borderRadius: 10, padding: "2px 12px", fontSize: 13, fontWeight: 800 }}>{stage.range}</span>
                    </div>
                    <p style={{ color: "#8B949E", fontSize: 14, marginTop: 4, lineHeight: 1.5 }}>{stage.description}</p>
                  </div>
                </div>
                <LessonsGrid
                  lessons={stageLessons}
                  expandedLesson={expandedLesson}
                  setExpandedLesson={setExpandedLesson}
                  onOpenDetail={setDetailLesson}
                  codeMatchIds={codeMatchIds}
                />
              </div>
            );
          })
        ) : (
          /* flat list for filtered stage */
          <>
            {course.stages.filter((s) => s.id === activeStage).map((stage) => (
              <div key={stage.id}
                style={{
                  background: `${stage.color}15`,
                  border: `2px solid ${stage.color}45`,
                  borderRadius: 20,
                  padding: "20px 28px",
                  marginBottom: 32,
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <span style={{ fontSize: 40 }}>{stage.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                    <h2 className="font-display" style={{ fontSize: 28, color: stage.color }}>{stage.name}</h2>
                    <span style={{ background: stage.color, color: "#0D1117", borderRadius: 10, padding: "2px 12px", fontSize: 13, fontWeight: 800 }}>{stage.range}</span>
                  </div>
                  <p style={{ color: "#8B949E", fontSize: 14, marginTop: 4 }}>{stage.description}</p>
                </div>
              </div>
            ))}
            <LessonsGrid
              lessons={filtered}
              expandedLesson={expandedLesson}
              setExpandedLesson={setExpandedLesson}
              onOpenDetail={setDetailLesson}
              codeMatchIds={codeMatchIds}
            />
          </>
        )}

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 0", color: "#8B949E" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <div className="font-display" style={{ fontSize: 22 }}>Нічого не знайдено</div>
            <div style={{ marginTop: 8, fontSize: 15 }}>Спробуй інший запит</div>
          </div>
        )}
      </div>

      {/* ── FOOTER ──────────────────────────────────────── */}
      <div style={{ borderTop: "1px solid #30363D", background: "#161B22", padding: "32px 24px", textAlign: "center" }}>
        <div className="font-display" style={{ fontSize: 24, color: "#F0F6FC", marginBottom: 12 }}>
          🎮 Roblox Studio Curriculum
        </div>
        <p style={{ color: "#8B949E", fontSize: 14, marginBottom: 20 }}>
          72 уроки · Project-Based Learning · Для дітей 8–12 років
        </p>
        <a href="/students" style={{ textDecoration: "none" }}>
          <button style={{
            background: "rgba(0,208,132,0.12)",
            border: "2px solid rgba(0,208,132,0.4)",
            color: "#00D084",
            borderRadius: 14, padding: "10px 28px",
            fontFamily: "'Fredoka One',cursive", fontSize: 16,
            cursor: "pointer",
          }}>
            👥 Перейти до учнів →
          </button>
        </a>
      </div>

      {/* ── Lesson Detail Panel ── */}
      {detailLesson && (
        <LessonView lesson={detailLesson} onClose={() => setDetailLesson(null)} />
      )}
    </div>
  );
}

/* ── LESSONS GRID COMPONENT ──────────────────────────── */
function LessonsGrid({
  lessons,
  expandedLesson,
  setExpandedLesson,
  onOpenDetail,
  codeMatchIds = new Set(),
}: {
  lessons: typeof import("../data/curriculum").lessons;
  expandedLesson: number | null;
  setExpandedLesson: (id: number | null) => void;
  onOpenDetail: (l: Lesson) => void;
  codeMatchIds?: Set<number>;
}) {
  return (
    <div
      className="lessons-grid"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: 16,
      }}
    >
      {lessons.map((lesson, idx) => {
        const color = STAGE_COLOR[lesson.stage] ?? "#8B949E";
        const isExpanded = expandedLesson === lesson.id;

        return (
          <div
            key={lesson.id}
            className="card-animate"
            onClick={() => setExpandedLesson(isExpanded ? null : lesson.id)}
            style={{
              background: isExpanded ? `${color}15` : "#161B22",
              border: `2px solid ${isExpanded ? color : "#30363D"}`,
              borderRadius: 16,
              padding: "18px 20px",
              cursor: "pointer",
              transition: "all 0.2s ease",
              animationDelay: `${Math.min(idx * 30, 300)}ms`,
              boxShadow: isExpanded ? `0 0 20px ${color}66` : "none",
            }}
            onMouseEnter={(e) => {
              if (!isExpanded) {
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
                (e.currentTarget as HTMLDivElement).style.borderColor = color;
                (e.currentTarget as HTMLDivElement).style.boxShadow = STAGE_GLOW[lesson.stage];
              }
            }}
            onMouseLeave={(e) => {
              if (!isExpanded) {
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLDivElement).style.borderColor = "#30363D";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
              }
            }}
          >
            {/* top row */}
            <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 10 }}>
              {/* lesson number badge */}
              <div
                style={{
                  background: color,
                  color: "#0D1117",
                  borderRadius: 10,
                  width: 38,
                  height: 38,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Fredoka One', cursive",
                  fontSize: 16,
                  fontWeight: 900,
                  flexShrink: 0,
                }}
              >
                {lesson.id}
              </div>

              {/* title */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  className="font-display"
                  style={{
                    fontSize: 15,
                    color: "#F0F6FC",
                    lineHeight: 1.3,
                    marginBottom: 2,
                  }}
                >
                  {lesson.title}
                </div>
                <StarRating count={lesson.difficulty} />
              </div>

              {/* expand arrow */}
              <span style={{ color: "#8B949E", fontSize: 14, transition: "transform 0.2s", transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)", flexShrink: 0, marginTop: 4 }}>▼</span>
            </div>

            {/* Code-match badge */}
            {codeMatchIds.has(lesson.id) && (
              <div style={{ marginBottom: 8 }}>
                <span style={{
                  background: "rgba(168,85,247,0.12)", border: "1px solid rgba(168,85,247,0.35)",
                  color: "#A855F7", borderRadius: 6, padding: "2px 8px",
                  fontSize: 10, fontWeight: 800,
                }}>🔍 знайдено в коді</span>
              </div>
            )}

            {/* subtitle — always visible */}
            <p style={{ fontSize: 13, color: "#8B949E", lineHeight: 1.5, marginBottom: 12 }}>
              {lesson.subtitle}
            </p>

            {/* tech tags — always visible (first 2), rest on expand */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {(isExpanded ? lesson.tech : lesson.tech.slice(0, 2)).map((t) => (
                <TechTag key={t} tag={t} stageColor={color} />
              ))}
              {!isExpanded && lesson.tech.length > 2 && (
                <span style={{ fontSize: 11, color: "#8B949E", padding: "2px 8px", fontWeight: 700 }}>
                  +{lesson.tech.length - 2}
                </span>
              )}
            </div>

            {/* expanded extra info */}
            {isExpanded && (
              <div
                style={{
                  marginTop: 14,
                  paddingTop: 14,
                  borderTop: `1px solid ${STAGE_BORDER[lesson.stage]}`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 12, color: "#8B949E", fontWeight: 700 }}>СКЛАДНІСТЬ:</span>
                  <StarRating count={lesson.difficulty} />
                  <span style={{ fontSize: 12, color: color, fontWeight: 800, marginLeft: 4 }}>
                    {["", "Легко", "Легко+", "Середньо", "Складно", "Експерт"][lesson.difficulty]}
                  </span>
                </div>
                <div style={{ marginTop: 8, fontSize: 12, color: "#8B949E" }}>
                  <span style={{ fontWeight: 700, color: "#F0F6FC" }}>Тривалість:</span> 60 хвилин
                </div>
                {lesson.detail && (
                  <button
                    onClick={e => { e.stopPropagation(); onOpenDetail(lesson); }}
                    style={{
                      marginTop: 12, width: "100%",
                      background: `${color}15`, border: `2px solid ${color}50`,
                      color, borderRadius: 10, padding: "8px 0",
                      fontFamily: "'Fredoka One',cursive", fontSize: 14,
                      cursor: "pointer", transition: "all 0.15s",
                    }}
                  >
                    📋 Відкрити повний план уроку →
                  </button>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
