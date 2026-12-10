import { useEffect } from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { ArticleCard } from "../components/ArticleCard";
import { articles } from "../content/articles";
import { applyPageMeta, SITE_URL } from "../lib/seo";

export default function ArticlesPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    applyPageMeta({
      title: "Artigos sobre saúde mental | Psicólogo Caio Augusto – Contagem MG",
      description:
        "Artigos sobre ansiedade, Terapia Cognitivo-Comportamental (TCC), autoestima e saúde mental, escritos pelo psicólogo Caio Augusto Ferreira (CRP 04/79361), de Contagem – MG.",
      path: "/artigos",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "Artigos – Psicólogo Caio Augusto Ferreira",
        url: `${SITE_URL}/artigos`,
        inLanguage: "pt-BR",
        blogPost: articles.map((a) => ({
          "@type": "BlogPosting",
          headline: a.title,
          url: `${SITE_URL}/artigos/${a.slug}`,
          datePublished: a.date,
        })),
      },
    });
  }, []);

  return (
    <>
      <Navbar />
      <main style={{ background: "#F4F8FB", minHeight: "100vh", padding: "9rem 1.5rem 6rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div style={{ display: "inline-block", background: "#fff", border: "1px solid #d0e4ef", borderRadius: "2rem", padding: "0.35rem 1rem", marginBottom: "1.25rem" }}>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "#7BAFC9", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                Artigos
              </span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.2rem, 4vw, 3rem)", fontWeight: 700, color: "#1B3A6B", marginBottom: "1rem" }}>
              Conteúdo sobre <em>saúde mental</em>
            </h1>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.05rem", color: "#64748B", maxWidth: 600, margin: "0 auto", lineHeight: 1.7 }}>
              Textos para entender melhor emoções, comportamentos e como funciona a psicoterapia baseada em evidências.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
            {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
