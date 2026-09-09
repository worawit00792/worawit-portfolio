import { useEffect, useRef } from "react";
// Lightweight canvas particle field (no library) with mouse parallax.
export default function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!; const ctx = c.getContext("2d")!;
    let w = (c.width = c.offsetWidth), h = (c.height = c.offsetHeight);
    let mx = w / 2, my = h / 2, raf = 0;
    const N = Math.min(70, Math.floor((w * h) / 22000));
    const P = Array.from({ length: N }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.8 + 0.4,
    }));
    const resize = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight; };
    const mouse = (e: MouseEvent) => { const b = c.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < P.length; i++) {
        const p = P[i];
        p.x += p.vx + (mx - w / 2) * 0.00004 * p.r;
        p.y += p.vy + (my - h / 2) * 0.00004 * p.r;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(139,92,246,0.5)"; ctx.fill();
        for (let j = i + 1; j < P.length; j++) {
          const q = P[j], dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy);
          if (d < 120) { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(34,211,238,${0.12 * (1 - d / 120)})`; ctx.stroke(); }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    window.addEventListener("resize", resize); window.addEventListener("mousemove", mouse);
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); window.removeEventListener("mousemove", mouse); };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }} />;
}
