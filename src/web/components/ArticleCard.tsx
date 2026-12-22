import { Link } from "wouter";
import { type Article, formatDate } from "../content/articles";

export function ArticleCard({ article, titulo: Titulo = "h3" }: { article: Article; titulo?: "h2" | "h3" }) {
  return (
    <Link href={`/artigos/${article.slug}`} className="artigo">
      <Titulo>{article.title}</Titulo>
      <p>{article.description}</p>
      <span className="artigo-meta">
        {article.tags.join(", ")}. {formatDate(article.date)}, {article.readingMinutes} min de leitura
      </span>
    </Link>
  );
}
