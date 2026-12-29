// Static hosts (GitHub Pages) only serve files that exist. Copy the built index.html
// into one folder per known route so every URL answers 200 instead of the 404 fallback.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { join } from "node:path";

const dist = "dist";
const content = JSON.parse(readFileSync("src/data/content.json", "utf8"));
const decode = (s) => { try { return decodeURIComponent(s); } catch { return s; } };

const routes = [
  "sobre-nosotros", "servicios", "desarrollo-con-ia", "por-qué-elegir-mil990", "contacto", "blog", "privacy",
  ...content.services.map((s) => `servicios/${decode(s.slug)}`),
  ...content.posts.map((p) => `blog/${decode(p.slug)}`),
];

const html = readFileSync(join(dist, "index.html"), "utf8");
for (const route of routes) {
  mkdirSync(join(dist, route), { recursive: true });
  writeFileSync(join(dist, route, "index.html"), html);
}
copyFileSync(join(dist, "index.html"), join(dist, "404.html"));
console.log(`prerendered ${routes.length} routes + 404.html`);
