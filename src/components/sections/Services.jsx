import { Link } from "react-router-dom";
import { SERVICES } from "../../data/site";
import Reveal from "../Reveal";
import { CenteredTitle } from "../SectionTitle";

export default function Services() {
  return (
    <section id="servicios" className="scroll-mt-[61px] bg-night pb-[50px] pt-[58px] md:scroll-mt-[70px] md:pb-[100px] md:pt-[130px]">
      <div className="wrap">
        <CenteredTitle>Servicios</CenteredTitle>
        <Reveal className="mt-[23px] grid gap-[29px] px-[6px] md:mt-[39px] md:grid-cols-3 md:gap-8 md:px-0">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              to={`/servicios/${s.slug}/`}
              className="group flex flex-col overflow-hidden rounded-t-[8px] border-b-[5px] border-neutral-300 bg-paper text-black shadow-[0_2px_12px_rgba(0,0,0,0.25)] transition-shadow duration-300 hover:shadow-[0_10px_30px_rgba(0,0,0,0.45)] md:min-h-[510px]"
            >
              <div className="h-[208px] overflow-hidden md:h-[200px]">
                <img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="px-6 pb-[17px] pt-6 md:pb-6">
                <h3 className="t-card">{s.title}</h3>
                <ul className="t-body mt-[10px] md:mt-4">
                  {s.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
