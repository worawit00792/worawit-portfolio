import { RefObject, useEffect } from "react";
import { startPx } from "./scrollGeometry";

// Arrow / Page keys jump between full-screen sections.
export function useKeyboardNav(rootRef: RefObject<HTMLElement>, count: number, active: number, extraVh: number[] = []) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const go = (i: number) => {
      const clamped = Math.min(count - 1, Math.max(0, i));
      root.scrollTo({ top: startPx(extraVh, clamped), behavior: "smooth" });
    };
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (["ArrowDown", "PageDown"].includes(e.key)) { e.preventDefault(); go(active + 1); }
      if (["ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); go(active - 1); }
      if (e.key === "Home") { e.preventDefault(); go(0); }
      if (e.key === "End") { e.preventDefault(); go(count - 1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [rootRef, count, active, extraVh]);
}
