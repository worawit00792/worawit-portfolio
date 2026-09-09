import { useRef, ReactNode } from "react";
type Props = { children: ReactNode; href?: string; onClick?: () => void; variant?: "solid" | "ghost" };
export default function MagneticButton({ children, href, onClick, variant = "solid" }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const move = (e: React.MouseEvent) => {
    const el = ref.current!; const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = "translate(0,0)"; };
  const cls = variant === "solid"
    ? "text-white shadow-lg"
    : "glass";
  const style = variant === "solid" ? { background: "linear-gradient(120deg,var(--accent),var(--accent2))" } : {};
  return (
    <a ref={ref} data-hover href={href} onClick={onClick} onMouseMove={move} onMouseLeave={reset}
      className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-transform will-change-transform cursor-pointer ${cls}`}
      style={style}>
      {children}
    </a>
  );
}
