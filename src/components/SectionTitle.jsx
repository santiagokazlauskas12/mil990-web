import Reveal from "./Reveal";

// Centered uppercase title with the split double rule (Servicios, ¿Por qué...?, Contacto, Blog)
export function CenteredTitle({ children, className = "" }) {
  return (
    <Reveal className={`text-center ${className}`}>
      <h2 className="t-section text-white">{children}</h2>
      <div className="mt-[14px] flex justify-center gap-5" aria-hidden="true">
        <span className="h-[2px] w-[50px] bg-white" />
        <span className="h-[2px] w-[50px] bg-white" />
      </div>
    </Reveal>
  );
}

// Short thick rule under bold titles (hero, Sobre MIL990, socios estratégicos)
export function LeftRule({ className = "" }) {
  return <span className={`block h-[4px] w-[100px] bg-white ${className}`} aria-hidden="true" />;
}
