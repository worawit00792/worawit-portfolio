import { motion } from "framer-motion";
import { Camera, PlayCircle } from "lucide-react";
import { activities } from "../data/profile";
import Reveal from "../animations/Reveal";
import Tilt from "../components/Tilt";
import ParallaxLayer from "../components/ParallaxLayer";

const grad: Record<string, string> = {
  violet: "linear-gradient(135deg,#8b5cf6,#22d3ee)",
  cyan: "linear-gradient(135deg,#22d3ee,#3b82f6)",
  amber: "linear-gradient(135deg,#f59e0b,#ef4444)",
  rose: "linear-gradient(135deg,#ec4899,#8b5cf6)",
};

export default function Activities() {
  return (
    <section id="activities" className="snap-section sec-light">
      <ParallaxLayer speed={0.12} />
      <div className="relative z-10 w-full max-w-5xl">
        <Reveal>
          <div className="flex items-end justify-between mb-8 flex-wrap gap-3">
            <div>
              <p className="font-mono text-xs mb-2" style={{ color: "var(--accent2)" }}>{String(activities.length).padStart(2, "0")} ACTIVITIES</p>
              <h2 className="font-display text-4xl md:text-5xl font-bold">University <span className="gradient-text">Activities</span></h2>
            </div>
            <p className="text-sm max-w-xs" style={{ color: "var(--muted)" }}>Throughout my university life.</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 md:gap-3">
          {activities.map((a, i) => {
            const clickable = !!a.youtubeUrl;
            const Tag = clickable ? "a" : "div";
            return (
              <Tilt key={a.id} maxDeg={10}>
                <motion.div
                  initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: (i % 4) * 0.06, type: "spring", stiffness: 90, damping: 16 }}>
                  <Tag
                    {...(clickable ? { href: a.youtubeUrl, target: "_blank", rel: "noopener noreferrer", "data-hover": true } : {})}
                    className="group relative w-full aspect-[4/3] rounded-2xl overflow-hidden text-left block">
                    <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
                      style={a.image ? { backgroundImage: `url(${a.image})`, backgroundSize: "cover", backgroundPosition: a.imagePosition || "center 20%" } : { background: grad[a.color] }} />
                    {!a.image && <div className="absolute inset-0 grid place-items-center text-white/70"><Camera size={22} /></div>}
                    <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,.75), rgba(0,0,0,0) 55%)" }} />
                    <span className="absolute top-2 left-2 text-[9px] font-mono px-1.5 py-0.5 rounded glass text-white">{String(i + 1).padStart(2, "0")}</span>
                    {a.youtubeUrl && (
                      <span className="absolute top-2 right-2 grid place-items-center w-6 h-6 rounded-full text-white" style={{ background: "rgba(255,0,0,.85)" }}>
                        <PlayCircle size={14} fill="white" />
                      </span>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 p-2.5 translate-y-1 group-hover:translate-y-0 transition-transform">
                      <h3 className="text-white font-semibold leading-tight text-xs">{a.title}</h3>
                      <p className="text-white/70 text-[10px] mt-0.5">{a.role} · {a.year}</p>
                    </div>
                  </Tag>
                </motion.div>
              </Tilt>
            );
          })}
        </div>
      </div>
    </section>
  );
}
