import Reveal from "../Reveal";
import { LeftRule } from "../SectionTitle";
import { asset } from "../../lib/asset";

export default function About() {
  return (
    <section id="sobre-nosotros" className="scroll-mt-[61px] bg-ink pb-[58px] pt-[50px] md:scroll-mt-[70px] md:pb-[100px] md:pt-[100px]">
      <Reveal className="wrap grid items-start gap-8 md:grid-cols-[606px_minmax(0,606px)] md:gap-[48px]">
        <div
          role="img"
          aria-label="Sobre MIL990"
          className="mx-auto aspect-[330/250] w-[calc(100%-30px)] bg-cover bg-center md:aspect-[606/614] md:w-full"
          style={{ backgroundImage: `url(${asset("/img/69a9b5b470548.webp")})` }}
        />
        <div className="text-center md:text-left">
          <h2 className="t-about text-white">Sobre MIL990</h2>
          <LeftRule className="mx-auto my-[23px] md:mx-0 md:my-[31px]" />
          <div className="t-lead space-y-[20px] text-white md:space-y-[31px]">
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
      </Reveal>
    </section>
  );
}
