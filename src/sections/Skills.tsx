import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skills, softSkills } from "../data/profile";
import Reveal from "../animations/Reveal";
import ParallaxLayer from "../components/ParallaxLayer";
import Tilt from "../components/Tilt";

function levelLabel(level: number) {
  if (level >= 85) return "ใช้งานได้ดี";
  if (level >= 70) return "พื้นฐาน";
  return "กำลังเรียนรู้";
}
function levelColor(level: number) {
  if (level >= 85) return { background: "linear-gradient(120deg,var(--accent),var(--accent2))", color: "#fff" };
  if (level >= 70) return { background: "var(--card)", color: "var(--fg)", border: "1px solid var(--border)" };
  return { background: "transparent", color: "var(--muted)", border: "1px solid var(--border)" };
}

const dotColor: Record<string, string> = {
  Frontend: "#00f0ff", Backend: "#b026ff", Database: "#f59e0b", Tools: "#ec4899",
  Quality: "#00f0ff", Teamwork: "#b026ff", Process: "#f59e0b",
};

export default function Skills() {
  const [tab, setTab] = useState<"hard" | "soft">("hard");
  const list = tab === "hard" ? skills : softSkills;

  return (
    <section id="skills" className="snap-section">
      <ParallaxLayer speed={0.1} />
      <div className="relative z-10 w-full max-w-4xl">
        <Reveal>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-8">Skills &amp; <span className="gradient-text">Expertise</span></h2>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="inline-flex glass rounded-full p-1 mb-8">
            <button data-hover onClick={() => setTab("hard")}
              className="px-5 py-1.5 rounded-full text-sm font-medium transition"
              style={tab === "hard" ? { background: "linear-gradient(120deg,var(--accent),var(--accent2))", color: "#fff" } : { color: "var(--muted)" }}>
              Hard Skills
            </button>
            <button data-hover onClick={() => setTab("soft")}
              className="px-5 py-1.5 rounded-full text-sm font-medium transition"
              style={tab === "soft" ? { background: "linear-gradient(120deg,var(--accent),var(--accent2))", color: "#fff" } : { color: "var(--muted)" }}>
              Soft Skills
            </button>
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {list.map((s, i) => (
              <Reveal key={s.name} delay={Math.min(i, 8) * 0.05}>
                <Tilt maxDeg={6}>
                  <div data-hover className="glass rounded-xl p-4 flex items-center justify-between gap-3 hover:-translate-y-1 transition-transform">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ background: dotColor[s.category] || "var(--accent)" }} />
                      <span className="font-medium text-sm truncate">{s.name}</span>
                    </div>
                    {tab === "hard" && (
                      <span className="text-[10px] font-mono px-2 py-1 rounded-full shrink-0" style={levelColor(s.level)}>
                        {levelLabel(s.level)}
                      </span>
                    )}
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
