import { Link } from "wouter";
import { ArticleCard } from "./ArticleCard";
import { articles } from "../content/articles";

export function LatestArticles() {
  if (articles.length === 0) return null;
  return (
    <section id="artigos" style={{ background: "#F4F8FB", padding: "7rem 1.5rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <div style={{ display: "inline-block", background: "#fff", border: "1px solid #d0e4ef", borderRadius: "2rem", padding: "0.35rem 1rem", marginBottom: "1.25rem" }}>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "#7BAFC9", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Artigos
            </span>
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 3.5vw, 2.8rem)", fontWeight: 700, color: "#1B3A6B" }}>
            Conteúdo para <em>entender melhor</em>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
          {articles.slice(0, 3).map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
        <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
          <Link href="/artigos" style={{ display: "inline-block", color: "#1B3A6B", border: "2px solid #1B3A6B", padding: "0.85rem 2rem", borderRadius: "3rem", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, textDecoration: "none" }}>
            Ver todos os artigos
          </Link>
        </div>
      </div>
    </section>
  );
}
