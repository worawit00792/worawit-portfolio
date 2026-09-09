import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
export default function Loader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setPct((p) => {
      const n = Math.min(100, p + Math.random() * 14 + 4);
      if (n >= 100) { clearInterval(t); setTimeout(() => { setGone(true); onDone(); }, 500); }
      return n;
    }), 130);
    return () => clearInterval(t);
  }, [onDone]);
  return (
    <AnimatePresence>
      {!gone && (
        <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] grid place-items-center" style={{ background: "var(--bg)" }}>
          <div className="text-center">
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className="mx-auto mb-6 w-16 h-16 rounded-2xl grid place-items-center font-display text-2xl font-bold text-white"
              style={{ background: "linear-gradient(120deg,var(--accent),var(--accent2))" }}>WS</motion.div>
            <div className="font-mono text-5xl font-bold gradient-text">{Math.floor(pct)}%</div>
            <div className="mt-4 w-56 h-1 rounded-full overflow-hidden" style={{ background: "var(--border)" }}>
              <div className="h-full" style={{ width: `${pct}%`, background: "linear-gradient(90deg,var(--accent),var(--accent2))", transition: "width .13s" }} />
            </div>
            <div className="mt-3 text-xs font-mono" style={{ color: "var(--muted)" }}>Loading portfolio…</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
