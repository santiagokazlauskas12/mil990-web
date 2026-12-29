import ParallaxImage from "../ParallaxImage";
import Reveal from "../Reveal";
import { LeftRule } from "../SectionTitle";
import { asset } from "../../lib/asset";

// Desktop: parallax image with a black card on the right, vertically centered.
// Mobile: image band (352px) with the black card below it.
export default function Partners() {
  return (
    <section className="bg-night md:relative md:flex md:h-[695px] md:items-center md:justify-end md:overflow-hidden">
      <div className="relative h-[352px] overflow-hidden md:absolute md:inset-0 md:h-auto">
        <ParallaxImage src={asset("/img/gi-69a870fa27788.webp")} />
      </div>
      <Reveal className="relative bg-ink px-[15px] py-[17px] text-center md:mr-[36px] md:w-[510px] md:rounded-[5px] md:px-[45px] md:py-[30px] md:text-left md:shadow-[0_20px_30px_rgba(0,0,0,0.15)]">
        <h2 className="t-display text-white">Trabajamos como socios estratégicos</h2>
        <LeftRule className="mx-auto my-[23px] md:mx-0 md:my-[31px]" />
        <p className="t-lead text-white">
          En MIL990 entendemos cada proyecto como un proceso compartido. Analizamos, proponemos, ejecutamos y ajustamos
          en conjunto. No trabajamos para las marcas. Trabajamos con las marcas.
        </p>
      </Reveal>
    </section>
  );
}
