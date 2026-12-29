import { useEffect, useRef } from "react";

// Background image that moves slower than the page, like the original headers.
// The image is 40% taller than its box and shifts within ±20%, so no gaps appear.
export default function ParallaxImage({ src, className = "", priority = false }) {
  const ref = useRef(null);

  useEffect(() => {
    const img = ref.current;
    const box = img?.parentElement;
    if (!img || !box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = box.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      const progress = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2); // -1..1
      img.style.transform = `translate3d(0, ${(-progress * r.height * 0.2).toFixed(1)}px, 0)`;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <img
      ref={ref}
      src={src}
      alt=""
      aria-hidden="true"
      fetchPriority={priority ? "high" : undefined}
      loading={priority ? undefined : "lazy"}
      className={`absolute inset-x-0 top-[-20%] h-[140%] w-full object-cover will-change-transform ${className}`}
    />
  );
}
