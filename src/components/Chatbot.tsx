"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Loader2, Mail, Send, X } from "lucide-react";
import { trackEvent } from "./Analytics";
import { useDict } from "@/i18n/LocaleProvider";
import { FaWhatsapp } from "react-icons/fa";
import { PROFILE } from "@/data/profile";

type Msg = { role: "user" | "assistant"; content: string };


/** Turns /paths and https:// URLs in a reply into links. */
function Linkified({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s),]+|\s\/[a-z][a-z0-9\-/]*)/gi);
  return (
    <>
      {parts.map((part, i) => {
        const t = part.trim();
        if (/^https?:\/\//.test(t)) {
          return (
            <a key={i} href={t} target="_blank" rel="noopener noreferrer" className="break-all text-accent-soft underline underline-offset-2">
              {t}
            </a>
          );
        }
        if (/^\/[a-z]/.test(t)) {
          return (
            <span key={i}>
              {" "}
              <Link href={t} className="text-accent-soft underline underline-offset-2">
                {t}
              </Link>
            </span>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

export function Chatbot() {
  const t = useDict();
  const GREETING: Msg = { role: "assistant", content: t.chat.greeting };
  const SUGGESTIONS = t.chat.suggestions;
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;
    const next = [...messages, { role: "user" as const, content }];
    setMessages(next);
    setInput("");
    setLoading(true);
    trackEvent("chat_message", { length: content.length });
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(1) }),
      });
      const data = (await res.json().catch(() => ({}))) as { reply?: string };
      setMessages((m) => [...m, { role: "assistant", content: data.reply || t.chat.error }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: t.chat.connectError }]);
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    send(input);
  }

  return (
    <div className="fixed bottom-5 end-5 z-[55]">
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label={t.chat.dialog}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mb-3 flex h-[min(560px,calc(100vh-120px))] w-[min(380px,calc(100vw-40px))] flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0b0e13]/95 shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-xl"
          >
            <header className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05]">
                  <Bot className="h-4 w-4 text-white" aria-hidden="true" />
                  <span className="absolute -bottom-0.5 -end-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0b0e13] bg-mint" />
                </span>
                <div>
                  <p className="dm-sans text-sm font-bold text-white">{t.chat.title}</p>
                  <p className="text-[11px] text-gray-400">{t.chat.subtitle}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.chat.closeAria}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-gray-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </header>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <p
                    className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "rounded-ee-md bg-white/[0.12] text-white"
                        : "rounded-es-md border border-white/10 bg-white/[0.03] text-gray-200"
                    }`}
                  >
                    <Linkified text={m.content} />
                  </p>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <p className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-gray-400">
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> {t.chat.thinking}
                  </p>
                </div>
              )}
              {messages.length === 1 && !loading && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="rounded-full border border-accent/25 bg-accent/[0.06] px-3 py-1.5 text-xs text-gray-200 transition hover:border-accent/50 hover:text-white"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-white/10 p-3">
              <label htmlFor="chat-input" className="sr-only">
                {t.chat.yourMessage}
              </label>
              <input
                id="chat-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={1000}
                placeholder={t.chat.placeholder}
                autoComplete="off"
                className="min-h-[42px] flex-1 rounded-full border border-white/12 bg-white/[0.04] px-4 text-sm text-white placeholder:text-gray-500 outline-none transition focus:border-accent/50"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label={t.chat.send}
                className="glass-pill-btn inline-flex h-[42px] w-[42px] items-center justify-center rounded-full text-white disabled:opacity-40"
              >
                <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Launcher: one chatbot button that reveals WhatsApp · AI Chatbot · Contact */}
      <div className="flex flex-col items-end gap-3">
        <AnimatePresence>
          {menuOpen && !open && (
            <motion.ul
              key="speed-dial"
              initial="hidden"
              animate="show"
              exit="hidden"
              variants={{ show: { transition: { staggerChildren: 0.05, staggerDirection: -1 } }, hidden: {} }}
              className="flex flex-col items-end gap-3"
            >
              {[
                {
                  key: "whatsapp",
                  label: t.chat.whatsapp,
                  dot: "#25D366",
                  circle: "bg-[#25D366] text-white shadow-[0_10px_26px_rgba(37,211,102,0.4)]",
                  icon: <FaWhatsapp className="h-5 w-5" aria-hidden="true" />,
                  href: PROFILE.whatsappUrl,
                  external: true,
                  onClick: () => trackEvent("whatsapp_click", { location: "floating" }),
                },
                {
                  key: "chatbot",
                  label: t.chat.aiChatbot,
                  dot: "#7fd8de",
                  circle: "btn-primary",
                  icon: <Bot className="h-5 w-5" aria-hidden="true" />,
                  onClick: () => {
                    setOpen(true);
                    trackEvent("chat_open");
                  },
                },
                {
                  key: "contact",
                  label: t.chat.contactUs,
                  dot: "#94a3b8",
                  circle: "bg-[#1b2128] text-white shadow-[0_10px_26px_rgba(0,0,0,0.45)]",
                  icon: <Mail className="h-5 w-5" aria-hidden="true" />,
                  href: "/contact",
                },
              ].map((item) => {
                const content = (
                  <>
                    <span className="flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-gray-900 shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.dot }} aria-hidden="true" />
                      {item.label}
                    </span>
                    <span className={`relative inline-flex h-11 w-11 items-center justify-center rounded-full transition group-hover:scale-105 ${item.circle}`}>
                      {item.icon}
                      <span
                        aria-hidden="true"
                        className="absolute -end-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white"
                        style={{ backgroundColor: item.dot }}
                      />
                    </span>
                  </>
                );
                return (
                  <motion.li
                    key={item.key}
                    variants={{ hidden: { opacity: 0, y: 14, scale: 0.9 }, show: { opacity: 1, y: 0, scale: 1 } }}
                    transition={{ duration: 0.18 }}
                  >
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        onClick={() => {
                          item.onClick?.();
                          setMenuOpen(false);
                        }}
                        className="group flex items-center gap-3"
                      >
                        {content}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          item.onClick?.();
                          setMenuOpen(false);
                        }}
                        className="group flex items-center gap-3"
                      >
                        {content}
                      </button>
                    )}
                  </motion.li>
                );
              })}
            </motion.ul>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => {
            if (open) setOpen(false);
            else setMenuOpen((v) => !v);
          }}
          aria-expanded={open || menuOpen}
          aria-label={open || menuOpen ? t.chat.closeAria : t.chat.openAria}
          className="btn-primary relative inline-flex h-[52px] w-[52px] items-center justify-center rounded-full ring-1 ring-white/30 transition hover:scale-105"
        >
          {!open && !menuOpen && (
            <>
              <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-[#7fd8de] opacity-20" />
              <span aria-hidden="true" className="absolute -end-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-[#07090d] bg-mint" />
            </>
          )}
          <motion.span
            key={open || menuOpen ? "x" : "bot"}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="relative inline-flex"
          >
            {open || menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Bot className="h-[22px] w-[22px]" aria-hidden="true" />}
          </motion.span>
        </button>
      </div>
    </div>
  );
}
