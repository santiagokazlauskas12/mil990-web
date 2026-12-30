Feature: SEO/GEO phase 1 for www.mil990.com: make every page readable without JavaScript, with its own metadata,
structured data, AI-crawler access and lighter images. Branch feat/seo-phase1.

## Specs
- S1: Static prerendering: every route's HTML contains its full rendered content (no JS needed to read it).
- S2: Per-page <title>, meta description, canonical (trailing slash, https://www.mil990.com), Open Graph/Twitter tags; home-section aliases (/sobre-nosotros/ etc.) canonicalize to "/"; 404 page is noindex.
- S3: JSON-LD: Organization/ProfessionalService + WebSite (all pages), Service (service pages), BlogPosting (posts), BreadcrumbList (inner pages). Only real facts (no invented address).
- S4: sitemap.xml with final URLs (trailing slash) + lastmod; robots.txt explicitly allowing AI crawlers; /llms.txt summary.
- S5: Lighter images (WebP for on-page images; JPG kept for og:image).
- S6: An automated check (scripts/check-seo.mjs) run in CI before deploy that fails if a page lacks unique title/description/canonical, valid JSON-LD or rendered content.
- S7: Measurement (Search Console, Bing Webmaster, analytics) needs user accounts → documented as pending, not faked.

## Tasks
- T1 (S1, S2, S3) SSR entry + prerender script + meta/JSON-LD module + hydration — inline — done
- T2 (S4) sitemap/robots/llms.txt generated at build — inline — done
- T3 (S5) WebP images — inline — done
- T4 (S6) check-seo script + CI step — inline — done
- T5 build, visual regression check, commit, merge, deploy, verify live — inline — done

## Log
- L1: User: "genial, ya sabes de q se trata la empres acomo podemos mejorar el ceo el geo y todo loq sea para obtener mas visitas?" → proposal (phases 1-4). User: "si" to Phase 1.
- L2: Audit evidence: every page served the home's title/description/canonical and ~10 words without JS; sitemap URLs without trailing slash (301); 3.5MB images; no JSON-LD.
- L3: Verified locally: blog post 10→893 words without JS; unique title/description/canonical per page; JSON-LD (ProfessionalService, WebSite, Service/BlogPosting, BreadcrumbList); one h1 per page; images 2.4MB→0.76MB; hydration console clean; layout metrics unchanged vs original (desktop 6905 vs 6898, mobile 9320 vs 9326); check-seo passes (12 pages, 12 sitemap urls) and caught 7 too-long descriptions on first run.
- L4: Native review approved (lineage review-718f2e7b194a3780). Follow-up fixes for advisory findings: build-time year (hydration), replacer functions in prerender, SSR basename prefix for sub-path builds, remove stale article:published_time. Not done (noted): alias list duplicated in check-seo; non-post lastmod = build date.
- L5: Live on www.mil990.com (run 52613646812): CI SEO check passed, post serves 893 words + own title/canonical, robots/llms/sitemap/webp 200, http→https 301. Pending user: Search Console, Bing Webmaster, Google Business Profile.
