import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { profile } from "../data/profile";

function useTyping(words: string[], speed = 90, pause = 1400) {
  const [txt, setTxt] = useState(""); const [i, setI] = useState(0); const [del, setDel] = useState(false);
  useEffect(() => {
    const full = words[i % words.length];
    const t = setTimeout(() => {
      if (!del) {
        setTxt(full.slice(0, txt.length + 1));
        if (txt === full) setTimeout(() => setDel(true), pause);
      } else {
        setTxt(full.slice(0, txt.length - 1));
        if (txt === "") { setDel(false); setI((v) => v + 1); }
      }
    }, del ? speed / 2 : speed);
    return () => clearTimeout(t);
  }, [txt, del, i, words, speed, pause]);
  return txt;
}

// The hero starts on a closed MacBook; scrolling scrubs a real video of the lid
// opening — the same "scroll-linked video" technique Apple's product pages use.
// video.currentTime is driven by the pin wrapper's on-screen position, so it
// plays forward as you scroll down and reverses if you scroll back up.
function MacbookZoom() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const pinWrap = video.closest(".hero-pin-wrap");
    if (!pinWrap) return;
    let raf = 0;
    let current = 0; // eased currentTime, chases the scroll-driven target each frame
    const update = () => {
      const rect = pinWrap.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / window.innerHeight));
      if (video.duration && !Number.isNaN(video.duration)) {
        const target = progress * video.duration;
        current += (target - current) * 0.12; // lower = smoother/slower catch-up
        if (Math.abs(target - current) < 0.01) current = target;
        video.currentTime = current;
      }
      if (glowRef.current) glowRef.current.style.opacity = String(progress * 0.45);
      raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      <video ref={videoRef} src={profile.macbookVideo} muted playsInline preload="auto"
        className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: "center 48%" }} />
      <div ref={glowRef} className="absolute inset-0" style={{ opacity: 0, background: "radial-gradient(45% 35% at 50% 44%, rgba(0,240,255,.35), transparent 70%)" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(12,17,40,.35) 0%, rgba(12,17,40,.55) 45%, rgba(12,17,40,.85) 100%)" }} />
    </div>
  );
}

export default function Hero() {
  const typed = useTyping(profile.titles);
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <div className="hero-pin-wrap" style={{ height: "200vh", position: "relative" }}>
    <section id="home" ref={sectionRef} className="snap-section overflow-hidden" style={{ position: "sticky", top: 0 }}>
      <MacbookZoom />
      <div className="relative z-10 w-full max-w-3xl text-center flex flex-col items-center">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, type: "spring" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xs text-white mb-5"
          style={{ background: "linear-gradient(120deg,var(--accent),var(--accent2))" }}>
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> Open to Work
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="font-display font-bold tracking-tight leading-[0.95]"
          style={{ fontSize: "clamp(3rem, 9vw, 7.5rem)" }}>
          {profile.name.split(" ")[0]} <span className="gradient-text">{profile.name.split(" ").slice(1).join(" ")}</span>
        </motion.h1>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          className="mt-4 flex flex-wrap items-center justify-center gap-2 text-lg md:text-2xl">
          <ArrowDownRight size={22} style={{ color: "var(--accent)" }} />
          <span>{typed}</span>
          <span className="inline-block w-[2px] h-6 align-middle animate-pulse" style={{ background: "var(--accent2)" }} />
        </motion.div>
      </div>
    </section>
    </div>
  );
}
