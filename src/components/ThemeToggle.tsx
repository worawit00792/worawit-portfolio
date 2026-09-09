import { Moon, Sun } from "lucide-react";
export default function ThemeToggle({ theme, toggle }: { theme: string; toggle: () => void }) {
  return (
    <button data-hover onClick={toggle} aria-label="Toggle theme"
      className="fixed top-4 right-4 z-50 grid place-items-center w-10 h-10 rounded-full glass">
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
