import { Link, useParams, useLocation } from "wouter";
import { useBook } from "@/context/BookContext";

export default function ReaderPage() {
  const { id, sectionId } = useParams<{ id: string; sectionId: string }>();
  const [, setLocation] = useLocation();
  const chapterId = parseInt(id ?? "0", 10);
  const sectionIdx = parseInt(sectionId ?? "0", 10);
  const { book, fontSize, setFontSize, darkMode } = useBook();

  const chapter = book?.chapters[chapterId];
  const section = chapter?.sections[sectionIdx];
  const totalSections = chapter?.sections.length ?? 0;

  const hasPrev = sectionIdx > 0;
  const hasNext = sectionIdx < totalSections - 1;

  const contentFontSize = fontSize === "small" ? 16 : fontSize === "large" ? 22 : 18;

  const bg = darkMode ? "#111827" : "#FFFBF7";
  const cardBg = darkMode ? "#1F2937" : "#FFFFFF";
  const textPrimary = darkMode ? "#F9FAFB" : "#1F2937";
  const textSecondary = darkMode ? "#9CA3AF" : "#6B7280";
  const borderColor = darkMode ? "#374151" : "#E5E7EB";

  if (!chapter || !section) {
    return (
      <div style={{ backgroundColor: bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <p style={{ color: textPrimary, fontFamily: "'Noto Naskh Arabic', serif", fontSize: 20 }}>حصہ نہیں ملا</p>
      </div>
    );
  }

  const navButtonStyle = (enabled: boolean, variant: "primary" | "secondary" = "secondary") => ({
    padding: "10px 20px",
    borderRadius: 8,
    border: enabled
      ? variant === "primary" ? "none" : `1px solid ${borderColor}`
      : `1px solid ${borderColor}`,
    backgroundColor: !enabled ? "transparent" : variant === "primary" ? "#064E3B" : cardBg,
    color: !enabled ? textSecondary : variant === "primary" ? "#fff" : textPrimary,
    cursor: enabled ? "pointer" : "not-allowed",
    opacity: enabled ? 1 : 0.4,
    fontFamily: "'Noto Naskh Arabic', serif",
    fontSize: 15,
    fontWeight: 600,
    transition: "all 0.15s",
    whiteSpace: "nowrap" as const,
  });

  return (
    <div dir="rtl" lang="ur" style={{ backgroundColor: bg, minHeight: "100vh", transition: "background 0.3s" }}>
      <header style={{ backgroundColor: "#064E3B", color: "#FFFFFF" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "16px 16px", display: "flex", alignItems: "center", gap: 12 }}>
          <Link to={`/chapter/${chapterId}`}>
            <button
              aria-label="Back to chapter"
              style={{
                background: "rgba(255,255,255,0.15)",
                border: "1px solid rgba(255,255,255,0.3)",
                borderRadius: 8,
                color: "#fff",
                padding: "7px 12px",
                cursor: "pointer",
                fontSize: 16,
                fontFamily: "'Inter', sans-serif",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              → واپس
            </button>
          </Link>
          <h1 style={{
            fontFamily: "'Noto Naskh Arabic', serif",
            fontSize: 20,
            fontWeight: 700,
            margin: 0,
            flex: 1,
            textAlign: "right",
          }}>
            {section.title}
          </h1>
        </div>

        <div style={{ backgroundColor: "#047857", maxWidth: "100%" }}>
          <div style={{ maxWidth: 900, margin: "0 auto", padding: "10px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                disabled={!hasNext}
                onClick={() => hasNext && setLocation(`/chapter/${chapterId}/section/${sectionIdx + 1}`)}
                style={{
                  ...navButtonStyle(hasNext),
                  background: hasNext ? "rgba(255,255,255,0.15)" : "transparent",
                  border: "1px solid rgba(255,255,255,0.25)",
                  color: hasNext ? "#fff" : "rgba(255,255,255,0.4)",
                  fontSize: 13,
                  padding: "6px 12px",
                }}
                aria-label="Next section"
              >
                ← اگلا
              </button>
              <button
                disabled={!hasPrev}
                onClick={() => hasPrev && setLocation(`/chapter/${chapterId}/section/${sectionIdx - 1}`)}
                style={{
                  background: hasPrev ? "rgba(255,255,255,0.15)" : "transparent",
                  border: "1px solid rgba(255,255,255,0.25)",
                  color: hasPrev ? "#fff" : "rgba(255,255,255,0.4)",
                  borderRadius: 8,
                  padding: "6px 12px",
                  cursor: hasPrev ? "pointer" : "not-allowed",
                  fontSize: 13,
                  fontFamily: "'Noto Naskh Arabic', serif",
                  fontWeight: 600,
                }}
                aria-label="Previous section"
              >
                پچھلا →
              </button>
            </div>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.8)" }}>
              باب {chapterId + 1} / حصہ {sectionIdx + 1} از {totalSections}
            </span>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: 900, margin: "0 auto", padding: "32px 16px" }}>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginBottom: 24 }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: textSecondary, display: "flex", alignItems: "center", marginLeft: 8 }}>
            متن کا سائز:
          </span>
          {(["small", "medium", "large"] as const).map((size) => (
            <button
              key={size}
              onClick={() => setFontSize(size)}
              style={{
                padding: "5px 12px",
                borderRadius: 6,
                border: `1px solid ${borderColor}`,
                backgroundColor: fontSize === size ? "#064E3B" : cardBg,
                color: fontSize === size ? "#fff" : textSecondary,
                cursor: "pointer",
                fontFamily: "'Inter', sans-serif",
                fontSize: size === "small" ? 12 : size === "large" ? 16 : 14,
                fontWeight: fontSize === size ? 700 : 400,
                transition: "all 0.15s",
              }}
              aria-label={`Font size ${size}`}
            >
              {size === "small" ? "چ" : size === "medium" ? "ب" : "ا"}
            </button>
          ))}
        </div>

        <article
          style={{
            backgroundColor: cardBg,
            borderRadius: 12,
            border: `1px solid ${borderColor}`,
            padding: "36px 40px",
            boxShadow: darkMode ? "none" : "0 2px 12px rgba(0,0,0,0.06)",
          }}
        >
          <h2 style={{
            fontFamily: "'Noto Naskh Arabic', serif",
            fontSize: 24,
            fontWeight: 700,
            color: "#064E3B",
            textAlign: "right",
            marginTop: 0,
            marginBottom: 24,
            paddingBottom: 16,
            borderBottom: `2px solid #E5E7EB`,
          }}>
            {section.title}
          </h2>

          <div
            style={{
              fontFamily: "'Noto Naskh Arabic', serif",
              fontSize: contentFontSize,
              lineHeight: 2,
              color: textPrimary,
              textAlign: "right",
              direction: "rtl",
              whiteSpace: "pre-wrap",
              transition: "font-size 0.2s",
            }}
          >
            {section.content}
          </div>
        </article>

        <nav style={{ display: "flex", justifyContent: "space-between", marginTop: 32, gap: 12 }}>
          <button
            disabled={!hasNext}
            onClick={() => hasNext && setLocation(`/chapter/${chapterId}/section/${sectionIdx + 1}`)}
            style={navButtonStyle(hasNext, hasNext ? "primary" : "secondary")}
            aria-label="Next section"
          >
            ← اگلا حصہ
          </button>

          <Link to={`/chapter/${chapterId}`}>
            <button
              style={{
                padding: "10px 20px",
                borderRadius: 8,
                border: `1px solid ${borderColor}`,
                backgroundColor: cardBg,
                color: textSecondary,
                cursor: "pointer",
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
              }}
            >
              سب حصے
            </button>
          </Link>

          <button
            disabled={!hasPrev}
            onClick={() => hasPrev && setLocation(`/chapter/${chapterId}/section/${sectionIdx - 1}`)}
            style={navButtonStyle(hasPrev, hasPrev ? "primary" : "secondary")}
            aria-label="Previous section"
          >
            پچھلا حصہ →
          </button>
        </nav>
      </main>

      <footer style={{
        borderTop: `1px solid ${borderColor}`,
        padding: "20px 16px",
        textAlign: "center",
        fontFamily: "'Inter', sans-serif",
        fontSize: 13,
        color: textSecondary,
        marginTop: 32,
      }}>
        {book?.title} — باب {chapterId + 1}، حصہ {sectionIdx + 1}
      </footer>
    </div>
  );
}
