import { Link } from "wouter";
import { useBook } from "@/context/BookContext";

export default function HomePage() {
  const { book, loading, darkMode, toggleDarkMode } = useBook();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#FFFBF7" }}>
        <div className="text-xl" style={{ fontFamily: "'Noto Naskh Arabic', serif", color: "#064E3B" }}>
          لوڈ ہو رہا ہے...
        </div>
      </div>
    );
  }

  const bg = darkMode ? "#111827" : "#FFFBF7";
  const cardBg = darkMode ? "#1F2937" : "#FFFFFF";
  const textPrimary = darkMode ? "#F9FAFB" : "#1F2937";
  const textSecondary = darkMode ? "#9CA3AF" : "#6B7280";
  const borderColor = darkMode ? "#374151" : "#E5E7EB";

  return (
    <div dir="rtl" lang="ur" style={{ backgroundColor: bg, minHeight: "100vh", transition: "background 0.3s" }}>
      <header style={{ backgroundColor: "#064E3B", color: "#FFFFFF", padding: "0" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "24px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 32, fontWeight: 700, margin: 0, lineHeight: 1.2 }}>
              Urdu Book Reader
            </h1>
            {book && (
              <p style={{ fontFamily: "'Noto Naskh Arabic', serif", fontSize: 20, margin: "8px 0 0 0", opacity: 0.9 }}>
                {book.title}
              </p>
            )}
          </div>
          <button
            onClick={toggleDarkMode}
            aria-label={darkMode ? "Light mode" : "Dark mode"}
            style={{
              background: "rgba(255,255,255,0.15)",
              border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: 8,
              color: "#fff",
              padding: "8px 16px",
              cursor: "pointer",
              fontSize: 14,
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              transition: "background 0.2s",
            }}
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>
      </header>

      <main style={{ maxWidth: 900, margin: "0 auto", padding: "32px 16px" }}>
        <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: 20, fontWeight: 700, color: textSecondary, marginBottom: 24, textAlign: "right" }}>
          ابواب
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {book?.chapters.map((chapter, idx) => (
            <Link key={idx} to={`/chapter/${idx}`}>
              <div
                role="button"
                tabIndex={0}
                style={{
                  background: cardBg,
                  borderRadius: 8,
                  border: `1px solid ${borderColor}`,
                  padding: "20px 24px",
                  cursor: "pointer",
                  transition: "box-shadow 0.2s, transform 0.1s",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(6,78,59,0.12)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{
                    backgroundColor: "#064E3B",
                    color: "#fff",
                    borderRadius: "50%",
                    width: 32,
                    height: 32,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 13,
                    fontWeight: 700,
                    flexShrink: 0,
                  }}>
                    {idx + 1}
                  </span>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: textSecondary, whiteSpace: "nowrap" }}>
                    {chapter.sections.length} حصے
                  </span>
                </div>
                <h3 style={{
                  fontFamily: "'Noto Naskh Arabic', serif",
                  fontSize: 20,
                  fontWeight: 600,
                  color: textPrimary,
                  margin: 0,
                  textAlign: "right",
                  flex: 1,
                  paddingRight: 16,
                }}>
                  {chapter.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
