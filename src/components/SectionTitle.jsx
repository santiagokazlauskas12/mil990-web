// Two title styles from the original theme:
// - "centered": uppercase light title with a split double line (Servicios, ¿Por qué...?, Contacto, Blog)
// - "left": bold title with one short white rule (hero, Sobre MIL990, socios estratégicos)
export function CenteredTitle({ children, className = "" }) {
  return (
    <div className={`text-center ${className}`}>
      <h2 className="text-[36px] font-light uppercase tracking-wide text-white md:text-[42px]">{children}</h2>
      <div className="mt-4 flex justify-center gap-3" aria-hidden="true">
        <span className="h-[2px] w-9 bg-white" />
        <span className="h-[2px] w-9 bg-white" />
      </div>
    </div>
  );
}

export function LeftRule({ className = "" }) {
  return <span className={`block h-[3px] w-[70px] bg-white ${className}`} aria-hidden="true" />;
}
