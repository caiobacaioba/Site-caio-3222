import { articles, type Article } from "../content/articles";
import { services, type Service } from "../content/services";
import { PREVIEW_IMAGE, SITE_URL, type PageMeta } from "./seo";

/**
 * Título, descrição, endereço e dados estruturados de cada página, num lugar só.
 * Usado no navegador (ao trocar de página) e na construção do site
 * (vite/plugins/prerender-plugin.ts), que gera um arquivo pronto por página.
 */

/** O mesmo Caio descrito no index.html: o "@id" igual diz ao Google que é uma pessoa só. */
const AUTHOR = {
  "@type": "Person",
  "@id": `${SITE_URL}/#caio`,
  name: "Caio Augusto Ferreira",
  jobTitle: "Psicólogo",
  identifier: { "@type": "PropertyValue", propertyID: "CRP", value: "04/79361" },
  url: `${SITE_URL}/`,
};

const PROVIDER = {
  "@type": "MedicalBusiness",
  "@id": `${SITE_URL}/#consultorio`,
  name: "Psicólogo Caio Augusto Ferreira",
  url: `${SITE_URL}/`,
  telephone: "+55-31-99887-9744",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. João César de Oliveira, 1632",
    addressLocality: "Contagem",
    addressRegion: "MG",
    postalCode: "32310-000",
    addressCountry: "BR",
  },
};

function breadcrumb(...items: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.name, item: i.url })),
  };
}

export const homeMeta: PageMeta = {
  title: "Psicólogo em Contagem – MG | Caio Augusto Ferreira",
  description:
    "Psicólogo em Contagem (Eldorado). TCC para adolescentes e adultos: ansiedade, depressão, TOC, TDAH e autoestima. Presencial e online. CRP 04/79361.",
  path: "/",
};

export const articlesMeta: PageMeta = {
  title: "Artigos sobre saúde mental | Psicólogo Caio Augusto",
  description:
    "Ansiedade, procrastinação, metas, sono, regulação emocional e TCC em textos com base técnica do psicólogo Caio Augusto Ferreira, CRP 04/79361, de Contagem.",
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
};

/** O Google corta títulos com mais de ~60 letras: o nome só entra quando cabe. */
function articleTitle(title: string) {
  const withName = `${title} | Caio Augusto`;
  return withName.length <= 60 ? withName : title;
}

export function articleMeta(article: Article): PageMeta {
  const path = `/artigos/${article.slug}`;
  const url = SITE_URL + path;
  return {
    title: articleTitle(article.title),
    description: article.description,
    path,
    type: "article",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BlogPosting",
          headline: article.title,
          description: article.description,
          datePublished: article.date,
          dateModified: article.updated ?? article.date,
          inLanguage: "pt-BR",
          mainEntityOfPage: url,
          url,
          image: PREVIEW_IMAGE,
          author: AUTHOR,
          publisher: AUTHOR,
          keywords: article.tags.join(", "),
        },
        breadcrumb(
          { name: "Início", url: `${SITE_URL}/` },
          { name: "Artigos", url: `${SITE_URL}/artigos` },
          { name: article.title, url },
        ),
      ],
    },
  };
}

export function serviceMeta(s: Service): PageMeta {
  const path = `/${s.slug}`;
  const url = SITE_URL + path;
  return {
    title: s.seoTitle,
    description: s.description,
    path,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          name: s.nome ?? `${s.h1} ${s.h1Accent}`,
          serviceType: s.serviceType,
          description: s.description,
          url,
          provider: PROVIDER,
          areaServed: s.areaServed.map((name) => ({ "@type": "Place", name })),
        },
        {
          "@type": "FAQPage",
          mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        },
        breadcrumb({ name: "Início", url: `${SITE_URL}/` }, { name: s.menuLabel, url }),
      ],
    },
  };
}

/** Página de erro: sem endereço próprio e fora do Google. */
export const notFoundMeta: PageMeta = {
  title: "Página não encontrada | Psicólogo Caio Augusto",
  description: "Esta página não existe ou mudou de endereço.",
  path: null,
};

/** Todas as páginas que existem. Artigos e atendimentos novos entram sozinhos. */
export const pages: { meta: PageMeta & { path: string }; lastmod?: string }[] = [
  { meta: homeMeta },
  ...services.map((s) => ({ meta: serviceMeta(s) })),
  { meta: articlesMeta, lastmod: articles.map((a) => a.updated ?? a.date).sort().at(-1) },
  ...articles.map((a) => ({ meta: articleMeta(a), lastmod: a.updated ?? a.date })),
].map((p) => ({ ...p, meta: { ...p.meta, path: p.meta.path ?? "/" } }));
