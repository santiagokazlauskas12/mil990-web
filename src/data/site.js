import { asset } from "../lib/asset";

export const SITE_URL = "https://www.mil990.com";

export const CONTACT = {
  phoneLabel: "+54-15-2508-1828 - Whatsapp",
  phoneHref: "tel:+54-15-2508-1828",
  whatsappNumber: "5491125081828",
  email: "mil990.agencia@gmail.com",
  instagram: "https://www.instagram.com/mil990.agencia",
  linkedin: "https://www.linkedin.com/company/mil990/",
};

export const whatsappLink = (text) =>
  `https://wa.me/${CONTACT.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

// Section anchors. `path` keeps the old Site123 URLs working.
export const NAV_LEFT = [
  { label: "Página de inicio", id: "inicio", path: "/" },
  { label: "Sobre nosotros", id: "sobre-nosotros", path: "/sobre-nosotros/" },
  { label: "Servicios", id: "servicios", path: "/servicios/" },
  { label: "Desarrollo con IA", id: "desarrollo-con-ia", path: "/desarrollo-con-ia/" },
];
export const NAV_RIGHT = [
  { label: "¿Por qué elegir MIL990?", id: "por-que-elegir-mil990", path: "/por-qu%C3%A9-elegir-mil990/" },
  { label: "Contacto", id: "contacto", path: "/contacto/" },
  { label: "Blog", id: "blog", path: "/blog/" },
];
export const NAV = [...NAV_LEFT, ...NAV_RIGHT];

export const SERVICES = [
  {
    slug: "marketing-digital",
    title: "MARKETING DIGITAL",
    image: asset("/img/69a9b8fed75ee.webp"),
    items: [
      "-Growth Marketing",
      "-Social Media Management",
      "-Community Management",
      "-Publicidad Digital (Instagram, Facebook, TikTok, Google Ads)",
      "-Estrategia Digital & Funnels de Conversión",
      "-Email Marketing & Automatizaciones",
    ],
  },
  {
    slug: "generacion-de-contenido",
    title: "GENERACION DE CONTENIDO",
    image: asset("/img/69a9b8567edaf.webp"),
    items: [
      "Estrategia de Contenidos",
      "Fotografía Profesional",
      "Video y Reels",
      "Video con Dron",
      "Diseño Gráfico",
      "Animación y Motion Graphics",
    ],
  },
  {
    slug: "dise%C3%B1o-y-desarrollo-web",
    title: "DISEÑO Y DESARROLLO WEB",
    image: asset("/img/69a9b8c92764e.webp"),
    items: [
      "Diseño Web",
      "Desarrollo Web",
      "Landing Pages",
      "E-commerce",
      "Desarrollo de Aplicaciones Móviles",
      "Optimización UX/UI",
    ],
  },
];

export const WHY = [
  {
    title: "Experiencia con criterio",
    text: "Contamos con más de 10 años de experiencia en marketing digital, aplicada con una mirada actual, flexible y estratégica.",
    image: asset("/img/gi-69a9b7e95b305.webp"),
  },
  {
    title: "Creatividad con sentido",
    text: "Creamos desde la idea, pero también desde el análisis. La creatividad no es un adorno: es una herramienta.",
    image: asset("/img/gi-69a9b8004d9d6.webp"),
  },
  {
    title: "Vínculos reales",
    text: "Trabajamos desde la cercanía, la escucha y el compromiso. Nos involucramos en cada proyecto como parte del equipo.",
    image: asset("/img/gi-69a9b847d5ddd.webp"),
  },
];

// Order of the blog cards on the original home page (newest first)
export const HOME_POSTS = [
  "m%C3%A1s-presupuesto-no-arregla-la-falta-de-ideas",
  "la-gente-ya-no-busca-googlea",
  "7-big-things-a-start-up-must-have-to-succeed",
  "how-to-make-extra-money",
  "9-steps-to-starting-a-business",
  "10-rules-to-build-a-wildly-successful-business",
];
