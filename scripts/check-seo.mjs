// Fails the build when a prerendered page is not crawlable: run after `npm run build`.
// Checks every dist/**/index.html: title, description, canonical, one <h1>, JSON-LD, real
// rendered text, local images that exist; plus sitemap.xml, robots.txt and llms.txt.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, sep } from "node:path";

const DIST = "dist";
const SITE = "https://www.mil990.com";
const HOME_ALIASES = ["sobre-nosotros", "servicios", "desarrollo-con-ia", "por-qué-elegir-mil990", "contacto"];
const errors = [];
const fail = (page, msg) => errors.push(`${page}: ${msg}`);

const htmlFiles = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? htmlFiles(p) : f === "index.html" ? [p] : [];
});
const pick = (html, re) => (html.match(re) || [])[1];
const textOf = (html) => html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

const titles = new Map();
for (const file of htmlFiles(DIST)) {
  const route = "/" + relative(DIST, file).split(sep).slice(0, -1).join("/") + (file === join(DIST, "index.html") ? "" : "/");
  const html = readFileSync(file, "utf8");
  const isAlias = HOME_ALIASES.some((a) => route === `/${a}/`);

  const title = pick(html, /<title>([^<]*)<\/title>/);
  if (!title) fail(route, "missing <title>");
  else if (!isAlias) {
    if (titles.has(title)) fail(route, `duplicate title (also ${titles.get(title)})`);
    titles.set(title, route);
  }
  const desc = pick(html, /<meta name="description" content="([^"]*)"/);
  if (!desc || desc.length < 50 || desc.length > 170) fail(route, `description length ${desc?.length ?? 0} (want 50-170)`);

  const canonical = pick(html, /<link rel="canonical" href="([^"]*)"/);
  const expected = isAlias ? `${SITE}/` : SITE + encodeURI(route);
  if (canonical !== expected) fail(route, `canonical ${canonical} != ${expected}`);
  if (!/<meta property="og:image" content="https:\/\/[^"]+\.(jpg|png)"/.test(html)) fail(route, "og:image must be an absolute jpg/png");

  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) fail(route, `${h1s} <h1> elements (want 1)`);

  const ld = pick(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  try {
    const graph = JSON.parse(ld)["@graph"];
    if (!graph.some((n) => n["@type"] === "ProfessionalService")) fail(route, "JSON-LD without organization");
    if (route.startsWith("/blog/") && route !== "/blog/" && !graph.some((n) => n["@type"] === "BlogPosting")) fail(route, "post without BlogPosting");
    if (route.startsWith("/servicios/") && !isAlias && !graph.some((n) => n["@type"] === "Service")) fail(route, "service without Service");
  } catch { fail(route, "missing or invalid JSON-LD"); }

  const words = textOf(html).split(" ").length;
  if (words < 80) fail(route, `only ${words} words without JavaScript`);

  for (const img of new Set(html.match(/\/img\/[A-Za-z0-9_./-]+\.(webp|jpg|png)/g) || [])) {
    if (!existsSync(join(DIST, img))) fail(route, `missing image ${img}`);
  }
}

const notFound = readFileSync(join(DIST, "404.html"), "utf8");
if (!notFound.includes('content="noindex')) fail("/404.html", "404 page must be noindex");

const sitemap = readFileSync(join(DIST, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (locs.length < 10) fail("sitemap.xml", `only ${locs.length} urls`);
for (const loc of locs) {
  const path = decodeURI(loc.slice(SITE.length));
  if (!path.endsWith("/")) fail("sitemap.xml", `${loc} without trailing slash`);
  if (!existsSync(join(DIST, path, "index.html"))) fail("sitemap.xml", `${loc} has no page`);
}
const robots = readFileSync(join(DIST, "robots.txt"), "utf8");
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) fail("robots.txt", "missing Sitemap line");
if (/Disallow:\s*\/\s*$/m.test(robots)) fail("robots.txt", "blocks the whole site");
if (!existsSync(join(DIST, "llms.txt"))) fail("llms.txt", "missing");

if (errors.length) {
  console.error(`SEO check failed (${errors.length}):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`SEO check passed: ${titles.size} canonical pages, ${locs.length} sitemap urls`);
