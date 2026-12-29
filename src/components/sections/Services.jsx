import { Link } from "react-router-dom";
import { SERVICES } from "../../data/site";
import { CenteredTitle } from "../SectionTitle";

export default function Services() {
  return (
    <section id="servicios" className="scroll-mt-[70px] bg-night py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <CenteredTitle>Servicios</CenteredTitle>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              to={`/servicios/${s.slug}`}
              className="group overflow-hidden rounded-[3px] border-b-4 border-neutral-300 bg-paper text-neutral-900 shadow-lg transition-transform hover:-translate-y-1"
            >
              <div className="h-[200px] overflow-hidden md:h-[220px]">
                <img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="px-6 pb-7 pt-6">
                <h3 className="text-[22px] font-bold uppercase">{s.title}</h3>
                <ul className="mt-4 space-y-0.5 text-[17px] leading-[1.4]">
                  {s.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
