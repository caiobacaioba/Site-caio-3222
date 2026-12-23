/** Versão do site que roda na construção, para gerar cada página já com o texto. */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "./app.tsx";

export { SITE_URL } from "./lib/seo";
export { pages, notFoundMeta } from "./lib/pages";

export function render(path: string) {
  return renderToString(
    <StrictMode>
      <Router ssrPath={path}>
        <App />
      </Router>
    </StrictMode>,
  );
}
