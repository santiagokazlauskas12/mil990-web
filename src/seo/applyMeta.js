// Browser side: keep head tags in sync with pageMeta() on client-side navigation.
const setMeta = (attr, key, content) => {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) { tag = document.createElement("meta"); tag.setAttribute(attr, key); document.head.appendChild(tag); }
  tag.setAttribute("content", content);
};

export function applyMeta(m) {
  document.title = m.title;
  setMeta("name", "description", m.description);
  setMeta("name", "robots", m.noindex ? "noindex, follow" : "index, follow, max-image-preview:large");
  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.appendChild(canonical); }
  canonical.href = m.canonical;
  for (const [k, v] of [["og:type", m.type], ["og:title", m.title], ["og:description", m.description], ["og:url", m.canonical], ["og:image", m.image]]) setMeta("property", k, v);
  for (const [k, v] of [["twitter:title", m.title], ["twitter:description", m.description], ["twitter:image", m.image]]) setMeta("name", k, v);
  const published = document.head.querySelector('meta[property="article:published_time"]');
  if (m.published) setMeta("property", "article:published_time", m.published);
  else published?.remove();
  let ld = document.head.querySelector('script[type="application/ld+json"]');
  if (m.jsonLd) {
    if (!ld) { ld = document.createElement("script"); ld.type = "application/ld+json"; document.head.appendChild(ld); }
    ld.textContent = JSON.stringify(m.jsonLd);
  } else ld?.remove();
}
