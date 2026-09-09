import { ArrowUp } from "lucide-react";
export default function BackToTop({ show, onClick }: { show: boolean; onClick: () => void }) {
  if (!show) return null;
  return (
    <button data-hover onClick={onClick} aria-label="Back to top"
      className="fixed bottom-5 left-5 z-40 grid place-items-center w-11 h-11 rounded-full glass">
      <ArrowUp size={18} />
    </button>
  );
}
