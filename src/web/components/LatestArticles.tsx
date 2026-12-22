import { Link } from "wouter";
import { ArticleCard } from "./ArticleCard";
import { articles } from "../content/articles";

export function LatestArticles() {
  if (articles.length === 0) return null;
  return (
    <section id="artigos" className="sec sec-clara">
      <div className="faixa">
        <div className="titulo-linha">
          <h2>Conteúdo para entender melhor</h2>
          <Link href="/artigos" className="elo">Ver todos os artigos</Link>
        </div>
        <div className="artigos">
          {articles.slice(0, 3).map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
      </div>
    </section>
  );
}
