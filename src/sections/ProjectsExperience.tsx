import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, X, Briefcase, FolderGit2, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { projects, experience, Project } from "../data/profile";

const grad: Record<string, string> = {
  violet: "linear-gradient(135deg,#8b5cf6,#22d3ee)",
  cyan: "linear-gradient(135deg,#22d3ee,#3b82f6)",
  amber: "linear-gradient(135deg,#f59e0b,#ef4444)",
  rose: "linear-gradient(135deg,#ec4899,#8b5cf6)",
};
const expGrad = "linear-gradient(135deg,#0891b2,#7c3aed)";

type Item =
  | { kind: "project"; id: string; project: Project }
  | { kind: "experience"; id: string; role: string; org: string; period: string; text: string };

const items: Item[] = [
  ...projects.map((p): Item => ({ kind: "project", id: p.id, project: p })),
  ...experience.map((e, i): Item => ({ kind: "experience", id: `e${i}`, ...e })),
];
const N = items.length;

function itemBg(it: Item) {
  return it.kind === "project" ? grad[it.project.image] : expGrad;
}
function itemName(it: Item) {
  return it.kind === "project" ? it.project.name : it.role;
}
function itemDesc(it: Item) {
  return it.kind === "project" ? it.project.short : `${it.org} · ${it.period} — ${it.text}`;
}

