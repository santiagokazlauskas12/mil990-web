import { Link } from "react-router-dom";
import { CenteredTitle } from "./SectionTitle";

// Breadcrumb + centered title, like the original inner pages.
export default function PageHeader({ title, crumbs = [] }) {
  return (
    <div className="mx-auto max-w-4xl px-6 pt-10 md:pt-14">
      <nav className="mb-8 text-[14px] text-neutral-400" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-white">Página de inicio</Link>
        {crumbs.map((c) => (
          <span key={c.label}> / {c.to ? <Link to={c.to} className="hover:text-white">{c.label}</Link> : <span className="text-neutral-200">{c.label}</span>}</span>
        ))}
      </nav>
      <CenteredTitle as="h1">{title}</CenteredTitle>
    </div>
  );
}
