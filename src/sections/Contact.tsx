import { Mail, Facebook, Copy, Check } from "lucide-react";
import { useState } from "react";
import { profile } from "../data/profile";
import Reveal from "../animations/Reveal";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard not available — the mailto link below still works
    }
  };

  return (
    <section id="contact" className="snap-section aurora sec-light">
      <div className="relative z-10 w-full max-w-2xl text-center">
        <Reveal>
          <p className="font-mono text-xs tracking-widest mb-4" style={{ color: "var(--accent2)" }}>THANKS FOR STOPPING BY</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-5">Let's <span className="gradient-text">connect</span></h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-lg mx-auto mb-10" style={{ color: "var(--muted)" }}>
            Thanks for taking the time to look through my work. I'm currently looking for an
            internship where I can contribute, keep learning, and grow with a real team.
            If you think I could be a good fit, I'd love to hear from you.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <button data-hover onClick={copyEmail}
            className="inline-flex items-center gap-2 glass rounded-full pl-4 pr-2 py-2 mb-8 text-sm">
            <Mail size={16} style={{ color: "var(--accent)" }} />
            <span>{profile.contact.email}</span>
            <span className="grid place-items-center w-8 h-8 rounded-full" style={{ background: "var(--card)" }}>
              {copied ? <Check size={14} style={{ color: "var(--accent)" }} /> : <Copy size={14} />}
            </span>
          </button>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a data-hover href={profile.contact.facebook} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-medium"
              style={{ background: "linear-gradient(120deg,var(--accent),var(--accent2))" }}>
              <Facebook size={18} /> Facebook
            </a>
          </div>
        </Reveal>

        <p className="text-center text-xs mt-14" style={{ color: "var(--muted)" }}>© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </section>
  );
}
