// Single source of truth for per-page SEO: title, description, canonical, social tags and JSON-LD.
// Pure module (no DOM) so it runs both in the browser and in the build-time prerender.
import { CONTACT, SITE_URL } from "../data/site";
import { findPost, findService, posts, services } from "../data/content";

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;
const DEFAULT_IMAGE = "/img/gi-69a870d067bf0.jpg";
const HOME_SECTIONS = ["sobre-nosotros", "servicios", "desarrollo-con-ia", "por-qué-elegir-mil990", "contacto"];

const decode = (s) => { try { return decodeURIComponent(s); } catch { return s; } };
/** "/blog/x" | "/blog/x/" | encoded → decoded "/blog/x/" (root stays "/") */
export const normalizePath = (pathname) => {
  const p = decode(pathname || "/").replace(/\/+$/, "");
  return p === "" ? "/" : `${p}/`;
};
export const absUrl = (path) => SITE_URL + encodeURI(path);
// Social networks prefer JPG/PNG: on-page images may be WebP, the JPG twin stays in public/img.
const ogImage = (img) => absUrl((img || DEFAULT_IMAGE).replace(/\.webp$/, ".jpg"));

export const SERVICE_COPY = {
  "marketing-digital": {
    name: "Marketing digital",
    description: "Growth marketing, social media, community management, publicidad en Meta, TikTok y Google Ads, funnels de conversión y email marketing a medida.",
  },
  "generacion-de-contenido": {
    name: "Generación de contenido",
    description: "Estrategia de contenidos, fotografía profesional, video y reels, video con dron, diseño gráfico y motion graphics para que tu marca comunique con identidad.",
  },
  "diseño-y-desarrollo-web": {
    name: "Diseño y desarrollo web",
    description: "Diseño y desarrollo de sitios web, landing pages, e-commerce y aplicaciones móviles, con foco en experiencia de usuario (UX/UI) y resultados.",
  },
};

const HOME_TITLE = "MIL990 | Agencia de marketing digital y SEO a medida";
const HOME_DESCRIPTION =
  "MIL990 impulsa tu marca con branding, redes sociales, publicidad online, SEO y bots con IA para WhatsApp. Más visibilidad, más clientes, mejores conversiones.";

export const organization = () => ({
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: "MIL990",
  alternateName: "MIL990 Agencia de marketing digital",
  url: `${SITE_URL}/`,
  logo: { "@type": "ImageObject", url: absUrl("/img/logo.png") },
  image: ogImage(DEFAULT_IMAGE),
  description:
    "Agencia de marketing digital: estrategia, creatividad y tecnología. Marketing digital, generación de contenido, diseño y desarrollo web, y desarrollo con IA (bots inteligentes para WhatsApp).",
  telephone: "+54 9 11 2508-1828",
  email: CONTACT.email,
  sameAs: [CONTACT.instagram, CONTACT.linkedin],
  areaServed: { "@type": "Country", name: "Argentina" },
  inLanguage: "es-AR",
  knowsAbout: [
    "Marketing digital", "Growth marketing", "Social media management", "Community management",
    "Publicidad en Meta Ads, TikTok Ads y Google Ads", "SEO", "Generación de contenido", "Diseño web",
    "Desarrollo web", "E-commerce", "Chatbots con inteligencia artificial para WhatsApp",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+54 9 11 2508-1828",
    email: CONTACT.email,
    contactType: "customer service",
    availableLanguage: ["es"],
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios de MIL990",
    itemListElement: [
      ...services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: SERVICE_COPY[decode(s.slug)]?.name ?? s.title, url: absUrl(`/servicios/${decode(s.slug)}/`) },
      })),
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Desarrollo con IA: bot inteligente para tu negocio (WhatsApp)", url: `${SITE_URL}/#desarrollo-con-ia` } },
    ],
  },
});

const website = () => ({ "@type": "WebSite", "@id": SITE_ID, url: `${SITE_URL}/`, name: "MIL990", inLanguage: "es-AR", publisher: { "@id": ORG_ID } });

const breadcrumbs = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absUrl(it.path) })),
});

