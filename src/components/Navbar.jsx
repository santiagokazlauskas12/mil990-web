import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Phone, Share2, X } from "lucide-react";
import { CONTACT, NAV, NAV_LEFT, NAV_RIGHT } from "../data/site";
import { normalizePath } from "../seo/meta";
import { InstagramIcon, LinkedinIcon } from "./BrandIcons";
import { asset } from "../lib/asset";

function NavLink({ item, onClick }) {
  const { pathname } = useLocation();
  const active = normalizePath(pathname) === normalizePath(item.path) || (item.id === "blog" && pathname.startsWith("/blog"));
  return (
    <Link
      to={item.path}
      onClick={onClick}
      className={`t-nav whitespace-nowrap text-black decoration-2 underline-offset-[6px] hover:underline ${active ? "underline" : ""}`}
    >
      {item.label}
    </Link>
  );
}

function SharePopover() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [open]);
  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => setOpen((v) => !v)} className="flex text-black" aria-label="Redes sociales" aria-expanded={open}>
        <Share2 size={17} strokeWidth={2.5} />
      </button>
      {open && (
        <div className="absolute right-0 top-8 flex gap-2 rounded-[4px] bg-white p-3 shadow-xl">
          <a href={CONTACT.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full bg-night text-white hover:bg-black"><InstagramIcon size={17} /></a>
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-full bg-night text-white hover:bg-black"><LinkedinIcon size={15} /></a>
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-brand">
      {/* Desktop: 90px at the top, shrinks to 70px on scroll (like the original) */}
      <nav
        className={`hidden items-center justify-center gap-9 px-6 transition-[height] duration-300 md:flex ${scrolled ? "h-[70px]" : "h-[90px]"}`}
        aria-label="Principal"
      >
        {NAV_LEFT.map((item) => <NavLink key={item.id} item={item} />)}
        <Link to="/" className="mx-2 shrink-0" aria-label="MIL990 - Página de inicio">
          <img src={asset("/img/logo.png")} alt="MIL990" className={`w-auto transition-[height] duration-300 ${scrolled ? "h-[46px]" : "h-[59px]"}`} />
        </Link>
        {NAV_RIGHT.map((item) => <NavLink key={item.id} item={item} />)}
        <div className="ml-2 flex items-center gap-4">
          <a href={CONTACT.phoneHref} className="text-black" aria-label="Llamar"><Phone size={17} strokeWidth={2.5} /></a>
          <SharePopover />
        </div>
      </nav>

      {/* Mobile: 61px bar */}
      <div className="flex h-[61px] items-center justify-between px-[15px] md:hidden">
        <button type="button" onClick={() => setOpen((v) => !v)} className="p-1 text-black" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
        <Link to="/" aria-label="MIL990 - Página de inicio">
          <img src={asset("/img/logo.png")} alt="MIL990" className="h-[46px] w-auto" />
        </Link>
        <a href={CONTACT.phoneHref} className="p-1 text-black" aria-label="Llamar"><Phone size={20} strokeWidth={2.5} /></a>
      </div>
      <nav
        className={`grid overflow-hidden bg-brand transition-[grid-template-rows] duration-300 md:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        aria-label="Principal móvil"
        aria-hidden={!open}
      >
        <div className="min-h-0">
          <div className="flex flex-col items-center gap-5 border-t border-black/10 py-6">
            {NAV.map((item) => <NavLink key={item.id} item={item} onClick={() => setOpen(false)} />)}
          </div>
        </div>
      </nav>
    </header>
  );
}
