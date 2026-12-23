import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { ArticleCard } from "../components/ArticleCard";
import { articles } from "../content/articles";
import { articlesMeta } from "../lib/pages";
import { usePageMeta } from "../lib/seo";

export default function ArticlesPage() {
  usePageMeta(articlesMeta, { scrollTop: true });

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
