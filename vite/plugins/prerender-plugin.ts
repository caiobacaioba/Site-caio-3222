import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import react from "@vitejs/plugin-react";
import { build, type Plugin } from "vite";

/**
 * Gera um arquivo HTML pronto para cada página (título, descrição, endereço e texto),
 * mais o 404.html e o sitemap.xml. Sem isto, todas as páginas saem do servidor iguais
 * à inicial e só mudam depois que o JavaScript roda, o que confunde o Google e faz os
 * links enviados por WhatsApp aparecerem com o título errado.
 *
 * Se algo falhar aqui, a construção para e o site publicado continua na versão anterior.
 */

type Meta = { title: string; description: string; path: string | null; type?: string; jsonLd?: object };
type ServerEntry = {
	SITE_URL: string;
	pages: { meta: Meta & { path: string }; lastmod?: string }[];
	notFoundMeta: Meta;
	render: (path: string) => string;
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Troca um trecho do modelo e para tudo se ele não existir exatamente uma vez. */
function swap(html: string, what: RegExp, by: string) {
	const found = html.match(new RegExp(what.source, `${what.flags}g`))?.length ?? 0;
	if (found !== 1) throw new Error(`prerender: esperava 1 trecho ${what} no index.html, achei ${found}`);
	return html.replace(what, () => by);
}

function fillTemplate(template: string, meta: Meta, body: string, siteUrl: string) {
	// O React põe no começo do corpo os avisos de imagem a carregar antes: o lugar deles é o <head>.
	const preloads = body.match(/^(?:<link rel="preload"[^>]*>)+/)?.[0] ?? "";
	const content = body.slice(preloads.length);
	const url = meta.path === null ? null : siteUrl + meta.path;

	let html = template;
	html = swap(html, /<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`);
	html = swap(html, /<meta name="description" content="[^"]*" ?\/?>/, `<meta name="description" content="${esc(meta.description)}">`);
	html = swap(html, /<meta property="og:title" content="[^"]*" ?\/?>/, `<meta property="og:title" content="${esc(meta.title)}">`);
	html = swap(html, /<meta property="og:description" content="[^"]*" ?\/?>/, `<meta property="og:description" content="${esc(meta.description)}">`);
	html = swap(html, /<meta property="og:type" content="[^"]*" ?\/?>/, `<meta property="og:type" content="${meta.type ?? "website"}">`);
	html = swap(html, /<meta property="og:url" content="[^"]*" ?\/?>/, url ? `<meta property="og:url" content="${url}">` : "");
	html = swap(html, /<link rel="canonical" href="[^"]*" ?\/?>/, url ? `<link rel="canonical" href="${url}">` : "");
	if (!url) html = swap(html, /<meta name="robots" content="[^"]*" ?\/?>/, `<meta name="robots" content="noindex">`);

	const jsonLd = meta.jsonLd
		? `<script type="application/ld+json" id="page-jsonld">${JSON.stringify(meta.jsonLd).replace(/</g, "\\u003c")}</script>`
		: "";
	html = swap(html, /<\/head>/, `${preloads}${jsonLd}</head>`);
	return swap(html, /<div id="root"><\/div>/, `<div id="root">${content}</div>`);
}

function sitemap({ pages, SITE_URL }: ServerEntry) {
	const urls = pages.map(({ meta, lastmod }) =>
		`  <url>\n    <loc>${SITE_URL}${meta.path}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ""}  </url>\n`);
	return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("")}</urlset>\n`;
}

export default function prerenderPlugin(): Plugin {
	let root = process.cwd();

	return {
		name: "prerender-plugin",
		apply: "build",
		applyToEnvironment: (environment) => environment.name === "client",
		configResolved(config) {
			root = config.root;
		},
		writeBundle: {
			order: "post",
			sequential: true,
			async handler(options) {
				const outDir = options.dir!;
				const serverDir = path.resolve(root, "node_modules/.prerender");
				await build({
					configFile: false,
					root,
					logLevel: "warn",
					plugins: [react()],
					resolve: { alias: { "@": path.resolve(root, "src/web") } },
					build: { ssr: "src/web/entry-server.tsx", outDir: serverDir, emptyOutDir: true, copyPublicDir: false },
				});
				const entry = (await import(pathToFileURL(path.join(serverDir, "entry-server.js")).href)) as ServerEntry;
				const template = await fs.readFile(path.join(outDir, "index.html"), "utf-8");

				const write = async (file: string, meta: Meta, at: string) => {
					const body = entry.render(at);
					const h1 = body.match(/<h1[\s>]/g)?.length ?? 0;
					if (h1 !== 1) throw new Error(`prerender: ${at} deveria ter 1 título principal (h1), tem ${h1}`);
					const target = path.join(outDir, file);
					await fs.mkdir(path.dirname(target), { recursive: true });
					await fs.writeFile(target, fillTemplate(template, meta, body, entry.SITE_URL));
				};

				for (const { meta } of entry.pages) await write(path.join(meta.path, "index.html"), meta, meta.path);
				await write("404.html", entry.notFoundMeta, "/404");
				await fs.writeFile(path.join(outDir, "sitemap.xml"), sitemap(entry));
				this.info(`${entry.pages.length} páginas prontas, 404.html e sitemap.xml`);
			},
		},
	};
}
