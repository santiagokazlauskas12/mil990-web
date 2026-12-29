import { useEffect } from "react";

const BASE_URL = "https://www.mil990.com";
const DEFAULT_IMAGE = `${BASE_URL}/img/gi-69a870d067bf0.jpg`;

function setMetaTag(attr, key, content) {
  let tag = document.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function setCanonical(href) {
  let tag = document.querySelector('link[rel="canonical"]');
  if (!tag) {
    tag = document.createElement("link");
    tag.setAttribute("rel", "canonical");
    document.head.appendChild(tag);
  }
  tag.setAttribute("href", href);
}

export default function useSeo({ title, description, path = "/", image = DEFAULT_IMAGE }) {
  useEffect(() => {
    const url = `${BASE_URL}${path}`;

    if (title) document.title = title;
    if (description) setMetaTag("name", "description", description);

    setCanonical(url);

    setMetaTag("property", "og:url", url);
    if (title) setMetaTag("property", "og:title", title);
    if (description) setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:image", image);

    if (title) setMetaTag("name", "twitter:title", title);
    if (description) setMetaTag("name", "twitter:description", description);
    setMetaTag("name", "twitter:image", image);
  }, [title, description, path, image]);
}
