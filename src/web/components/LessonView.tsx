import { useState } from "react";
import { Lesson, LessonBlock } from "../data/curriculum";

// ─── Constants ────────────────────────────────────────────────────────────────

const BLOCK_META: Record<LessonBlock["type"], { color: string; bg: string; icon: string; label: string }> = {
  soft:     { color: "#00D084", bg: "rgba(0,208,132,0.08)",    icon: "💬", label: "Soft Skills" },
  theory:   { color: "#4ECDC4", bg: "rgba(78,205,196,0.08)",   icon: "📖", label: "Теорія" },
  hard:     { color: "#A855F7", bg: "rgba(168,85,247,0.08)",   icon: "⌨️", label: "Hard Skills" },
  feedback: { color: "#F59E0B", bg: "rgba(245,158,11,0.08)",   icon: "🔍", label: "Фідбек" },
};

const STAGE_COLOR: Record<1|2|3|4, string> = {
  1: "#FF6B35", 2: "#4ECDC4", 3: "#A855F7", 4: "#F59E0B",
};

// ─── Code block ───────────────────────────────────────────────────────────────

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  function copy() {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  // Simple Lua syntax highlight via regex replacements → HTML spans
  function highlight(raw: string): string {
    const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    let lines = raw.split("\n").map(line => {
      const esc = escape(line);
      // Comments (must be first — replaces whole line suffix)
      if (/^(\s*)(--.*)$/.test(esc)) {
        return esc.replace(/^(\s*)(--.*$)/, '$1<span style="color:#6A9955;font-style:italic">$2</span>');
      }
      return esc
        // strings
        .replace(/(&quot;[^&]*?&quot;|&#39;[^&#]*?&#39;)/g, '<span style="color:#CE9178">$1</span>')
        // keywords
        .replace(/\b(local|function|end|if|then|else|elseif|while|do|for|in|return|not|and|or|true|false|nil|repeat|until|break)\b/g,
          '<span style="color:#569CD6;font-weight:600">$1</span>')
        // numbers
        .replace(/\b(\d+\.?\d*)\b/g, '<span style="color:#B5CEA8">$1</span>')
        // built-in globals
        .replace(/\b(game|workspace|script|math|table|string|pairs|ipairs|print|warn|error|tostring|tonumber|type|pcall|task|Instance|Color3|Vector3|CFrame)\b/g,
          '<span style="color:#4EC9B0">$1</span>')
        // method calls  .something(
        .replace(/\.([a-zA-Z_][a-zA-Z0-9_]*)(\s*[=(])/g, '.<span style="color:#DCDCAA">$1</span>$2');
    });
    return lines.join("\n");
  }

  return (
    <div style={{ position: "relative", marginTop: 16 }}>
      <div style={{
        background: "#0D1117",
        border: "1px solid #30363D",
        borderRadius: 14,
        overflow: "hidden",
      }}>
        {/* Header bar */}
        <div style={{
          background: "#161B22",
          borderBottom: "1px solid #30363D",
          padding: "8px 16px",
          display: "flex", alignItems: "center", gap: 10,
        }}>
          <div style={{ display: "flex", gap: 6 }}>
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#FF5F57" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#FFBD2E" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#28C840" }} />
          </div>
          <span style={{ flex: 1, fontSize: 12, color: "#8B949E", fontWeight: 700 }}>
            DayCycle.lua — ServerScriptService
          </span>
          <button
            onClick={copy}
            style={{
              background: copied ? "rgba(0,208,132,0.15)" : "transparent",
              border: `1px solid ${copied ? "rgba(0,208,132,0.4)" : "#30363D"}`,
              color: copied ? "#00D084" : "#8B949E",
              borderRadius: 7, padding: "4px 12px",
              fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: 12,
              cursor: "pointer", transition: "all 0.2s",
            }}
          >
            {copied ? "✓ Скопійовано" : "⎘ Копіювати"}
          </button>
        </div>

        {/* Code */}
        <div style={{ overflowX: "auto" }}>
          <pre
            style={{
              margin: 0,
              padding: "18px 20px",
              fontSize: 13,
              lineHeight: 1.7,
              color: "#D4D4D4",
              fontFamily: "'Fira Code', 'JetBrains Mono', 'Courier New', monospace",
              minWidth: "max-content",
            }}
            dangerouslySetInnerHTML={{ __html: highlight(code) }}
          />
        </div>
      </div>
    </div>
  );
}

// ─── Teacher Tip ──────────────────────────────────────────────────────────────

function TeacherTip({ tip, index }: { tip: string; index: number }) {
  const [open, setOpen] = useState(false);

  // First sentence as heading
  const dotIdx = tip.indexOf(" → ");
  const heading = dotIdx > -1 ? tip.slice(0, dotIdx) : tip.slice(0, 60) + "…";
  const body    = dotIdx > -1 ? tip.slice(dotIdx + 3) : tip;

  return (
    <div
      onClick={() => setOpen(o => !o)}
      style={{
        background: open ? "rgba(245,158,11,0.08)" : "#0D1117",
        border: `1px solid ${open ? "rgba(245,158,11,0.35)" : "#30363D"}`,
        borderRadius: 12, padding: "12px 16px",
        cursor: "pointer", transition: "all 0.2s",
        marginBottom: 8,
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
        <span style={{ fontSize: 16, flexShrink: 0, marginTop: 1 }}>💡</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: "#F0F6FC", lineHeight: 1.4 }}>
            {heading}
          </div>
          {open && (
            <div style={{
              fontSize: 13, color: "#8B949E", lineHeight: 1.6,
              marginTop: 8, borderTop: "1px solid #30363D", paddingTop: 8,
            }}>
              {body}
            </div>
          )}
        </div>
        <span style={{
          color: "#8B949E", fontSize: 12, flexShrink: 0,
          transform: open ? "rotate(180deg)" : "rotate(0deg)",
          transition: "transform 0.2s",
        }}>▼</span>
      </div>
    </div>
  );
}

// ─── Block Card ───────────────────────────────────────────────────────────────

function BlockCard({ block, index }: { block: LessonBlock; index: number }) {
  const [open, setOpen] = useState(true);
  const meta = BLOCK_META[block.type];

  return (
    <div style={{
      border: `2px solid ${meta.color}30`,
      borderRadius: 16, overflow: "hidden", marginBottom: 14,
    }}>
      {/* Header */}
      <div
        onClick={() => setOpen(o => !o)}
        style={{
          background: meta.bg,
          borderBottom: open ? `1px solid ${meta.color}25` : "none",
          padding: "14px 18px",
          display: "flex", alignItems: "center", gap: 12,
          cursor: "pointer",
        }}
      >
        {/* Time badge */}
        <div style={{
          background: meta.color,
          color: "#0D1117",
          borderRadius: 8, padding: "4px 12px",
          fontFamily: "'Fredoka One',cursive", fontSize: 14, flexShrink: 0,
        }}>
          {block.time}
        </div>
        <span style={{ fontSize: 20 }}>{meta.icon}</span>
        <div style={{ flex: 1 }}>
          <span style={{ fontFamily: "'Fredoka One',cursive", fontSize: 16, color: meta.color }}>
            {meta.label}
          </span>
          <span style={{ fontSize: 13, color: "#8B949E", marginLeft: 8 }}>
            {block.label.split("·").slice(1).join("·").trim()}
          </span>
        </div>
        <span style={{
          color: "#8B949E", fontSize: 13,
          transform: open ? "rotate(180deg)" : "rotate(0deg)",
          transition: "transform 0.2s",
        }}>▼</span>
      </div>

      {/* Body */}
      {open && (
        <div style={{ background: "#0D1117", padding: "16px 18px" }}>
          {block.content.split("\n\n").map((para, i) => {
            // Detect bullet list
            if (para.startsWith("•") || para.split("\n").every(l => l.startsWith("•") || l.startsWith("-") || l.trim() === "")) {
              const items = para.split("\n").filter(l => l.trim());
              return (
                <ul key={i} style={{ margin: "0 0 12px 0", paddingLeft: 20 }}>
                  {items.map((item, j) => (
                    <li key={j} style={{
                      fontSize: 14, color: "#C9D1D9", lineHeight: 1.7,
                      marginBottom: 4,
                    }}>
                      {item.replace(/^[•\-]\s*/, "")}
                    </li>
                  ))}
                </ul>
              );
            }
            // Detect КРОК / ALL-CAPS heading
            if (/^КРОК \d|^[А-ЯІЇЄA-Z][А-ЯІЇЄA-Z\s]+:/.test(para.trim())) {
              const [head, ...rest] = para.split(/\n/);
              return (
                <div key={i} style={{ marginBottom: 12 }}>
                  <div style={{
                    fontFamily: "'Fredoka One',cursive", fontSize: 15,
                    color: meta.color, marginBottom: 6,
                  }}>{head}</div>
                  {rest.map((line, j) => (
                    <p key={j} style={{ fontSize: 14, color: "#C9D1D9", lineHeight: 1.7, margin: "0 0 4px" }}>
                      {line}
                    </p>
                  ))}
                </div>
              );
            }
            // Regular paragraph
            return (
              <p key={i} style={{
                fontSize: 14, color: "#C9D1D9", lineHeight: 1.75,
                margin: "0 0 12px 0",
              }}>
                {para}
              </p>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── Main LessonView ──────────────────────────────────────────────────────────

export default function LessonView({
  lesson, onClose,
}: { lesson: Lesson; onClose: () => void }) {
  const [tab, setTab] = useState<"plan" | "code" | "tips">("plan");
  const color = STAGE_COLOR[lesson.stage];
  const d = lesson.detail;

  const TABS = [
    { id: "plan" as const,  label: "📋 План уроку" },
    { id: "code" as const,  label: d?.pythonScript ? "⌨️ Python скрипт" : "⌨️ Lua скрипт", hidden: !d?.luaScript && !d?.pythonScript },
    { id: "tips" as const,  label: "💡 Поради вчителю", hidden: !d?.teacherTips?.length },
  ].filter(t => !t.hidden);

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)",
      zIndex: 300, display: "flex", alignItems: "stretch", justifyContent: "flex-end",
      fontFamily: "'Nunito',sans-serif",
    }}>
      {/* Backdrop close */}
      <div style={{ flex: 1 }} onClick={onClose} />

      {/* Panel */}
      <div style={{
        width: "min(760px, 95vw)",
        background: "#0D1117",
        borderLeft: `3px solid ${color}`,
        display: "flex", flexDirection: "column",
        overflow: "hidden",
        boxShadow: `-12px 0 60px ${color}20`,
      }}>

        {/* ── Panel Header ── */}
        <div style={{
          background: "#161B22", borderBottom: "1px solid #30363D",
          padding: "16px 24px", flexShrink: 0,
        }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
            {/* Lesson badge */}
            <div style={{
              background: color, color: "#0D1117",
              borderRadius: 12, width: 50, height: 50,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "'Fredoka One',cursive", fontSize: 22, flexShrink: 0,
            }}>
              {lesson.id}
            </div>
            <div style={{ flex: 1 }}>
              <h2 style={{
                fontFamily: "'Fredoka One',cursive", fontSize: 22,
                color: "#F0F6FC", lineHeight: 1.2, marginBottom: 4,
              }}>
                {lesson.title}
              </h2>
              <p style={{ fontSize: 13, color: "#8B949E", lineHeight: 1.5 }}>{lesson.subtitle}</p>
              {d?.goal && (
                <div style={{
                  marginTop: 8, background: `${color}12`,
                  border: `1px solid ${color}30`, borderRadius: 8,
                  padding: "6px 12px", fontSize: 13, color: "#C9D1D9", lineHeight: 1.5,
                }}>
                  🎯 <strong style={{ color }}>Мета:</strong> {d.goal}
                </div>
              )}
            </div>
            <button onClick={onClose} style={{
              background: "transparent", border: "2px solid #30363D",
              color: "#8B949E", borderRadius: 10, padding: "6px 12px",
              cursor: "pointer", fontSize: 16, flexShrink: 0,
              fontFamily: "'Nunito',sans-serif", fontWeight: 800,
            }}>✕</button>
          </div>

          {/* Tech stack */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12 }}>
            {lesson.tech.map(t => (
              <span key={t} style={{
                background: `${color}15`, border: `1px solid ${color}40`,
                color, borderRadius: 6, padding: "2px 10px",
                fontSize: 11, fontWeight: 800,
              }}>{t}</span>
            ))}
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", gap: 6, marginTop: 14 }}>
            {TABS.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} style={{
                background: tab === t.id ? `${color}20` : "transparent",
                border: `2px solid ${tab === t.id ? color : "#30363D"}`,
                color: tab === t.id ? color : "#8B949E",
                borderRadius: 10, padding: "7px 16px",
                fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: 13,
                cursor: "pointer", transition: "all 0.15s",
              }}>{t.label}</button>
            ))}
          </div>
        </div>

        {/* ── Panel Body ── */}
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px" }}>

          {/* ── TAB: Plan ── */}
          {tab === "plan" && d && (
            <>
              {/* Prev/Next teaser */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
                {d.prevLesson && (
                  <div style={{
                    background: "#161B22", border: "1px solid #30363D",
                    borderRadius: 12, padding: "10px 14px",
                  }}>
                    <div style={{ fontSize: 11, color: "#8B949E", fontWeight: 800, marginBottom: 4 }}>← ПОПЕРЕДНІЙ УРОК</div>
                    <div style={{ fontSize: 13, color: "#C9D1D9", lineHeight: 1.5 }}>{d.prevLesson}</div>
                  </div>
                )}
                {d.nextLesson && (
                  <div style={{
                    background: "#161B22", border: `1px solid ${color}30`,
                    borderRadius: 12, padding: "10px 14px",
                  }}>
                    <div style={{ fontSize: 11, color: color, fontWeight: 800, marginBottom: 4 }}>НАСТУПНИЙ УРОК →</div>
                    <div style={{ fontSize: 13, color: "#C9D1D9", lineHeight: 1.5 }}>{d.nextLesson}</div>
                  </div>
                )}
              </div>

              {/* Timeline visual */}
              <div style={{
                display: "flex", gap: 0, marginBottom: 24, borderRadius: 12, overflow: "hidden",
                border: "1px solid #30363D",
              }}>
                {d.blocks.map((b, i) => {
                  const m = BLOCK_META[b.type];
                  return (
                    <div key={i} style={{
                      flex: 1, background: m.bg, padding: "10px 8px", textAlign: "center",
                      borderRight: i < 3 ? "1px solid #30363D" : "none",
                    }}>
                      <div style={{ fontSize: 18, marginBottom: 4 }}>{m.icon}</div>
                      <div style={{ fontSize: 11, color: m.color, fontWeight: 800 }}>{b.time}</div>
                      <div style={{ fontSize: 10, color: "#8B949E", fontWeight: 700, marginTop: 2 }}>{m.label}</div>
                    </div>
                  );
                })}
              </div>

              {/* Blocks */}
              {d.blocks.map((b, i) => <BlockCard key={i} block={b} index={i} />)}
            </>
          )}

          {/* ── TAB: Code ── */}
          {tab === "code" && (d?.luaScript || d?.pythonScript) && (
            <>
              <div style={{
                background: "rgba(168,85,247,0.08)", border: "1px solid rgba(168,85,247,0.25)",
                borderRadius: 12, padding: "12px 16px", marginBottom: 16,
                fontSize: 13, color: "#C9D1D9", lineHeight: 1.6,
              }}>
                <strong style={{ color: "#A855F7" }}>📍 Розміщення:</strong> ServerScriptService → правою кнопкою → Insert Script → перейменуй у <code style={{ color: "#4EC9B0", background: "#1C2128", padding: "1px 6px", borderRadius: 4 }}>DayCycle</code>
              </div>
              <CodeBlock code={d.pythonScript ?? d.luaScript ?? ""} />
            </>
          )}

          {/* ── TAB: Tips ── */}
          {tab === "tips" && d?.teacherTips && (
            <>
              <div style={{
                background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.25)",
                borderRadius: 12, padding: "12px 16px", marginBottom: 20,
                fontSize: 13, color: "#C9D1D9",
              }}>
                🎓 <strong style={{ color: "#F59E0B" }}>Для вчителя:</strong> клікни на підказку, щоб розкрити деталі. Використовуй їх коли учень застряг.
              </div>
              {d.teacherTips.map((tip, i) => <TeacherTip key={i} tip={tip} index={i} />)}
            </>
          )}

          {/* Fallback if no detail */}
          {tab === "plan" && !d && (
            <div style={{ textAlign: "center", padding: "60px 0", color: "#8B949E" }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>📝</div>
              <div style={{ fontFamily: "'Fredoka One',cursive", fontSize: 22, color: "#F0F6FC", marginBottom: 8 }}>
                Детальний план ще не додано
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.6, maxWidth: 340, margin: "0 auto" }}>
                Повний методичний план для цього уроку буде доданий незабаром. Зараз доступна базова інформація.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
