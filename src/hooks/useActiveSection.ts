import { RefObject, useEffect, useState } from "react";
import { startPx } from "./scrollGeometry";

// Tracks which snap section is in view + scroll progress (0..1).
// `extraVh[i]` = extra viewport-heights section i consumes due to being pinned.
export function useActiveSection(rootRef: RefObject<HTMLElement>, count: number, extraVh: number[] = []) {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const onScroll = () => {
      const probe = root.scrollTop + window.innerHeight * 0.5;
      let idx = 0;
      for (let i = 0; i < count; i++) {
        if (probe >= startPx(extraVh, i)) idx = i;
      }
      setActive(idx);
      const max = root.scrollHeight - root.clientHeight;
      setProgress(max > 0 ? root.scrollTop / max : 0);
    };
    root.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => root.removeEventListener("scroll", onScroll);
  }, [rootRef, count, extraVh]);
  return { active, progress };
}
