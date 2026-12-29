import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import ScrollTopButton from "../components/ScrollTopButton";
import { NAV } from "../data/site";
import { normalizePath, pageMeta } from "../seo/meta";
import { applyMeta } from "../seo/applyMeta";

// Old Site123 URLs like /servicios or /contacto are sections of the home page.
export const sectionForPath = (pathname) => NAV.find((n) => n.path !== "/" && n.id !== "blog" && normalizePath(n.path) === normalizePath(pathname))?.id;

export default function SiteLayout() {
  const { pathname } = useLocation();
  const section = sectionForPath(pathname);
  const isHome = pathname === "/" || Boolean(section);

  useEffect(() => {
    applyMeta(pageMeta(pathname));
  }, [pathname]);

  useEffect(() => {
    if (section) {
      // wait a frame so the home sections exist before scrolling
      requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView({ behavior: "smooth" }));
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, section]);

  return (
    <>
      <Navbar />
      <main className={isHome ? "pt-[61px] md:pt-0" : "pt-[61px] md:pt-[90px]"}>
        <Outlet />
      </main>
      <Footer />
      <ScrollTopButton />
      <WhatsAppButton />
    </>
  );
}
