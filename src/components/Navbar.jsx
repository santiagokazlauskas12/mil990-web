import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import { CONTACT, NAV, NAV_LEFT, NAV_RIGHT } from "../data/site";

function NavLink({ item, onClick }) {
  const { pathname } = useLocation();
  const active = pathname === item.path || (item.id === "blog" && pathname.startsWith("/blog"));
  return (
    <Link
      to={item.path}
      onClick={onClick}
      className={`whitespace-nowrap text-[15px] font-bold capitalize text-neutral-900 transition-colors hover:text-black ${
        active ? "underline decoration-2 underline-offset-[6px]" : ""
      }`}
    >
      {item.label}
    </Link>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-brand/95 shadow-sm backdrop-blur-sm">
      {/* Desktop: links split around the centered logo, like the original */}
      <nav className="mx-auto hidden h-[70px] max-w-[1400px] items-center justify-center gap-7 px-6 lg:flex" aria-label="Principal">
        {NAV_LEFT.map((item) => <NavLink key={item.id} item={item} />)}
        <Link to="/" className="mx-4 shrink-0" aria-label="MIL990 - Página de inicio">
          <img src="/img/logo.png" alt="MIL990" className="h-[52px] w-auto" />
        </Link>
        {NAV_RIGHT.map((item) => <NavLink key={item.id} item={item} />)}
        <a href={CONTACT.phoneHref} className="text-neutral-900 hover:text-black" aria-label="Llamar">
          <Phone size={16} strokeWidth={2.5} />
        </a>
      </nav>

      {/* Mobile */}
      <div className="flex h-[62px] items-center justify-between px-4 lg:hidden">
        <Link to="/" aria-label="MIL990 - Página de inicio">
          <img src="/img/logo.png" alt="MIL990" className="h-[46px] w-auto" />
        </Link>
        <button type="button" onClick={() => setOpen((v) => !v)} className="p-2 text-neutral-900" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-5 border-t border-black/10 bg-brand px-6 py-6 lg:hidden" aria-label="Principal móvil">
          {NAV.map((item) => <NavLink key={item.id} item={item} onClick={() => setOpen(false)} />)}
        </nav>
      )}
    </header>
  );
}
