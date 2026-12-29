// Build-time renderer: turns each route into static HTML (see scripts/prerender.mjs).
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App.jsx";

export { ROUTES, INDEXABLE_ROUTES, pageMeta, headHtml, absUrl } from "./seo/meta.js";
export { posts, services } from "./data/content.js";

export function render(url) {
  const basename = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";
  return renderToString(
    <StaticRouter location={basename === "/" ? url : basename + url} basename={basename}>
      <App />
    </StaticRouter>,
  );
}
