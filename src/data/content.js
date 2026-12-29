import content from "./content.json";
import { asset, withBase } from "../lib/asset";

const prep = (x) => ({ ...x, image: asset(x.image), html: withBase(x.html) });

// Slugs are stored URL-encoded (as on the old site); route params may arrive decoded.
const same = (a, b) => {
  const norm = (s) => { try { return decodeURIComponent(s); } catch { return s; } };
  return norm(a) === norm(b);
};

export const services = content.services.map(prep);
export const posts = content.posts.map(prep).sort((a, b) => b.date.localeCompare(a.date));

export const findService = (slug) => services.find((s) => same(s.slug, slug));
export const findPost = (slug) => posts.find((p) => same(p.slug, slug));

const MONTHS = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
export function formatDate(iso) {
  const [y, m, d] = iso.split("-");
  return `${d} ${MONTHS[Number(m) - 1]} ${y}`;
}
