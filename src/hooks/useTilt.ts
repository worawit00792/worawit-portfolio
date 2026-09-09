import { useEffect, useRef } from "react";

// Attach to any card: it tilts in 3D (rotateX) and scales/dims based on how far
// it sits from the vertical center of the viewport, so it "tilts up" into place
// as it scrolls into view and tilts away as it leaves — a lightweight 3D parallax feel.
export function useTilt<T extends HTMLElement>(maxDeg = 18) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const center = window.innerHeight / 2;
      const dist = (r.top + r.height / 2 - center) / (window.innerHeight / 2);
      const clamped = Math.max(-1, Math.min(1, dist));
      el.style.transform = `perspective(900px) rotateX(${clamped * maxDeg}deg) scale(${1 - Math.abs(clamped) * 0.06})`;
      el.style.opacity = `${1 - Math.abs(clamped) * 0.3}`;
      raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, [maxDeg]);
  return ref;
}