/** Every route the site serves (decoded, trailing slash). */
export const ROUTES = [
  "/",
  ...HOME_SECTIONS.map((s) => `/${s}/`),
  "/blog/",
  "/privacy/",
  ...services.map((s) => `/servicios/${decode(s.slug)}/`),
  ...posts.map((p) => `/blog/${decode(p.slug)}/`),
];
/** Routes that are their own canonical page (go into the sitemap). */
export const INDEXABLE_ROUTES = ROUTES.filter((r) => !HOME_SECTIONS.some((s) => r === `/${s}/`));

export function pageMeta(pathname) {
  const path = normalizePath(pathname);
  const base = { type: "website", image: ogImage(), noindex: false, canonical: absUrl(path) };
  const withGraph = (meta, extra = []) => ({ ...meta, jsonLd: { "@context": "https://schema.org", "@graph": [organization(), website(), ...extra] } });

  if (path === "/" || HOME_SECTIONS.some((s) => path === `/${s}/`)) {
    return withGraph({ ...base, title: HOME_TITLE, description: HOME_DESCRIPTION, canonical: `${SITE_URL}/` });
  }
  if (path === "/blog/") {
    return withGraph({ ...base, title: "Blog de marketing digital - MIL990", description: "Ideas, estrategia y marketing digital desde la mirada de MIL990: publicidad, SEO, Google Maps, contenido y experiencia del cliente." },
      [breadcrumbs([{ name: "Inicio", path: "/" }, { name: "Blog", path: "/blog/" }])]);
  }
  if (path === "/privacy/") {
    return withGraph({ ...base, title: "Privacidad - MIL990", description: "Política de privacidad de MIL990: qué datos recibimos por el formulario de contacto y WhatsApp y cómo los usamos." });
  }
  const svc = path.match(/^\/servicios\/([^/]+)\/$/) && findService(path.split("/")[2]);
  if (svc) {
    const copy = SERVICE_COPY[decode(svc.slug)] ?? { name: svc.title, description: svc.description };
    return withGraph({ ...base, title: `${copy.name} - MIL990`, description: copy.description, image: ogImage(svc.image) }, [
      { "@type": "Service", name: copy.name, description: copy.description, url: base.canonical, provider: { "@id": ORG_ID }, areaServed: { "@type": "Country", name: "Argentina" }, image: ogImage(svc.image) },
      breadcrumbs([{ name: "Inicio", path: "/" }, { name: "Servicios", path: "/#servicios" }, { name: copy.name, path }]),
    ]);
  }
  const post = path.match(/^\/blog\/([^/]+)\/$/) && findPost(path.split("/")[2]);
  if (post) {
    return withGraph({ ...base, type: "article", title: `${post.title} - MIL990`, description: post.description, image: ogImage(post.image), published: post.date }, [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        image: ogImage(post.image),
        datePublished: post.date,
        dateModified: post.date,
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        mainEntityOfPage: base.canonical,
        url: base.canonical,
        inLanguage: "es-AR",
        keywords: post.tags.join(", "),
      },
      breadcrumbs([{ name: "Inicio", path: "/" }, { name: "Blog", path: "/blog/" }, { name: post.title, path }]),
    ]);
  }
  return { ...base, title: "Página no encontrada - MIL990", description: "La página que buscás no existe.", noindex: true, jsonLd: null };
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Head tags as an HTML string (used by the prerender). */
export function headHtml(m) {
  const tags = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta name="robots" content="${m.noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}" />`,
    `<link rel="canonical" href="${esc(m.canonical)}" />`,
    `<meta property="og:site_name" content="MIL990" />`,
    `<meta property="og:locale" content="es_AR" />`,
    `<meta property="og:type" content="${m.type}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${esc(m.canonical)}" />`,
    `<meta property="og:image" content="${esc(m.image)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${esc(m.image)}" />`,
  ];
  if (m.published) tags.push(`<meta property="article:published_time" content="${m.published}" />`);
  if (m.jsonLd) tags.push(`<script type="application/ld+json">${JSON.stringify(m.jsonLd).replace(/</g, "\\u003c")}</script>`);
  return tags.join("\n    ");
}
