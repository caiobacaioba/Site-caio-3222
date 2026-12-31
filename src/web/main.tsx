import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { Router } from "wouter";
import "./styles.css";
import App from "./app.tsx";
import { marcarLinksDoAnuncio } from "./lib/anuncio";

const root = document.getElementById("root")!;
const site = (
	<StrictMode>
		<Router>
			<App />
		</Router>
	</StrictMode>
);

// No site publicado a página já chega com o texto: o React só assume o que está lá.
// No modo de desenvolvimento ela chega vazia e é montada aqui.
if (root.hasChildNodes()) hydrateRoot(root, site);
else createRoot(root).render(site);

marcarLinksDoAnuncio();
