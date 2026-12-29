import { useMemo } from "react";
import { Link, useParams } from "wouter";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Markdown } from "../components/Markdown";
import { ArticleCard } from "../components/ArticleCard";
import { articles, getArticle, formatDate, type Article } from "../content/articles";
import { articleMeta } from "../lib/pages";
import { usePageMeta } from "../lib/seo";
import { whatsappLink } from "../lib/whatsapp";
import NotFound from "./not-found";

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = getArticle(slug);
  return article ? <ArticleView article={article} /> : <NotFound />;
}

function ArticleView({ article }: { article: Article }) {
  usePageMeta(useMemo(() => articleMeta(article), [article]), { scrollTop: true });

  const outros = articles.filter((a) => a.slug !== article.slug);
  const related = article.related
    ? article.related.map((slug) => outros.find((a) => a.slug === slug)).filter((a) => !!a)
    : outros.slice(0, 3);
  const small = { fontFamily: "var(--fonte-texto)", fontSize: "0.95rem", color: "#475569" };

  return (
    <>
      <Navbar />
      <main style={{ background: "#fff", padding: "7.5rem 1.5rem 5rem" }}>
        <article style={{ maxWidth: 740, margin: "0 auto" }}>
          <nav aria-label="Trilha de navegação" style={{ ...small, marginBottom: "1.5rem" }}>
            <a href="/" style={{ color: "#1B3A6B" }}>Início</a>
            {" / "}
            <Link href="/artigos" style={{ color: "#1B3A6B" }}>Artigos</Link>
          </nav>

          <h1 style={{ fontFamily: "var(--fonte-titulo)", fontSize: "clamp(2rem, 4vw, 2.75rem)", fontWeight: 700, color: "#0F2547", lineHeight: 1.2, marginBottom: "1.25rem" }}>
            {article.title}
          </h1>

          <p style={{ ...small, paddingBottom: "1.5rem", marginBottom: "2rem", borderBottom: "1px solid #A9C6D8" }}>
            Por <a href="/#sobre" style={{ color: "#1B3A6B", fontWeight: 700 }}>Caio Augusto Ferreira</a>, psicólogo (CRP 04/79361), em{" "}
            <time dateTime={article.date}>{formatDate(article.date)}</time>
            {article.updated && <>, atualizado em <time dateTime={article.updated}>{formatDate(article.updated)}</time></>}. {article.readingMinutes} min de leitura. Temas: {article.tags.join(", ")}.
          </p>

          <Markdown source={article.content} />

          {/* CTA */}
          <div style={{ marginTop: "3rem", background: "#DAEAF5", borderRadius: "0.75rem", padding: "2.25rem" }}>
            <h2 style={{ fontFamily: "var(--fonte-titulo)", fontSize: "1.5rem", color: "#0F2547", marginBottom: "0.75rem" }}>
              Quer conversar sobre isso?
            </h2>
            <p style={{ fontFamily: "var(--fonte-texto)", color: "#334155", lineHeight: 1.7, marginBottom: "1.5rem" }}>
              Atendimento presencial no Eldorado, em Contagem – MG, e online para todo o Brasil.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"
                style={{ background: "#1B3A6B", color: "#fff", padding: "0.9rem 1.75rem", borderRadius: "3rem", fontFamily: "var(--fonte-texto)", fontWeight: 500, textDecoration: "none" }}>
                Falar no WhatsApp
              </a>
              <a href="https://calendar.app.google/cN7tgHSpYenPhZpm8" target="_blank" rel="noopener noreferrer"
                style={{ background: "transparent", color: "#1B3A6B", padding: "0.9rem 1.75rem", borderRadius: "3rem", border: "2px solid #1B3A6B", fontFamily: "var(--fonte-texto)", fontWeight: 500, textDecoration: "none" }}>
                Ver horários
              </a>
            </div>
          </div>

          <p style={{ fontFamily: "var(--fonte-texto)", fontSize: "0.95rem", color: "#475569", lineHeight: 1.7, marginTop: "2rem" }}>
            Este conteúdo é informativo e não substitui uma avaliação profissional. Se você estiver em sofrimento intenso
            ou pensando em se machucar, procure ajuda imediatamente: CVV, ligação gratuita no 188 (24 horas) ou cvv.org.br;
            em emergências, SAMU 192.
          </p>
        </article>

        {related.length > 0 && (
          <section style={{ maxWidth: 1000, margin: "4.5rem auto 0" }}>
            <h2 style={{ fontFamily: "var(--fonte-titulo)", fontSize: "1.6rem", color: "#0F2547", marginBottom: "1.5rem" }}>
              Leia também
            </h2>
            <div className="artigos">
              {related.map((a) => <ArticleCard key={a.slug} article={a} />)}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
