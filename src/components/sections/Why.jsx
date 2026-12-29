import { WHY } from "../../data/site";
import { CenteredTitle } from "../SectionTitle";

export default function Why() {
  return (
    <section id="por-que-elegir-mil990" className="scroll-mt-[70px] bg-night py-16 md:py-24">
      <div className="mx-auto max-w-[780px] px-6">
        <CenteredTitle>¿Por qué elegir MIL990?</CenteredTitle>
        <ul className="mt-12 space-y-8">
          {WHY.map((w) => (
            <li key={w.title} className="flex items-start gap-6">
              <img src={w.image} alt={w.title} loading="lazy" className="h-[90px] w-[90px] shrink-0 object-cover shadow-md md:h-[110px] md:w-[110px]" />
              <div>
                <h3 className="text-[21px] font-bold text-white">{w.title}</h3>
                <p className="mt-2 text-[17px] leading-[1.5] text-neutral-300">{w.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
