import { useState } from "react";
import { Mail, Phone } from "lucide-react";
import { CONTACT, whatsappLink } from "../../data/site";
import { CenteredTitle } from "../SectionTitle";
import { InstagramIcon, LinkedinIcon } from "../BrandIcons";

const EMPTY = { name: "", phone: "", email: "", message: "" };
const inputClass =
  "w-full rounded-[2px] bg-neutral-200 px-4 py-3 text-[16px] text-neutral-900 placeholder:text-neutral-500 outline-none focus:ring-2 focus:ring-brand";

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
    <section id="contacto" className="scroll-mt-[70px] bg-night py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <CenteredTitle>Contacto</CenteredTitle>
        <div className="mx-auto mt-8 max-w-2xl text-center text-[19px] leading-[1.5] text-neutral-200">
          <h3>¿Tenés un proyecto en mente o una idea que querés desarrollar?</h3>
          <p>Completa el formulario y coordinamos una primera charla.</p>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div className="flex flex-col items-center gap-4 text-[17px] text-neutral-200 md:items-start md:pl-16">
            <a href={CONTACT.phoneHref} className="flex items-center gap-3 hover:text-white"><Phone size={18} />{CONTACT.phoneLabel}</a>
            <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 hover:text-white"><Mail size={18} />{CONTACT.email}</a>
            <div className="mt-2 flex gap-4">
              <a href={CONTACT.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-neutral-300 text-neutral-200 hover:border-white hover:text-white"><InstagramIcon size={20} /></a>
              <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-neutral-300 text-neutral-200 hover:border-white hover:text-white"><LinkedinIcon size={18} /></a>
            </div>
          </div>
          <form onSubmit={onSubmit} className="flex flex-col gap-4">
            <input required value={form.name} onChange={set("name")} placeholder="Nombre *" aria-label="Nombre" className={inputClass} />
            <input type="tel" value={form.phone} onChange={set("phone")} placeholder="Teléfono" aria-label="Teléfono" className={inputClass} />
            <input required type="email" value={form.email} onChange={set("email")} placeholder="Dirección de correo electrónico *" aria-label="Dirección de correo electrónico" className={inputClass} />
            <textarea required rows={4} value={form.message} onChange={set("message")} placeholder="Mensaje *" aria-label="Mensaje" className={inputClass} />
            <button type="submit" className="rounded-[2px] bg-brand py-3 text-[17px] font-bold text-neutral-900 transition-colors hover:bg-brand-dark">Contacto</button>
          </form>
        </div>
      </div>
    </section>
  );
}
