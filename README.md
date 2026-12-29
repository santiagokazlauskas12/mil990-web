# mil990-web

Migration of [www.mil990.com](https://www.mil990.com) (previously on Site123) to React + Vite + Tailwind 4,
with a new "Desarrollo con IA" section that uses milo's icons and brand assets.

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
```

## Structure

- `src/components/sections/`: home sections (Hero, About, Services, Partners, AiDevelopment, Why, Contact, BlogGrid).
- `src/pages/`: Home, ServicePage (`/servicios/:slug`), BlogIndex (`/blog`), BlogPost (`/blog/:slug`), Privacy, NotFound.
- `src/data/site.js`: contact details, navigation, service cards, "why us" items.
- `src/data/content.json`: service pages and blog posts extracted from the old site (pre-sanitized HTML).
- `public/img/`: self-hosted images (original IDs as filenames); `public/img/milo/`: milo assets.

## URLs

The old Site123 URLs keep working: `/sobre-nosotros`, `/servicios`, `/por-qu%C3%A9-elegir-mil990` and `/contacto`
render the home page and scroll to their section. `/servicios/<slug>`, `/blog/<slug>` and `/privacy` are pages.

## Contact form

The site has no backend: the form validates its fields and opens WhatsApp (+54 9 11 2508-1828) with the message prefilled.

## Deploy

- **GitHub Pages** (current): every push to `main` runs `.github/workflows/deploy-pages.yml`, which builds with
  `BASE_PATH=/<repo>/` and publishes `dist/` (with `404.html` as SPA fallback).
- **Own domain / Vercel**: build with the default base (`npm run build`, base `/`). `vercel.json` rewrites every
  route to the SPA. When pointing www.mil990.com at GitHub Pages, change `BASE_PATH` in the workflow to `/`.
- `BASE_PATH` is read in `vite.config.js`; images and CMS links go through `src/lib/asset.js` so they follow it.
