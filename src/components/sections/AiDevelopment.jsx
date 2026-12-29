import { CalendarCheck, Clock, MessageCircle, Sparkles, UserCheck, Workflow } from "lucide-react";
import { whatsappLink } from "../../data/site";

const FEATURES = [
  { icon: MessageCircle, text: "Responde por WhatsApp al instante" },
  { icon: Sparkles, text: "Aprende cómo funciona tu negocio" },
  { icon: Clock, text: "Atiende las 24 horas, todos los días" },
  { icon: CalendarCheck, text: "Toma reservas, turnos y pedidos" },
  { icon: UserCheck, text: "Deriva a una persona cuando hace falta" },
  { icon: Workflow, text: "Automatizaciones y desarrollos a medida" },
];

const CHAT = [
  { from: "client", text: "Hola! ¿Tienen turno para mañana a la tarde?" },
  { from: "bot", text: "¡Hola! Sí, tenemos turnos a las 15:00 y 17:30. ¿Cuál te queda mejor?" },
  { from: "client", text: "El de las 17:30 porfa" },
  { from: "bot", text: "Listo, te lo reservé. Te confirmo por acá ✅" },
];

export default function AiDevelopment() {
  return (
    <section id="desarrollo-con-ia" className="relative scroll-mt-[70px] overflow-hidden bg-ink py-16 md:py-24">
      <div className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-milo-600/25 blur-[120px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[360px] w-[360px] rounded-full bg-brand/15 blur-[120px]" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-milo-300/40 bg-milo-500/15 px-3 py-1 text-[13px] font-bold uppercase tracking-wider text-milo-300">
            <Sparkles size={14} /> Desarrollo con IA
          </span>
          <h2 className="mt-5 text-[38px] font-bold leading-[1.1] text-white md:text-[50px]">Bot inteligente para tu negocio</h2>
          <p className="mt-4 text-[24px] font-light italic leading-[1.3] text-brand md:text-[28px]">
            Tu negocio no duerme. Tu atención tampoco.
          </p>
          <p className="mt-6 max-w-xl text-[17px] leading-[1.6] text-neutral-300">
            Desarrollamos asistentes con inteligencia artificial que atienden a tus clientes por WhatsApp con el tono de
            tu marca: responden consultas, explican tus servicios y toman reservas, y cuando hace falta le pasan la charla
            a una persona de tu equipo.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {FEATURES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 rounded-[10px] border border-white/10 bg-white/[0.04] p-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-milo-500/20 text-milo-300">
                  <Icon size={20} strokeWidth={2} />
                </span>
                <span className="text-[15px] font-bold text-neutral-100">{text}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href={whatsappLink("Hola! Quiero un bot inteligente para mi negocio.")} target="_blank" rel="noreferrer" className="rounded-[10px] bg-brand px-6 py-3 text-[16px] font-bold text-neutral-900 transition-colors hover:bg-brand-dark">
              Quiero mi bot
            </a>
            <a href="https://www.mil0-app.com" target="_blank" rel="noreferrer" className="rounded-[10px] border border-milo-300/60 px-6 py-3 text-[16px] font-bold text-milo-300 transition-colors hover:bg-milo-500/15">
              Conocé milo
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="overflow-hidden rounded-[20px] border border-white/10 bg-white shadow-2xl">
            <div className="flex items-center gap-3 bg-milo-600 px-5 py-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                <img src="/img/milo/icon-mark-lavender.png" alt="" className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[15px] font-bold text-white">Milo</p>
                <p className="text-[12px] text-milo-300">En línea</p>
              </div>
              <span className="ml-auto h-2.5 w-2.5 rounded-full bg-whatsapp" />
            </div>
            <div className="flex flex-col gap-3 bg-neutral-100 px-5 py-6">
              {CHAT.map((m, i) => (
                <div key={i} className={`max-w-[82%] rounded-[14px] px-4 py-2.5 text-[14px] leading-[1.4] ${m.from === "bot" ? "self-start bg-white text-neutral-800 shadow-sm" : "self-end bg-milo-600 text-white"}`}>
                  {m.text}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 border-t border-neutral-200 bg-white px-5 py-3">
              <div className="h-10 flex-1 rounded-[10px] bg-neutral-100" />
              <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-milo-600 text-white"><MessageCircle size={18} /></div>
            </div>
          </div>
          <div className="mt-5 flex items-center justify-center gap-2 text-[13px] text-neutral-400">
            Powered by <img src="/img/milo/logo-on-color.png" alt="milo" className="h-[16px] w-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}
