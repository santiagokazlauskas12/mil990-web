import { LeftRule } from "../SectionTitle";

export default function About() {
  return (
    <section id="sobre-nosotros" className="scroll-mt-[70px] bg-ink py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-2 md:gap-14">
        <img src="/img/69a9b5b470548.jpg" alt="Sobre MIL990" loading="lazy" className="w-full" />
        <div>
          <h2 className="text-[36px] font-bold text-white md:text-[44px]">Sobre MIL990</h2>
          <LeftRule className="my-6" />
          <div className="space-y-5 text-[17px] leading-[1.55] text-white">
            <p>
              En MIL990 trabajamos el marketing desde un lugar estratégico y creativo. Pensamos, diseñamos y ejecutamos
              ecosistemas digitales donde cada acción tiene un por qué. No hacemos promesas vacías ni fórmulas mágicas.
              Hacemos procesos bien pensados, marcas coherentes y experiencias digitales que funcionan en el tiempo.
            </p>
            <p>MIL990 es estrategia + creatividad + tecnología, trabajando en conjunto.</p>
            <p>¿Qué podemos hacer por vos?</p>
            <p>
              Trabajamos de forma modular e integral. Podés elegir un servicio puntual o construir junto a nosotros todo
              tu ecosistema digital.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
