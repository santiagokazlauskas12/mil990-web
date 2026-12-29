import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";
import { CONTACT, NAV } from "../data/site";
import { InstagramIcon, LinkedinIcon } from "./BrandIcons";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand text-neutral-900">
      <img src="/img/69a9c0679e1dd.png" alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-90" />
      <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-4 px-6 py-12 text-center">
        <div className="flex gap-3">
          <a href={CONTACT.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-900 text-brand transition-transform hover:scale-110">
            <InstagramIcon size={18} />
          </a>
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-900 text-brand transition-transform hover:scale-110">
            <LinkedinIcon size={16} />
          </a>
        </div>
        <div className="flex gap-4">
          <a href={`mailto:${CONTACT.email}`} aria-label="Email"><Mail size={18} /></a>
          <a href={CONTACT.phoneHref} aria-label="Teléfono"><Phone size={18} /></a>
        </div>
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[15px] font-bold">
          {NAV.map((item) => (
            <li key={item.id}><Link to={item.path} className="hover:underline">{item.label}</Link></li>
          ))}
        </ul>
        <p className="text-[14px]">Copyright © {new Date().getFullYear()} Todos los derechos reservados - MIL990</p>
        <Link to="/privacy" className="text-[14px] hover:underline">Privacidad</Link>
      </div>
    </footer>
  );
}
