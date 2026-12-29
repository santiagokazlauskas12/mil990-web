import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";
import { CONTACT, NAV } from "../data/site";
import { InstagramIcon, LinkedinIcon } from "./BrandIcons";
import { asset } from "../lib/asset";

// Footer: background image with a 50% black overlay, white centered content.
export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-cover bg-center text-white" style={{ backgroundImage: `url(${asset("/img/69a9c0679e1dd.webp")})` }}>
      <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
      <div className="relative flex flex-col items-center px-[15px] pb-[30px] pt-[30px] text-center">
        <div className="flex gap-[10px]">
          <a href={CONTACT.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-[37px] w-[37px] items-center justify-center rounded-full border border-paper bg-paper text-black transition-opacity hover:opacity-80">
            <InstagramIcon size={18} />
          </a>
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex h-[37px] w-[37px] items-center justify-center rounded-full border border-paper bg-paper text-black transition-opacity hover:opacity-80">
            <LinkedinIcon size={16} />
          </a>
        </div>
        <div className="mt-[18px] flex gap-6">
          <a href={`mailto:${CONTACT.email}`} aria-label="Email" className="hover:opacity-80"><Mail size={17} /></a>
          <a href={CONTACT.phoneHref} aria-label="Teléfono" className="hover:opacity-80"><Phone size={17} /></a>
        </div>
        <ul className="mt-[13px] flex flex-wrap justify-center gap-x-[15px] gap-y-2">
          {NAV.map((item) => (
            <li key={item.id}><Link to={item.path} className="t-nav text-[17.325px] hover:underline">{item.label}</Link></li>
          ))}
        </ul>
        <p className="t-small mt-[20px]">Copyright © {new Date().getFullYear()} Todos los derechos reservados - MIL990</p>
        <Link to="/privacy/" className="t-small mt-[10px] leading-[20px] hover:underline">Privacidad</Link>
      </div>
    </footer>
  );
}
