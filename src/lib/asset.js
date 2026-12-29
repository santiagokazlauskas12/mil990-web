// The site can be served from a sub-path (e.g. GitHub Pages: /mil990-web/).
// Vite exposes that base as import.meta.env.BASE_URL ("/" by default).
export const BASE = import.meta.env.BASE_URL;

/** Prefix a root-absolute public path ("/img/x.jpg") with the deploy base. */
export const asset = (path) => (path.startsWith("/") ? BASE + path.slice(1) : path);

/** Rewrite root-absolute src/href attributes inside CMS HTML to include the base. */
export const withBase = (html) => (BASE === "/" ? html : html.replace(/(src|href)="\/(?!\/)/g, `$1="${BASE}`));
