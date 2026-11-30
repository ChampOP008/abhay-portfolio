import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { generateBotReply, QUICK_PROMPTS } from '../utils/chatbotEngine';

function AnimatedBotLogo({ size = 28 }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{ y: [0, -1.5, 0] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      {/* Antenna Stem & Glowing Beacon */}
      <line x1="18" y1="6.5" x2="18" y2="10.5" stroke="#06281e" strokeWidth="2.2" strokeLinecap="round" />
      <motion.circle
        cx="18"
        cy="4.5"
        r="2.4"
        fill="#ecfdf5"
        animate={{ scale: [1, 1.3, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Side Ear Pods */}
      <rect x="3.5" y="16" width="3" height="7.5" rx="1.5" fill="#06281e" />
      <rect x="29.5" y="16" width="3" height="7.5" rx="1.5" fill="#06281e" />

      {/* Robot Head Shell */}
      <rect x="6.5" y="10.5" width="23" height="19" rx="7" fill="#071510" stroke="#ecfdf5" strokeWidth="1.5" />

      {/* Dark Visor Screen */}
      <rect x="9.5" y="13.8" width="17" height="12.4" rx="4" fill="#0d231b" />

      {/* Blinking Glowing Eyes */}
      <motion.ellipse
        cx="14.2"
        cy="18.8"
        rx="1.8"
        ry="2.2"
        fill="#34d399"
        animate={{ scaleY: [1, 1, 0.12, 1, 1] }}
        transition={{ duration: 3.6, times: [0, 0.86, 0.91, 0.96, 1], repeat: Infinity }}
      />
      <motion.ellipse
        cx="21.8"
        cy="18.8"
        rx="1.8"
        ry="2.2"
        fill="#34d399"
        animate={{ scaleY: [1, 1, 0.12, 1, 1] }}
        transition={{ duration: 3.6, times: [0, 0.86, 0.91, 0.96, 1], repeat: Infinity }}
      />

      {/* Friendly Smile */}
      <path
        d="M14.5 23C15.5 24.3 20.5 24.3 21.5 23"
        stroke="#6ee7b7"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}

const INITIAL_MESSAGES = [
  {
    id: 'welcome-1',
    sender: 'bot',
    text: `Hi! I'm **Abhay's AI Portfolio Assistant**. Ask me about his AWS cloud experience, Flutter & React projects, skills, or how to hire him.`,
    actions: [
      { label: 'View Projects', href: '#projects' },
      { label: 'View Resume', href: '#resume' },
    ],
  },
];

function renderFormattedText(text) {
  return text.split('\n').map((line, lineIdx) => {
    const parts = line.split(/(\*\*.*?\*\*)/g);
    return (
      <span key={lineIdx} className="block min-h-[1.1em]">
        {parts.map((part, idx) =>
          part.startsWith('**') && part.endsWith('**') ? (
            <strong key={idx} className="font-semibold text-slate-950 dark:text-white">
              {part.slice(2, -2)}
            </strong>
          ) : (
            <span key={idx}>{part}</span>
          )
        )}
      </span>
    );
  });
}

export default function PortfolioChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedText, setCopiedText] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const typingTimerRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    };
  }, [isOpen]);

  const sendMessage = (rawText) => {
    const trimmed = rawText.trim();
    if (!trimmed || isTyping) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const delay = 420 + Math.min(350, trimmed.length * 8);
    typingTimerRef.current = setTimeout(() => {
      const reply = generateBotReply(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          ...reply,
        },
      ]);
      setIsTyping(false);
    }, delay);
  };

  const handleReset = () => {
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    setIsTyping(false);
    setMessages(INITIAL_MESSAGES);
  };

  const handleCopy = async (val) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedText(val);
      setTimeout(() => setCopiedText(null), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <>
      {/* Responsive Animated Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            aria-label="Portfolio AI Assistant"
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            style={{ transformOrigin: 'bottom right' }}
            className="fixed inset-x-3 bottom-36 z-50 flex h-[64vh] max-h-[500px] flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white/95 shadow-2xl shadow-slate-900/20 backdrop-blur-2xl sm:inset-x-auto sm:right-6 sm:bottom-38 sm:w-[390px] dark:border-white/15 dark:bg-[#0a100e]/95 dark:shadow-black/70"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-50/90 px-4 py-3 dark:border-white/10 dark:bg-[#0f1714]">
              <div className="flex items-center gap-3">
                <div className="relative h-9 w-9 overflow-hidden rounded-xl border border-emerald-500/40 bg-white p-0.5">
                  <img
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.shortName}
                    className="h-full w-full rounded-[8px] object-cover object-top"
                  />
                  <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-400 dark:border-[#0f1714]" />
                </div>
                <div>
                  <h3 className="flex items-center gap-1.5 font-display text-sm font-bold text-slate-900 dark:text-white">
                    <span>🤖</span>
                    Abhay Assistant
                    <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
                  </h3>
                  <p className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                    Online · Instant Portfolio Q&amp;A
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset chat"
                  title="Reset chat"
                  className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-200/70 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-200/70 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4">
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10, x: isUser ? 12 : -12 }}
                    animate={{ opacity: 1, y: 0, x: 0 }}
                    transition={{ duration: 0.24, ease: 'easeOut' }}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                        isUser
                          ? 'rounded-br-sm bg-emerald-500 font-medium text-slate-950 shadow-sm'
                          : 'rounded-bl-sm border border-slate-200/80 bg-slate-100/90 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300'
                      }`}
                    >
                      {isUser ? msg.text : renderFormattedText(msg.text)}
                    </div>

                    {/* Action Chips inside Bot Messages */}
                    {!isUser && msg.actions && msg.actions.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {msg.actions.map((action) => {
                          if (action.copy) {
                            const isCopied = copiedText === action.copy;
                            return (
                              <button
                                key={action.label}
                                type="button"
                                onClick={() => handleCopy(action.copy)}
                                className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
                              >
                                {isCopied ? (
                                  <>
                                    <Check className="h-3 w-3" /> Copied
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3 w-3" /> {action.label}
                                  </>
                                )}
                              </button>
                            );
                          }

                          return (
                            <a
                              key={action.label}
                              href={action.href}
                              download={action.download || undefined}
                              target={action.external ? '_blank' : undefined}
                              rel={action.external ? 'noreferrer' : undefined}
                              onClick={() => {
                                if (action.href?.startsWith('#') && window.innerWidth < 640) {
                                  setIsOpen(false);
                                }
                              }}
                              className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
                            >
                              {action.label}
                              {action.external && <ExternalLink className="h-2.5 w-2.5" />}
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>
                );
              })}

              {/* Animated Typing Indicator */}
              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    className="flex items-center gap-1.5 self-start rounded-2xl rounded-bl-sm border border-slate-200/80 bg-slate-100/90 px-3.5 py-2.5 dark:border-white/10 dark:bg-white/5"
                  >
                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                        transition={{
                          duration: 0.7,
                          repeat: Infinity,
                          delay: dot * 0.15,
                          ease: 'easeInOut',
                        }}
                        className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Suggestions Strip */}
            <div className="border-t border-slate-200/70 bg-slate-50/70 px-3 py-2 dark:border-white/10 dark:bg-[#0d1411]">
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="shrink-0 rounded-full border border-slate-200 bg-white px-2.5 py-1 font-mono text-[10px] font-medium text-slate-700 transition hover:border-emerald-400 hover:text-emerald-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-emerald-400/50 dark:hover:text-emerald-300"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 border-t border-slate-200/80 bg-white px-3 py-2.5 dark:border-white/10 dark:bg-[#0a100e]"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, projects, resume..."
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-emerald-500 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-zinc-500"
              />
              <motion.button
                type="submit"
                whileTap={{ scale: 0.92 }}
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-400 text-slate-950 shadow-sm transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Send className="h-4 w-4" />
              </motion.button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button (raised above hosting badges like Netlify) */}
      <div className="fixed right-4 bottom-20 z-50 flex items-center gap-2.5 sm:right-6 sm:bottom-20">
        <AnimatePresence>
          {!isOpen && (
            <motion.button
              type="button"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              whileHover={{ y: -2 }}
              onClick={() => setIsOpen(true)}
              className="hidden items-center gap-1.5 rounded-full border border-emerald-400/30 bg-white/95 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-slate-800 shadow-lg shadow-emerald-500/10 backdrop-blur sm:inline-flex dark:border-emerald-400/25 dark:bg-[#0d1713]/95 dark:text-emerald-300"
            >
              <span aria-hidden="true">🤖</span>
              <span>Ask Abhay AI</span>
              <span aria-hidden="true">✨</span>
            </motion.button>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          whileHover={{ scale: 1.08, rotate: isOpen ? 0 : 4 }}
          whileTap={{ scale: 0.92 }}
          aria-label={isOpen ? 'Close portfolio chatbot' : 'Open portfolio chatbot'}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 via-teal-400 to-emerald-500 text-slate-950 shadow-xl shadow-emerald-500/35 ring-2 ring-white/90 dark:ring-[#060908]"
        >
          {!isOpen && (
            <>
              <span className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-emerald-400/35 [animation-duration:2.6s]" />
              <span className="pointer-events-none absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border border-white bg-slate-950 text-[10px] shadow dark:border-[#060908]">
                💬
              </span>
            </>
          )}
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isOpen ? 'close' : 'open'}
              initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.18 }}
              className="flex items-center justify-center"
            >
              {isOpen ? <X className="h-5 w-5" /> : <AnimatedBotLogo size={34} />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>
    </>
  );
}
