import { useEffect, useRef } from "react";

export default function ParallaxLayer({ speed = 0.15 }: { speed?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !el.parentElement) return;
    const parent = el.parentElement;
    let raf = 0;
    const update = () => {
      const r = parent.getBoundingClientRect();
      el.style.transform = `translateY(${r.top * -speed}px)`;
      raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, [speed]);
  return <div ref={ref} className="parallax-dots" />;
}
