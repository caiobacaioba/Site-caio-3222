import { Link } from "wouter";
import { type Article, formatDate } from "../content/articles";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/artigos/${article.slug}`}
      style={{
        display: "flex",
        flexDirection: "column",
        background: "#fff",
        borderRadius: "1.5rem",
        padding: "2rem",
        border: "1px solid #e2eef5",
        textDecoration: "none",
        transition: "all 0.3s ease",
        height: "100%",
      }}
      onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 15px 40px rgba(27,58,107,0.1)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}
    >
      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1rem" }}>
        {article.tags.map((t) => (
          <span key={t} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", fontWeight: 500, color: "#1B3A6B", background: "#B8D4E3", padding: "0.25rem 0.7rem", borderRadius: "1rem" }}>
            {t}
          </span>
        ))}
      </div>
      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", fontWeight: 700, color: "#1B3A6B", lineHeight: 1.3, marginBottom: "0.75rem" }}>
        {article.title}
      </h3>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.92rem", color: "#64748B", lineHeight: 1.7, marginBottom: "1.5rem", flex: 1 }}>
        {article.description}
      </p>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "1rem", fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "#7BAFC9" }}>
        <span>{formatDate(article.date)} · {article.readingMinutes} min de leitura</span>
        <span style={{ color: "#1B3A6B", fontWeight: 600, whiteSpace: "nowrap" }}>Ler artigo →</span>
      </div>
    </Link>
  );
}