export default function ProjectsExperience() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [prog, setProg] = useState(0); // 0..N-1 float — which bar is "active"
  const [detail, setDetail] = useState<Item | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const openDetail = (it: Item) => { setDetail(it); setGalleryIndex(0); };

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const pinWrap = el.closest(".work-pin-wrap");
    if (!pinWrap) return;
    let raf = 0;
    const update = () => {
      const rect = pinWrap.getBoundingClientRect();
      const range = Math.max(1, N * window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / range));
      setProg(p * (N - 1));
      raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, []);

  const activeIndex = Math.round(prog);

  return (
    <div className="work-pin-wrap" style={{ height: `${(N + 1) * 100}vh`, position: "relative" }}>
      <section id="work" ref={wrapRef} className="snap-section overflow-hidden !p-0" style={{ position: "sticky", top: 0 }}>
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
          <div className="glass rounded-2xl px-6 py-3 text-center" style={{ background: "rgba(255,255,255,0.06)" }}>
            <h2 className="font-display text-lg md:text-xl font-bold leading-tight">Projects <span className="gradient-text">&amp; Experience</span></h2>
            <p className="font-mono text-[10px] tracking-widest mt-1" style={{ color: "var(--muted)" }}>
              {String(activeIndex + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
            </p>
          </div>
        </div>

        <div className="w-full h-full flex flex-col">
          {items.map((it, i) => {
            const dist = i - prog; // 0 = active, ± = away
            // 1 when this bar is centered, falling smoothly to 0 one slot away —
            // everything below interpolates from this, so scrolling feels fluid
            // instead of snapping bar-by-bar.
            const closeness = Math.max(0, 1 - Math.min(1, Math.abs(dist)));
            const flex = 1 + closeness * 5;
            const dark = Math.min(0.72, Math.abs(dist) * 0.42);
            return (
              <button key={it.id} data-hover
                onClick={() => openDetail(it)}
                className="group relative w-full overflow-hidden text-left"
                style={{ flexBasis: 0, minHeight: 0, flexGrow: flex }}>
                {/* background — photo fades in as the bar approaches center; solid black otherwise */}
                <div className="absolute inset-0" style={{ background: "#000" }} />
                {it.kind === "project" && it.project.photo && (
                  <div className="absolute inset-0" style={{ backgroundImage: `url(${it.project.photo})`, backgroundSize: "cover", backgroundPosition: it.project.photoPosition || "center", opacity: closeness }} />
                )}
                <div className="absolute inset-0" style={{ background: `rgba(0,0,0,${0.35 + dark})` }} />
                <div className="absolute inset-0" style={{ borderTop: "1px solid rgba(255,255,255,.12)" }} />

                {/* content */}
                <div className="relative z-10 h-full flex items-center justify-between gap-6 px-6 md:px-14">
                  {/* left: small description, fades with closeness */}
                  <div className="hidden md:block w-64 shrink-0"
                    style={{ opacity: closeness }}>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono px-2 py-1 rounded-full text-white mb-2" style={{ background: "rgba(0,0,0,.4)" }}>
                      {(it.kind === "experience" || (it.kind === "project" && it.project.displayKind === "experience")) ? <Briefcase size={11} /> : <FolderGit2 size={11} />}
                      {(it.kind === "experience" || (it.kind === "project" && it.project.displayKind === "experience")) ? "Experience" : "Project"}
                    </span>
                    <p className="text-white/80 text-xs leading-relaxed line-clamp-4">{itemDesc(it)}</p>
                  </div>

                  {/* center: big name — size interpolates with closeness; lineHeight leaves room for descenders (g, y) */}
                  <h3 className="flex-1 font-display font-bold text-white truncate"
                    style={{ fontSize: `min(${1.1 + closeness * 1.6}rem + ${2 + closeness * 4}vw, ${1.8 + closeness * 3.2}rem)`, lineHeight: 1.2 }}>
                    {itemName(it)}
                  </h3>

                  {/* right: arrow, fades/scales with closeness */}
                  <span className="shrink-0 grid place-items-center rounded-full text-white"
                    style={{
                      width: 60, height: 60,
                      opacity: closeness,
                      transform: `scale(${0.6 + closeness * 0.4})`,
                      background: "rgba(255,255,255,.16)", border: "1px solid rgba(255,255,255,.4)",
                    }}>
                    <ArrowRight size={24} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <p className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 text-xs font-mono text-white/60 pointer-events-none">scroll ↓</p>
      </section>

      <AnimatePresence>
        {detail && (
          <motion.div className="fixed inset-0 z-[60] grid place-items-center p-4" style={{ background: "rgba(0,0,0,.6)" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDetail(null)}>
            <motion.div onClick={(e) => e.stopPropagation()} initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              className="no-scrollbar glass rounded-2xl w-full max-w-2xl max-h-[88vh] overflow-y-auto">
              {detail.kind === "project" ? (() => {
                const gallery = detail.project.photos?.length ? detail.project.photos : (detail.project.photo ? [detail.project.photo] : []);
                const src = gallery[galleryIndex];
                return (
                <>
                  <div className="h-72 sm:h-80 relative" style={{ background: src ? "#0c1128" : grad[detail.project.image] }}>
                    {src && <div className="absolute inset-0" style={{ backgroundImage: `url(${src})`, backgroundSize: "contain", backgroundRepeat: "no-repeat", backgroundPosition: "center" }} />}
                    <button data-hover onClick={() => setDetail(null)} className="absolute top-3 right-3 grid place-items-center w-9 h-9 rounded-full glass"><X size={18} /></button>
                    {gallery.length > 1 && (
                      <>
                        <button data-hover onClick={() => setGalleryIndex((i) => (i - 1 + gallery.length) % gallery.length)}
                          className="absolute left-3 top-1/2 -translate-y-1/2 grid place-items-center w-9 h-9 rounded-full glass"><ChevronLeft size={18} /></button>
                        <button data-hover onClick={() => setGalleryIndex((i) => (i + 1) % gallery.length)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 grid place-items-center w-9 h-9 rounded-full glass"><ChevronRight size={18} /></button>
                        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                          {gallery.map((_, gi) => (
                            <span key={gi} className="w-1.5 h-1.5 rounded-full" style={{ background: gi === galleryIndex ? "#fff" : "rgba(255,255,255,.4)" }} />
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl font-bold">{detail.project.name}</h3>
                    {detail.project.period && <p className="text-xs font-mono mt-1" style={{ color: "var(--accent2)" }}>{detail.project.period}</p>}
                    <div className="flex gap-2 mt-3">
                      {detail.project.github && <a data-hover href={detail.project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm glass px-3 py-1.5 rounded-full"><Github size={15} /> Code</a>}
                      {detail.project.demo && <a data-hover href={detail.project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-white px-3 py-1.5 rounded-full" style={{ background: "linear-gradient(120deg,var(--accent),var(--accent2))" }}><ExternalLink size={15} /> Demo</a>}
                    </div>
                    {([["Problem", detail.project.problem], ["Solution", detail.project.solution]] as [string, string | undefined][])
                      .filter(([, b]) => !!b)
                      .map(([h, b]) => (
                        <div key={h}className="mt-4"><h4 className="font-semibold text-sm gradient-text">{h}</h4><p className="text-sm mt-1" style={{ color: "var(--muted)" }}>{b}</p></div>
                      ))}
                    <div className="mt-4"><h4 className="font-semibold text-sm gradient-text">Features</h4>
                      <ul className="mt-1 space-y-1">{detail.project.features.map((f) => <li key={f} className="text-sm flex gap-2" style={{ color: "var(--muted)" }}><span style={{ color: "var(--accent2)" }}>▸</span>{f}</li>)}</ul>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1">{detail.project.tech.map((t) => <span key={t} className="text-[11px] px-2 py-0.5 rounded-full glass font-mono">{t}</span>)}</div>
                  </div>
                </>
                );
              })() : (
                <>
                  <div className="h-32 relative" style={{ background: expGrad }}>
                    <button data-hover onClick={() => setDetail(null)} className="absolute top-3 right-3 grid place-items-center w-9 h-9 rounded-full glass"><X size={18} /></button>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl font-bold">{detail.role}</h3>
                    <p className="text-sm gradient-text mt-1">{detail.org} · {detail.period}</p>
                    <p className="text-sm mt-4" style={{ color: "var(--muted)" }}>{detail.text}</p>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
