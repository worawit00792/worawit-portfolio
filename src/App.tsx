import { useEffect, useRef, useState } from "react";
import Loader from "./components/Loader";
import Cursor from "./components/Cursor";
import PillNav from "./components/PillNav";
import ProgressBar from "./components/ProgressBar";
import ThemeToggle from "./components/ThemeToggle";
import BackToTop from "./components/BackToTop";
import { useTheme } from "./hooks/useTheme";
import { useActiveSection } from "./hooks/useActiveSection";
import { useKeyboardNav } from "./hooks/useKeyboardNav";
import { startPx } from "./hooks/scrollGeometry";
import { projects, experience } from "./data/profile";

import Hero from "./sections/Hero";
import Activities from "./sections/Activities";
import ProjectsExperience from "./sections/ProjectsExperience";
import Skills from "./sections/Skills";
import About from "./sections/About";
import Contact from "./sections/Contact";

const LABELS = ["Home","Activities","Work","Skills","About","Contact"];
const WORK_ITEM_COUNT = projects.length + experience.length;
// Extra viewport-heights each pinned section consumes beyond its base 100vh:
// Home (index 0) is pinned for the MacBook video; Work (index 2) is pinned for
// the word-reveal slides, one extra screen per project/experience item.
const EXTRA_VH = [1, 0, WORK_ITEM_COUNT, 0, 0, 0];

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const { theme, toggle } = useTheme();
  const { active, progress } = useActiveSection(rootRef, LABELS.length, EXTRA_VH);
  useKeyboardNav(rootRef, LABELS.length, active, EXTRA_VH);

  // Note: smooth scrolling for nav clicks comes from CSS `scroll-behavior: smooth`
  // on .snap-root; native scrolling (not a JS library) so it works correctly with
  // the pinned/sticky sections below.

  // Easter egg: Konami-lite → confetti-ish flash.
  useEffect(() => {
    const seq = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown"]; let idx = 0;
    const onKey = (e: KeyboardEvent) => {
      idx = e.key === seq[idx] ? idx + 1 : 0;
      if (idx === seq.length) { idx = 0; document.body.animate([{ filter: "hue-rotate(0deg)" },{ filter: "hue-rotate(360deg)" }], { duration: 1200 }); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (i: number) => {
    const clamped = Math.min(LABELS.length - 1, Math.max(0, i));
    rootRef.current?.scrollTo({ top: startPx(EXTRA_VH, clamped), behavior: "smooth" });
  };

  return (
    <>
      <Loader onDone={() => setLoaded(true)} />
      <Cursor />
      <ProgressBar progress={progress} />
      <ThemeToggle theme={theme} toggle={toggle} />
      <PillNav labels={LABELS} active={active} onGo={go} progress={progress} />
      <BackToTop show={active > 0} onClick={() => go(0)} />
      <div ref={rootRef} className="snap-root">
        <Hero />
        <Activities />
        <ProjectsExperience />
        <Skills />
        <About />
        <Contact />
      </div>
    </>
  );
}
