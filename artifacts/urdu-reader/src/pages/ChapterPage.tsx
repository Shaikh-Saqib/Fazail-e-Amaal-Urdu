import { Link, useParams } from "wouter";
import { useBook } from "@/context/BookContext";

export default function ChapterPage() {
  const { id } = useParams<{ id: string }>();
  const chapterId = parseInt(id ?? "0", 10);
  const { book, darkMode } = useBook();

  const chapter = book?.chapters[chapterId];

  const bg = darkMode ? "#111827" : "#FFFBF7";
  const cardBg = darkMode ? "#1F2937" : "#FFFFFF";
  const textPrimary = darkMode ? "#F9FAFB" : "#1F2937";
  const textSecondary = darkMode ? "#9CA3AF" : "#6B7280";
  const borderColor = darkMode ? "#374151" : "#E5E7EB";
  const hoverBg = darkMode ? "#374151" : "#F0FDF4";

  if (!chapter) {
    return (
      <div style={{ backgroundColor: bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <p style={{ color: textPrimary, fontFamily: "'Noto Naskh Arabic', serif", fontSize: 20 }}>باب نہیں ملا</p>
      </div>
    );
  }

  return (
    <div dir="rtl" lang="ur" style={{ backgroundColor: bg, minHeight: "100vh", transition: "background 0.3s" }}>
      <header style={{ backgroundColor: "#064E3B", color: "#FFFFFF" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "20px 16px", display: "flex", alignItems: "center", gap: 16 }}>
          <Link to="/">
            <button
              aria-label="Back to home"
              style={{
                background: "rgba(255,255,255,0.15)",
                border: "1px solid rgba(255,255,255,0.3)",
                borderRadius: 8,
                color: "#fff",
                padding: "8px 14px",
                cursor: "pointer",
                fontSize: 18,
                lineHeight: 1,
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontFamily: "'Inter', sans-serif",
                transition: "background 0.2s",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              → واپس
            </button>
          </Link>
          <h1 style={{
            fontFamily: "'Noto Naskh Arabic', serif",
            fontSize: 24,
            fontWeight: 700,
            margin: 0,
            flex: 1,
            textAlign: "right",
          }}>
            {chapter.title}
          </h1>
        </div>
      </header>

      <main style={{ maxWidth: 900, margin: "0 auto", padding: "32px 16px" }}>
        <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 600, color: textSecondary, marginBottom: 20, textAlign: "right" }}>
          {chapter.sections.length} حصے
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: 0, border: `1px solid ${borderColor}`, borderRadius: 8, overflow: "hidden", backgroundColor: cardBg }}>
          {chapter.sections.map((section, idx) => (
            <Link key={idx} to={`/chapter/${chapterId}/section/${idx}`}>
              <div
                role="button"
                tabIndex={0}
                style={{
                  padding: "18px 24px",
                  cursor: "pointer",
                  borderBottom: idx < chapter.sections.length - 1 ? `1px solid ${borderColor}` : "none",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  transition: "background 0.15s",
                  backgroundColor: "transparent",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = hoverBg; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "transparent"; }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#047857", fontWeight: 600 }}>
                    ←
                  </span>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: textSecondary }}>
                    حصہ {idx + 1}
                  </span>
                </div>
                <h3 style={{
                  fontFamily: "'Noto Naskh Arabic', serif",
                  fontSize: 19,
                  fontWeight: 600,
                  color: textPrimary,
                  margin: 0,
                  textAlign: "right",
                  flex: 1,
                  paddingRight: 12,
                }}>
                  {section.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
