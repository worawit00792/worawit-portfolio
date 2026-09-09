import { motion } from "framer-motion";
type Props = { labels: string[]; active: number; onGo: (i: number) => void };
export default function NavDots({ labels, active, onGo }: Props) {
  return (
    <nav className="fixed right-4 md:right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3" aria-label="Section navigation">
      {labels.map((l, i) => (
        <button key={l} data-hover onClick={() => onGo(i)} aria-label={`Go to ${l}`} aria-current={active === i}
          className="group flex items-center justify-end gap-2">
          <span className="opacity-0 group-hover:opacity-100 transition text-xs font-mono px-2 py-1 rounded glass whitespace-nowrap">{l}</span>
          <span className="relative grid place-items-center w-3 h-3">
            <span className={`rounded-full transition-all duration-300 ${active === i ? "w-3 h-3" : "w-2 h-2"}`}
              style={{ background: active === i ? "linear-gradient(120deg,var(--accent),var(--accent2))" : "var(--muted)" }} />
            {active === i && <motion.span layoutId="dot-ring" className="absolute inset-0 rounded-full ring-2" style={{ ["--tw-ring-color" as any]: "var(--accent)" }} />}
          </span>
        </button>
      ))}
    </nav>
  );
}
