// Post-build step: render every route to static HTML with its own head tags, and write
// sitemap.xml, robots.txt and llms.txt. Needs `vite build --ssr src/entry-server.jsx --outDir dist-ssr` first.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const dist = resolve("dist");
const ssr = await import(pathToFileURL(resolve("dist-ssr/entry-server.js")).href);
const { render, ROUTES, INDEXABLE_ROUTES, pageMeta, headHtml, absUrl, posts, services } = ssr;
const SITE = "https://www.mil990.com";

const template = readFileSync(join(dist, "index.html"), "utf8");
const page = (url) => {
  const meta = pageMeta(url);
  return template
    // Replacer functions: rendered content may contain "$&"-like sequences that string replacement would expand.
    .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, () => headHtml(meta))
    .replace('<div id="root"></div>', () => `<div id="root">${render(url)}</div>`);
};

for (const route of ROUTES) {
  const dir = join(dist, route);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), page(route));
}
writeFileSync(join(dist, "404.html"), page("/404-pagina-no-encontrada/"));

// sitemap.xml: canonical pages only, final URLs (trailing slash), lastmod from post dates
const today = new Date().toISOString().slice(0, 10);
const lastmod = (r) => {
  const post = posts.find((p) => r === `/blog/${decodeURIComponent(p.slug)}/`);
  if (post) return post.date;
  return today;
};
writeFileSync(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${INDEXABLE_ROUTES.map((r) => `  <url><loc>${absUrl(r)}</loc><lastmod>${lastmod(r)}</lastmod></url>`).join("\n")}
</urlset>
`);

// robots.txt: everything allowed, AI crawlers named explicitly so intent is unambiguous
const aiBots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Bingbot", "CCBot"];
writeFileSync(join(dist, "robots.txt"), `User-agent: *
Allow: /

# AI assistants and AI search engines are welcome to read and cite this site
${aiBots.map((b) => `User-agent: ${b}\nAllow: /`).join("\n\n")}

Sitemap: ${SITE}/sitemap.xml
`);

// llms.txt: plain-text summary for language models (https://llmstxt.org)
const strip = (html) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
writeFileSync(join(dist, "llms.txt"), `# MIL990

> Agencia de marketing digital argentina. Trabajamos el marketing desde un lugar estratégico y creativo: estrategia + creatividad + tecnología. Más de 10 años de experiencia en marketing digital. También desarrollamos bots inteligentes con IA para WhatsApp.

- Sitio: ${SITE}/
- WhatsApp / teléfono: +54 9 11 2508-1828
- Email: mil990.agencia@gmail.com
- Instagram: https://www.instagram.com/mil990.agencia
- LinkedIn: https://www.linkedin.com/company/mil990/

## Servicios

${services.map((s) => `- [${pageMeta(`/servicios/${decodeURIComponent(s.slug)}/`).title.replace(" - MIL990", "")}](${absUrl(`/servicios/${decodeURIComponent(s.slug)}/`)}): ${pageMeta(`/servicios/${decodeURIComponent(s.slug)}/`).description}`).join("\n")}
- [Desarrollo con IA](${SITE}/#desarrollo-con-ia): bots inteligentes para WhatsApp que aprenden cómo funciona tu negocio, responden al instante las 24 horas, toman reservas, turnos y pedidos, y derivan a una persona cuando hace falta. Tecnología de milo (https://www.mil0-app.com).

## Por qué MIL990

- Experiencia con criterio: más de 10 años en marketing digital, con una mirada actual, flexible y estratégica.
- Creatividad con sentido: creamos desde la idea y desde el análisis; la creatividad es una herramienta.
- Vínculos reales: trabajamos como socios estratégicos, como parte del equipo de cada marca.

## Blog

${posts.map((p) => `- [${p.title}](${absUrl(`/blog/${decodeURIComponent(p.slug)}/`)}) (${p.date}): ${p.description}`).join("\n")}

## Artículos completos

${posts.map((p) => `### ${p.title}\n\n${strip(p.html)}\n`).join("\n")}`);

rmSync(resolve("dist-ssr"), { recursive: true, force: true });
console.log(`prerendered ${ROUTES.length} routes + 404.html, sitemap (${INDEXABLE_ROUTES.length} urls), robots.txt, llms.txt`);
