import { useEffect } from "react";
import { Link, useParams } from "wouter";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Markdown } from "../components/Markdown";
import { ArticleCard } from "../components/ArticleCard";
import { articles, getArticle, formatDate } from "../content/articles";
import { applyPageMeta, SITE_URL } from "../lib/seo";

const AUTHOR = {
  "@type": "Person",
  name: "Caio Augusto Ferreira",
  jobTitle: "Psicólogo (CRP 04/79361)",
  url: `${SITE_URL}/`,
};

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = getArticle(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!article) {
      applyPageMeta({ title: "Artigo não encontrado | Psicólogo Caio Augusto", description: "Este artigo não existe ou mudou de endereço.", path: `/artigos/${slug}` });
      return;
    }
    const url = `${SITE_URL}/artigos/${article.slug}`;
    applyPageMeta({
      title: `${article.title} | Psicólogo Caio Augusto`,
      description: article.description,
      path: `/artigos/${article.slug}`,
      type: "article",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BlogPosting",
            headline: article.title,
            description: article.description,
            datePublished: article.date,
            dateModified: article.date,
            inLanguage: "pt-BR",
            mainEntityOfPage: url,
            url,
            image: `${SITE_URL}/og-image.png`,
            author: AUTHOR,
            publisher: AUTHOR,
            keywords: article.tags.join(", "),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Artigos", item: `${SITE_URL}/artigos` },
              { "@type": "ListItem", position: 3, name: article.title, item: url },
            ],
          },
        ],
      },
    });
  }, [article, slug]);

  if (!article) {
    return (
      <>
        <Navbar />
        <main style={{ minHeight: "70vh", padding: "10rem 1.5rem 6rem", textAlign: "center" }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", color: "#1B3A6B", marginBottom: "1rem" }}>Artigo não encontrado</h1>
          <Link href="/artigos" style={{ fontFamily: "'DM Sans', sans-serif", color: "#1B3A6B", textDecoration: "underline" }}>Ver todos os artigos</Link>
        </main>
        <Footer />
      </>
    );
  }

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 2);
  const small = { fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#7BAFC9" };

  return (
    <>
      <Navbar />
      <main style={{ background: "#fff", padding: "8.5rem 1.5rem 5rem" }}>
        <article style={{ maxWidth: 740, margin: "0 auto" }}>
          <nav aria-label="Trilha de navegação" style={{ ...small, marginBottom: "1.5rem" }}>
            <a href="/" style={{ color: "#7BAFC9", textDecoration: "none" }}>Início</a>
            {" / "}
            <Link href="/artigos" style={{ color: "#7BAFC9", textDecoration: "none" }}>Artigos</Link>
          </nav>

          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1rem" }}>
            {article.tags.map((t) => (
              <span key={t} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", fontWeight: 500, color: "#1B3A6B", background: "#B8D4E3", padding: "0.25rem 0.75rem", borderRadius: "1rem" }}>{t}</span>
            ))}
          </div>

          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 2.75rem)", fontWeight: 700, color: "#1B3A6B", lineHeight: 1.2, marginBottom: "1.25rem" }}>
            {article.title}
          </h1>

          <div style={{ ...small, display: "flex", gap: "0.5rem", flexWrap: "wrap", paddingBottom: "1.75rem", marginBottom: "2rem", borderBottom: "1px solid #e2eef5" }}>
            <span>Por <strong style={{ color: "#1B3A6B" }}>Caio Augusto Ferreira</strong>, psicólogo (CRP 04/79361)</span>
            <span>·</span>
            <time dateTime={article.date}>{formatDate(article.date)}</time>
            <span>·</span>
            <span>{article.readingMinutes} min de leitura</span>
          </div>

          <Markdown source={article.content} />

          {/* CTA */}
          <div style={{ marginTop: "3rem", background: "linear-gradient(160deg, #B8D4E3 0%, #daeaf5 100%)", borderRadius: "1.5rem", padding: "2.25rem", textAlign: "center" }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: "#1B3A6B", marginBottom: "0.75rem" }}>
              Quer conversar sobre isso?
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#334155", lineHeight: 1.7, marginBottom: "1.5rem" }}>
              Atendimento presencial no Eldorado, em Contagem – MG, e online para todo o Brasil.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
              <a href="https://wa.me/5531998879744" target="_blank" rel="noopener noreferrer"
                style={{ background: "#1B3A6B", color: "#fff", padding: "0.9rem 1.75rem", borderRadius: "3rem", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, textDecoration: "none" }}>
                Falar no WhatsApp
              </a>
              <a href="https://calendar.app.google/cN7tgHSpYenPhZpm8" target="_blank" rel="noopener noreferrer"
                style={{ background: "transparent", color: "#1B3A6B", padding: "0.9rem 1.75rem", borderRadius: "3rem", border: "2px solid #1B3A6B", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, textDecoration: "none" }}>
                Ver horários
              </a>
            </div>
          </div>

          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "#94A3B8", lineHeight: 1.7, marginTop: "2rem" }}>
            Este conteúdo é informativo e não substitui uma avaliação profissional. Se você estiver em sofrimento intenso
            ou pensando em se machucar, procure ajuda imediatamente: CVV, ligação gratuita no 188 (24 horas) ou cvv.org.br;
            em emergências, SAMU 192.
          </p>
        </article>

        {related.length > 0 && (
          <section style={{ maxWidth: 1000, margin: "4.5rem auto 0" }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.6rem", color: "#1B3A6B", textAlign: "center", marginBottom: "2rem" }}>
              Leia também
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
              {related.map((a) => <ArticleCard key={a.slug} article={a} />)}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
