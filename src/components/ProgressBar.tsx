export default function ProgressBar({ progress }: { progress: number }) {
  return (
    <div className="fixed top-0 left-0 right-0 h-1 z-50" style={{ background: "transparent" }}>
      <div className="h-full origin-left" style={{ transform: `scaleX(${progress})`, background: "linear-gradient(90deg,var(--accent),var(--accent2))", transition: "transform .1s linear" }} />
    </div>
  );
}
