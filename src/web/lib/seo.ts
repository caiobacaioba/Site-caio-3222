import { useEffect } from "react";

export const SITE_URL = "https://psicaioaugusto.com.br";

/** Imagem que aparece quando alguém envia um link do site (a mesma do index.html). */
export const PREVIEW_IMAGE = `${SITE_URL}/caio-augusto-psicologo-contagem.jpg`;

export type PageMeta = {
  title: string;
  description: string;
  /** Endereço da página, começando com "/". null = página de erro, que não deve ir para o Google. */
  path: string | null;
  type?: "website" | "article";
  jsonLd?: object;
};

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/** Updates title, description, canonical, Open Graph and optional JSON-LD for the current page. */
export function applyPageMeta({ title, description, path, type = "website", jsonLd }: PageMeta) {
  document.title = title;
  setMeta("name", "description", description);
  setMeta("name", "robots", path === null ? "noindex" : "index, follow");
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", description);
  setMeta("property", "og:type", type);

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (path === null) {
    canonical?.remove();
    document.head.querySelector('meta[property="og:url"]')?.remove();
  } else {
    const url = SITE_URL + path;
    setMeta("property", "og:url", url);
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }

  document.getElementById("page-jsonld")?.remove();
  if (jsonLd) {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "page-jsonld";
    script.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(script);
  }
}

let firstPage = true;

/**
 * Applies a page's metadata when it opens (needed when the visitor moves between pages without a reload).
 * scrollTop: start the new page from the top. Skipped on the first page of the visit, which arrives
 * ready to read: the visitor may already be scrolling when this code runs.
 */
export function usePageMeta(meta: PageMeta, { scrollTop = false } = {}) {
  useEffect(() => {
    applyPageMeta(meta);
    if (scrollTop && !firstPage) window.scrollTo(0, 0);
    firstPage = false;
  }, [meta, scrollTop]);
}
