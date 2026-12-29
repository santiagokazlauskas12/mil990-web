import { WHY } from "../../data/site";
import Reveal from "../Reveal";
import { CenteredTitle } from "../SectionTitle";

export default function Why() {
  return (
    <section id="por-que-elegir-mil990" className="scroll-mt-[61px] bg-night py-[50px] md:scroll-mt-[70px] md:py-[100px]">
      <div className="wrap">
        <CenteredTitle>¿Por qué elegir MIL990?</CenteredTitle>
        <Reveal as="ul" className="mx-auto mt-[42px] max-w-[860px] space-y-[44px] md:mt-[47px] md:space-y-[25px]">
          {WHY.map((w) => (
            <li key={w.title} className="flex flex-col items-center px-[55px] text-center md:min-h-[180px] md:flex-row md:items-start md:gap-10 md:px-[10px] md:text-left">
              <div
                role="img"
                aria-label={w.title}
                className="h-[250px] w-[250px] shrink-0 rounded-[8px] bg-cover bg-center md:h-[160px] md:w-[160px]"
                style={{ backgroundImage: `url(${w.image})` }}
              />
              <div className="mt-[25px] md:mt-[10px]">
                <h3 className="t-item text-white">{w.title}</h3>
                <p className="t-body mt-[10px] text-white md:mt-[12px]">{w.text}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
