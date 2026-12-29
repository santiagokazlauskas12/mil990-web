import useSeo from "../hooks/useSeo";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Services from "../components/sections/Services";
import Partners from "../components/sections/Partners";
import AiDevelopment from "../components/sections/AiDevelopment";
import Why from "../components/sections/Why";
import Contact from "../components/sections/Contact";
import BlogGrid from "../components/sections/BlogGrid";

export default function Home() {
  useSeo({
    title: "MIL990 | Agencia de marketing digital y SEO a medida",
    description: "MIL990 impulsa tu marca con branding, redes sociales, publicidad online y SEO, para aumentar visibilidad, atraer clientes y mejorar conversiones.",
    path: "/",
  });
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Partners />
      <AiDevelopment />
      <Why />
      <Contact />
      <BlogGrid />
    </>
  );
}
