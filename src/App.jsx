import { Route, Routes } from "react-router-dom";
import SiteLayout from "./layouts/SiteLayout";
import Home from "./pages/Home";
import ServicePage from "./pages/ServicePage";
import BlogIndex from "./pages/BlogIndex";
import BlogPost from "./pages/BlogPost";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";

// Old Site123 section URLs render the home page; SiteLayout scrolls to the section.
const HOME_SECTION_PATHS = ["/sobre-nosotros", "/servicios", "/desarrollo-con-ia", "/por-qué-elegir-mil990", "/contacto"];

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        {HOME_SECTION_PATHS.map((p) => <Route key={p} path={p} element={<Home />} />)}
        <Route path="/servicios/:slug" element={<ServicePage />} />
        <Route path="/blog" element={<BlogIndex />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
