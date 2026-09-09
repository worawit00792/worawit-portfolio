import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, X } from "lucide-react";
import { answerFor, starters } from "../utils/assistant";

type Msg = { role: "user" | "bot"; text: string };

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "bot", text: "Hi! I'm Worawit's assistant. Ask me anything about him." }]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), [msgs, open]);

  const send = (text: string) => {
    const q = text.trim(); if (!q) return;
    setMsgs((m) => [...m, { role: "user", text: q }]);
    setInput("");
    setTimeout(() => setMsgs((m) => [...m, { role: "bot", text: answerFor(q) }]), 400);
  };

  return (
    <>
      <button data-hover onClick={() => setOpen((o) => !o)} aria-label="Open AI assistant"
        className="fixed bottom-5 right-5 z-40 grid place-items-center w-14 h-14 rounded-full text-white shadow-xl"
        style={{ background: "linear-gradient(120deg,var(--accent),var(--accent2))" }}>
        {open ? <X size={22} /> : <Bot size={22} />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            className="fixed bottom-24 right-5 z-40 w-[min(92vw,360px)] h-[460px] rounded-2xl glass flex flex-col overflow-hidden">
            <div className="px-4 py-3 border-b flex items-center gap-2" style={{ borderColor: "var(--border)" }}>
              <span className="grid place-items-center w-8 h-8 rounded-full text-white" style={{ background: "linear-gradient(120deg,var(--accent),var(--accent2))" }}><Bot size={16} /></span>
              <div><div className="text-sm font-semibold">Portfolio Assistant</div><div className="text-[11px]" style={{ color: "var(--muted)" }}>Ask about Worawit</div></div>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm ${m.role === "user" ? "text-white" : "glass"}`}
                    style={m.role === "user" ? { background: "linear-gradient(120deg,var(--accent),var(--accent2))" } : {}}>{m.text}</div>
                </div>
              ))}
              <div ref={endRef} />
            </div>
            <div className="px-3 pb-2 flex flex-wrap gap-1">
              {starters.map((s) => (
                <button key={s} data-hover onClick={() => send(s)} className="text-[11px] px-2 py-1 rounded-full glass">{s}</button>
              ))}
            </div>
            <div className="p-3 border-t flex gap-2" style={{ borderColor: "var(--border)" }}>
              <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send(input)}
                placeholder="Type a question…" className="flex-1 bg-transparent outline-none text-sm px-3 py-2 rounded-full glass" />
              <button data-hover onClick={() => send(input)} aria-label="Send"
                className="grid place-items-center w-9 h-9 rounded-full text-white" style={{ background: "linear-gradient(120deg,var(--accent),var(--accent2))" }}><Send size={16} /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
