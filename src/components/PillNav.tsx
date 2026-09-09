import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { profile } from "../data/profile";

type Props = { labels: string[]; active: number; onGo: (i: number) => void; progress: number };

// Only show a handful of primary stops in the pill — the rest stay reachable via the side dots.
const PRIMARY = ["Home", "Activities", "Work", "Skills", "Contact"];

export default function PillNav({ labels, active, onGo, progress }: Props) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { setScrolled(progress > 0.01); }, [progress]);

  return (
    <>
      <motion.span initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
        className="fixed top-7 left-5 md:left-8 z-50 font-display font-extrabold text-base text-white px-3 py-1 rounded-full"
        style={{ letterSpacing: "-0.02em", background: "rgba(12,17,40,0.55)", border: "1px solid rgba(255,255,255,0.18)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}>
        {profile.nickname}
      </motion.span>
      <div className="fixed top-6 inset-x-0 z-50 hidden sm:flex justify-center pointer-events-none">
        <motion.nav initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
          className="pointer-events-auto flex items-center gap-0.5 rounded-full px-2 py-2"
          style={{
            // Always a dark translucent pill with light text, so labels stay
            // readable over every section and in both light/dark themes.
            background: "rgba(12,17,40,0.55)",
            border: "1px solid rgba(255,255,255,0.18)",
            backdropFilter: `blur(${scrolled ? 24 : 12}px)`,
            WebkitBackdropFilter: `blur(${scrolled ? 24 : 12}px)`,
          }}>
          {PRIMARY.map((label) => {
            const i = labels.indexOf(label);
            const isActive = i === active;
            return (
              <button key={label} data-hover onClick={() => onGo(i)}
                className="relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors"
                style={{ color: isActive ? "#fff" : "rgba(255,255,255,0.65)" }}>
                {isActive && (
                  <motion.span layoutId="pill-active" className="absolute inset-0 rounded-full"
                    style={{ background: "linear-gradient(120deg,var(--accent),var(--accent2))" }} />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </motion.nav>
      </div>
    </>
  );
}
