import { useEffect, useRef, useState } from "react";

// Mirrors the AOS behaviour of the original: animate in when the element passes
// 120px into the viewport, reset when it leaves through the bottom (scrolling up).
export default function Reveal({ as: Tag = "div", variant = "fade-up", className = "", children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return setShown(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setShown(true);
        else if (entry.boundingClientRect.top > 0) setShown(false);
      },
      { rootMargin: "0px 0px -120px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} data-shown={shown} className={`reveal ${variant} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
