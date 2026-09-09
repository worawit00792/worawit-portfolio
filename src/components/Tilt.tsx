import { ReactNode } from "react";
import { useTilt } from "../hooks/useTilt";

export default function Tilt({ children, maxDeg = 16, className }: { children: ReactNode; maxDeg?: number; className?: string }) {
  const ref = useTilt<HTMLDivElement>(maxDeg);
  return (
    <div ref={ref} className={className} style={{ willChange: "transform, opacity" }}>
      {children}
    </div>
  );
}
