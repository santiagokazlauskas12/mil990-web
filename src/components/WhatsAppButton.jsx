import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { whatsappLink } from "../data/site";
import { WhatsappIcon } from "./BrandIcons";

// Floating WhatsApp button with the greeting bubble the original site shows.
export default function WhatsAppButton() {
  const [bubble, setBubble] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setBubble(false), 10000);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {bubble && (
        <div className="relative hidden max-w-[240px] sm:block rounded-lg bg-white px-4 py-3 text-[14px] text-neutral-800 shadow-xl">
          <button type="button" onClick={() => setBubble(false)} className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-neutral-800 text-white" aria-label="Cerrar mensaje">
            <X size={14} />
          </button>
          Hola! contanos como te podemos ayudar.
        </div>
      )}
      <a href={whatsappLink("Hola! Quiero hacer una consulta.")} target="_blank" rel="noreferrer" aria-label="Escribinos por WhatsApp" className="flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg transition-transform hover:scale-105">
        <WhatsappIcon size={30} />
      </a>
    </div>
  );
}
