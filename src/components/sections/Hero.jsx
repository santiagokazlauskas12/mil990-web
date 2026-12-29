import { LeftRule } from "../SectionTitle";

export default function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-[100svh] items-center overflow-hidden bg-night">
      <img src="/img/gi-69a870d067bf0.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
      <div className="absolute inset-y-0 left-0 w-full bg-night/80 md:w-1/2 md:bg-night/85" aria-hidden="true" />
      <div className="relative w-full md:w-1/2">
        <div className="max-w-[640px] px-6 pt-[70px] md:pl-[5vw] md:pr-12">
          <h1 className="text-[34px] font-bold leading-[1.2] text-white md:text-[44px]">
            Servicios digitales pensados para tu negocio
          </h1>
          <LeftRule className="my-6" />
          <h2 className="text-[19px] leading-[1.4] text-white md:text-[21px]">
            Ideas claras. Ejecución precisa. Resultados que se sostienen.
          </h2>
        </div>
      </div>
    </section>
  );
}
