import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 text-center">
      <p className="text-[80px] font-bold leading-none text-brand">404</p>
      <h1 className="mt-4 text-[28px] font-bold text-white">Página no encontrada</h1>
      <Link to="/" className="mt-8 rounded-[2px] bg-brand px-8 py-3 font-bold text-neutral-900 hover:bg-brand-dark">Volver al inicio</Link>
    </section>
  );
}
