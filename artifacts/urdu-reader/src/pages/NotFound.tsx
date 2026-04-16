import { Link } from "wouter";

export default function NotFound() {
  return (
    <div dir="rtl" lang="ur" style={{ minHeight: "100vh", backgroundColor: "#FFFBF7", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
      <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 48, fontWeight: 700, color: "#064E3B", margin: 0 }}>404</h1>
      <p style={{ fontFamily: "'Noto Naskh Arabic', serif", fontSize: 22, color: "#6B7280" }}>صفحہ نہیں ملا</p>
      <Link to="/">
        <button style={{ backgroundColor: "#064E3B", color: "#fff", border: "none", borderRadius: 8, padding: "10px 24px", cursor: "pointer", fontFamily: "'Noto Naskh Arabic', serif", fontSize: 16 }}>
          صفحہ اول پر جائیں
        </button>
      </Link>
    </div>
  );
}
