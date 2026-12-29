import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

export default function ScrollTopButton() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Volver arriba"
      className={`fixed bottom-[26px] right-[88px] z-40 flex h-10 w-10 items-center justify-center rounded-[4px] bg-black/40 text-white transition-opacity duration-300 hover:bg-black/70 ${visible ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      <ChevronUp size={20} />
    </button>
  );
}
