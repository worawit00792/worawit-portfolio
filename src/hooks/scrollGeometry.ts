// Some sections are pinned (position: sticky) inside a taller wrapper so the
// user stays looking at them for extra scroll distance (Home's video, Work's
// word-reveal). `extraVh` holds, per section index, how many EXTRA viewport
// heights that section consumes beyond its base 100vh. A normal section has 0.
export function slotHeightPx(extraVh: number[], i: number) {
  return window.innerHeight * (1 + (extraVh[i] || 0));
}

export function startPx(extraVh: number[], i: number) {
  let sum = 0;
  for (let k = 0; k < i; k++) sum += slotHeightPx(extraVh, k);
  return sum;
}
