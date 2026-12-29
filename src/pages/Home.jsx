import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Services from "../components/sections/Services";
import Partners from "../components/sections/Partners";
import AiDevelopment from "../components/sections/AiDevelopment";
import Why from "../components/sections/Why";
import Contact from "../components/sections/Contact";
import BlogGrid from "../components/sections/BlogGrid";

export default function Home() {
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
