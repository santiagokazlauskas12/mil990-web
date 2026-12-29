import { Link, useParams } from "react-router-dom";
import { findService } from "../data/content";
import PageHeader from "../components/PageHeader";
import NotFound from "./NotFound";

export default function ServicePage() {
  const { slug } = useParams();
  const service = findService(slug);
  if (!service) return <NotFound />;
  return (
    <article className="pb-20">
      <PageHeader title={service.title} crumbs={[{ label: "Servicios", to: "/servicios/" }, { label: service.title }]} />
      <div className="mx-auto mt-10 max-w-3xl px-6">
        <img src={service.image} alt={service.title} className="w-full rounded-sm" />
        <div className="prose-mil mt-8" dangerouslySetInnerHTML={{ __html: service.html }} />
        <Link to="/contacto/" className="mt-8 inline-block rounded-[2px] bg-brand px-8 py-3 text-[17px] font-bold text-neutral-900 hover:bg-brand-dark">Contacto</Link>
      </div>
    </article>
  );
}
