import { LeftRule } from "../SectionTitle";

export default function Partners() {
  return (
    <section className="relative overflow-hidden">
      <img src="/img/gi-69a870fa27788.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      <div className="relative mx-auto flex min-h-[520px] max-w-[1400px] items-start justify-end px-4 py-10 md:min-h-[600px] md:px-8">
        <div className="w-full max-w-[500px] bg-ink/95 p-8 shadow-2xl md:p-10">
          <h2 className="text-[30px] font-bold leading-[1.2] text-white md:text-[36px]">Trabajamos como socios estratégicos</h2>
          <LeftRule className="my-6" />
          <p className="text-[17px] leading-[1.55] text-white">
            En MIL990 entendemos cada proyecto como un proceso compartido. Analizamos, proponemos, ejecutamos y ajustamos
            en conjunto. No trabajamos para las marcas. Trabajamos con las marcas.
          </p>
        </div>
      </div>
    </section>
  );
}
