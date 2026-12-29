import ParallaxImage from "../ParallaxImage";
import Reveal from "../Reveal";
import { LeftRule } from "../SectionTitle";
import { asset } from "../../lib/asset";

// Desktop: full-viewport image, black 80% overlay on the left half, text there.
// Mobile: 300px band below the bar, overlay full width, centered text.
export default function Hero() {
  return (
    <section id="inicio" className="relative flex h-[300px] items-center overflow-hidden bg-night md:h-[100svh] md:min-h-[640px]">
      <ParallaxImage src={asset("/img/gi-69a870d067bf0.webp")} priority />
      <div className="absolute inset-0 bg-black/80 md:right-1/2" aria-hidden="true" />
      <div className="relative w-full md:w-1/2 md:pt-[90px]">
        <div className="px-[15px] text-center md:pl-[75px] md:pr-[64px] md:text-left">
          <div className="overflow-hidden">
            <Reveal as="h1" variant="slide-up" className="t-display text-white">
              Servicios digitales pensados para tu negocio
            </Reveal>
          </div>
          <LeftRule className="mx-auto my-[21px] md:mx-0 md:my-[30px]" />
          <div className="overflow-hidden">
            <Reveal as="h2" variant="slide-up" className="t-lead text-white">
              Ideas claras. Ejecución precisa. Resultados que se sostienen.
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
