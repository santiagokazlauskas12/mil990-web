import { useState } from "react";
import { Mail, Phone } from "lucide-react";
import { CONTACT, whatsappLink } from "../../data/site";
import Reveal from "../Reveal";
import { CenteredTitle } from "../SectionTitle";
import { InstagramIcon, LinkedinIcon } from "../BrandIcons";

const EMPTY = { name: "", phone: "", email: "", message: "" };
const field =
  "t-body w-full rounded-[4px] border border-[#d4d7e5] bg-white px-4 text-black shadow-[inset_0_1px_1px_rgba(0,0,0,0.075)] outline-none placeholder:text-neutral-500 focus:border-brand focus:ring-2 focus:ring-brand/40";

// The site has no backend: the form validates and opens WhatsApp with the message prefilled.
export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  function onSubmit(e) {
    e.preventDefault();
    const text = [
      `Hola MIL990! Soy ${form.name.trim()}.`,
      form.message.trim(),
      `Email: ${form.email.trim()}`,
      form.phone.trim() && `Teléfono: ${form.phone.trim()}`,
    ].filter(Boolean).join("\n");
    window.open(whatsappLink(text), "_blank", "noopener");
    setForm(EMPTY);
  }

  return (
    <section id="contacto" className="scroll-mt-[61px] bg-night py-[50px] md:scroll-mt-[70px] md:py-[100px]">
      <div className="wrap">
        <CenteredTitle>Contacto</CenteredTitle>
        <Reveal as="h3" className="t-item mt-[15px] text-center font-normal text-white md:mt-[15px]">
          ¿Tenés un proyecto en mente o una idea que querés desarrollar?
          <br />
          Completa el formulario y coordinamos una primera charla.
        </Reveal>
        <Reveal className="mt-[38px] grid gap-[10px] md:mt-[43px] md:grid-cols-[520px_minmax(0,630px)] md:justify-between md:gap-[30px]">
          <div className="t-body flex flex-col items-center text-paper">
            <a href={CONTACT.phoneHref} className="flex items-center gap-2 hover:text-white"><Phone size={20} fill="currentColor" strokeWidth={0} />{CONTACT.phoneLabel}</a>
            <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 hover:text-white"><Mail size={22} />{CONTACT.email}</a>
            <div className="mt-[35px] flex gap-4">
              <a href={CONTACT.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="text-white transition-opacity hover:opacity-75"><InstagramIcon size={40} /></a>
              <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-white transition-opacity hover:opacity-75"><LinkedinIcon size={38} /></a>
            </div>
          </div>
          <form onSubmit={onSubmit} className="flex flex-col gap-[15px]">
            <input required value={form.name} onChange={set("name")} placeholder="Nombre *" aria-label="Nombre" className={`${field} h-[56px] md:h-[65px]`} />
            <input type="tel" value={form.phone} onChange={set("phone")} placeholder="Teléfono" aria-label="Teléfono" className={`${field} h-[56px] md:h-[65px]`} />
            <input required type="email" value={form.email} onChange={set("email")} placeholder="Dirección de correo electrónico *" aria-label="Dirección de correo electrónico" className={`${field} h-[56px] md:h-[65px]`} />
            <textarea required value={form.message} onChange={set("message")} placeholder="Mensaje *" aria-label="Mensaje" className={`${field} h-[135px] resize-y py-3 md:h-[158px]`} />
            <button type="submit" className="t-body h-[57px] border border-paper bg-paper uppercase text-black transition-colors hover:border-white hover:bg-white md:h-[67px]">Contacto</button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
