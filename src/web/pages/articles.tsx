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
      <main className="sec sec-clara pagina">
        <div className="faixa">
          <h1>Conteúdo sobre saúde mental</h1>
          <p className="intro">
            Textos para entender melhor emoções, comportamentos e como funciona a psicoterapia baseada em evidências.
          </p>
          <div className="artigos">
            {articles.map((a) => <ArticleCard key={a.slug} article={a} titulo="h2" />)}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
