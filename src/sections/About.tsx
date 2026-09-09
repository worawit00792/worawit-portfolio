import { useEffect, useRef } from "react";
import { profile } from "../data/profile";
import Reveal from "../animations/Reveal";

// Same sketch → full-color reveal effect that used to live on the Home hero,
// now tied to this section's own scroll-into-view progress instead of a pin.
function Portrait() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const section = el.closest("section");
    if (!section) return;
    let raf = 0;
    const update = () => {
      const rect = section.getBoundingClientRect();
      const raw = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / window.innerHeight));
      // Don't start revealing until the section is at least 55% into view; then
      // finish by ~95% so the effect plays while the user is actually looking at it.
      const progress = Math.min(1, Math.max(0, (raw - 0.55) / 0.4));
      const radius = 14 + progress * 95;
      el.style.setProperty("--reveal", `${radius}%`);
      raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="relative w-full max-w-sm mx-auto lg:mx-0">
      <div ref={wrapRef} className="relative w-full aspect-[4/5] rounded-[28px] overflow-hidden glass">
        <img src={profile.photoSketch} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" />
        <img src={profile.photo} alt={profile.name} className="absolute inset-0 w-full h-full object-cover"
          style={{ clipPath: "circle(var(--reveal, 14%) at 50% 38%)" }} />
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="snap-section">
      <div className="relative z-10 w-full max-w-5xl grid lg:grid-cols-[0.85fr_1.15fr] gap-14 lg:gap-20 items-center">
        <Reveal><Portrait /></Reveal>

        <div>
          <Reveal><p className="font-mono text-xs tracking-widest mb-3" style={{ color: "var(--accent2)" }}>ABOUT</p></Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-5">{profile.name}</h2>
          </Reveal>
          <Reveal delay={0.1}><p className="max-w-xl mb-8" style={{ color: "var(--muted)" }}>{profile.about}</p></Reveal>

          <Reveal delay={0.15}>
            <div className="flex flex-wrap gap-x-10 gap-y-4 mb-8">
              <div>
                <p className="font-mono text-[11px] tracking-widest mb-1" style={{ color: "var(--muted)" }}>BASED IN</p>
                <p className="font-semibold text-sm">{profile.university}, Thailand</p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-widest mb-1" style={{ color: "var(--muted)" }}>FOCUS</p>
                <p className="font-semibold text-sm">{profile.focus}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
