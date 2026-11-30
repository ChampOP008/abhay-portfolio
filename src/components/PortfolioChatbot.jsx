import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  CornerDownLeft,
  Cpu,
  RotateCcw,
  Terminal,
  X,
} from 'lucide-react';
import { generateBotReply } from '../utils/chatbotEngine';

const COMMAND_PROMPTS = [
  { label: 'Cloud Experience', query: 'Tell me about his experience' },
  { label: 'AWS & Tech Stack', query: 'What are his top skills?' },
  { label: 'Featured Projects', query: 'Show his projects' },
  { label: '16 Certifications', query: 'Education & certifications' },
  { label: 'Hire & Contact', query: 'How can I contact or hire him?' },
  { label: 'Resume PDF', query: 'Download resume' },
];

const THINKING_STEPS = [
  'Indexing cloud & project graph...',
  'Matching verified credentials...',
  'Composing concise response...',
];

const INITIAL_MESSAGES = [
  {
    id: 'welcome-1',
    sender: 'bot',
    text: `Welcome to **ABHAY.AI**. Ask anything about Abhay's **AWS Cloud Analyst** experience, **16 AWS/Fortinet/Forage certifications**, or **Cybersecurity, Cloud & AI/ML projects**.`,
    actions: [
      { label: 'Explore Projects', href: '#projects' },
      { label: 'Open Resume', href: '#resume' },
    ],
  },
];

/* Animated 5-bar Neural Waveform Emblem (zero emojis / zero stars) */
function NeuralWaveGlyph({ compact = false }) {
  const heights = compact
    ? [
        ['35%', '85%', '45%'],
        ['75%', '30%', '90%'],
        ['45%', '100%', '40%'],
        ['85%', '35%', '75%'],
      ]
    : [
        ['30%', '85%', '40%'],
        ['70%', '35%', '95%'],
        ['45%', '100%', '50%'],
        ['85%', '30%', '80%'],
        ['40%', '75%', '35%'],
      ];

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-[2.5px] ${compact ? 'h-4 w-4' : 'h-5 w-6'}`}
    >
      {heights.map((keyframes, idx) => (
        <motion.span
          key={idx}
          animate={{ height: keyframes }}
          transition={{
            duration: 1.1 + idx * 0.14,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-[2.5px] rounded-full bg-gradient-to-t from-emerald-500 to-teal-300"
        />
      ))}
    </div>
  );
}

/* Multi-Stage Thinking Indicator with animated neural bars + live reasoning step */
function ThinkingTelemetry() {
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % THINKING_STEPS.length);
    }, 320);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      className="relative overflow-hidden rounded-2xl border border-emerald-500/30 bg-slate-100/90 p-3.5 dark:border-emerald-400/25 dark:bg-[#0d1914]"
    >
      {/* Top Scanning Shimmer Bar */}
      <motion.div
        animate={{ x: ['-100%', '200%'] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-0 left-0 h-[2px] w-1/2 bg-gradient-to-r from-transparent via-emerald-400 to-transparent"
      />

      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-500/15">
            <NeuralWaveGlyph compact />
          </div>
          <div>
            <p className="font-mono text-[10px] font-bold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              Thinking
            </p>
            <AnimatePresence mode="wait">
              <motion.p
                key={THINKING_STEPS[stepIdx]}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="font-mono text-[11px] text-slate-600 dark:text-zinc-300"
              >
                {THINKING_STEPS[stepIdx]}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
      </div>
    </motion.div>
  );
}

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
  const [showPrompts, setShowPrompts] = useState(true);
  const [copiedText, setCopiedText] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const typingTimerRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 220);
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

    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: 'user',
        text: trimmed,
      },
    ]);
    setInput('');
    setIsTyping(true);
    setShowPrompts(false);

    const delay = 820 + Math.min(350, trimmed.length * 10);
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
    setShowPrompts(true);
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
      {/* Architectural AI Command Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            aria-label="ABHAY.AI Command Assistant"
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 340, damping: 28 }}
            style={{ transformOrigin: 'bottom right' }}
            className="fixed inset-x-3 bottom-36 z-50 flex h-[66vh] max-h-[530px] flex-col overflow-hidden rounded-3xl border border-slate-300/80 bg-white/95 shadow-2xl shadow-slate-900/25 backdrop-blur-2xl sm:inset-x-auto sm:right-6 sm:bottom-36 sm:w-[410px] dark:border-emerald-400/25 dark:bg-[#070d0b]/95 dark:shadow-black/80"
          >
            {/* Top Laser Accent Rim */}
            <div className="h-[2px] w-full bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-400" />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-50/90 px-4 py-3 dark:border-white/10 dark:bg-[#0b1411]">
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/35 bg-[#091712] shadow-inner">
                  <NeuralWaveGlyph />
                  <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0b1411] bg-emerald-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-mono text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                      ABHAY.AI
                    </h3>
                    <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-600 uppercase dark:text-emerald-300">
                      Neural Core
                    </span>
                  </div>
                  <p className="font-mono text-[10px] text-slate-500 dark:text-zinc-400">
                    Cloud · Security · Portfolio Assistant
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setShowPrompts((s) => !s)}
                  title="Toggle suggested queries"
                  aria-label="Toggle suggested queries"
                  className="inline-flex h-8 items-center gap-1 rounded-xl border border-slate-200/80 bg-white px-2 font-mono text-[10px] font-semibold text-slate-600 transition hover:border-emerald-400 hover:text-emerald-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:text-emerald-300"
                >
                  <span>Topics</span>
                  <ChevronDown
                    className={`h-3 w-3 transition-transform ${showPrompts ? 'rotate-180' : ''}`}
                  />
                </button>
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

            {/* Editorial Telemetry Messages Stream */}
            <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';
                if (isUser) {
                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 8, x: 10 }}
                      animate={{ opacity: 1, y: 0, x: 0 }}
                      transition={{ duration: 0.22 }}
                      className="flex flex-col items-end"
                    >
                      <span className="mb-1 font-mono text-[9px] font-semibold tracking-wider text-slate-400 uppercase dark:text-zinc-500">
                        You
                      </span>
                      <div className="max-w-[85%] rounded-2xl rounded-tr-sm border border-emerald-400/30 bg-emerald-400 px-3.5 py-2.5 text-[13px] font-semibold text-slate-950 shadow-sm">
                        {msg.text}
                      </div>
                    </motion.div>
                  );
                }

                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10, x: -10 }}
                    animate={{ opacity: 1, y: 0, x: 0 }}
                    transition={{ duration: 0.26 }}
                    className="relative rounded-2xl border border-slate-200/90 bg-slate-50/90 p-3.5 pl-4 dark:border-white/10 dark:bg-[#0c1612]"
                  >
                    {/* Left Emerald Accent Line */}
                    <span className="absolute top-3 bottom-3 left-0 w-[3px] rounded-r-full bg-gradient-to-b from-emerald-400 to-teal-500" />

                    <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[9px] font-bold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
                      <Cpu className="h-3 w-3" />
                      <span>ABHAY.AI Response</span>
                    </div>

                    <div className="text-[13px] leading-relaxed text-slate-700 dark:text-zinc-300">
                      {renderFormattedText(msg.text)}
                    </div>

                    {msg.actions && msg.actions.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-2.5 dark:border-white/10">
                        {msg.actions.map((action) => {
                          if (action.copy) {
                            const isCopied = copiedText === action.copy;
                            return (
                              <button
                                key={action.label}
                                type="button"
                                onClick={() => handleCopy(action.copy)}
                                className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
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
                              className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
                            >
                              {action.label}
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>
                );
              })}

              {/* Multi-stage Thinking Telemetry */}
              <AnimatePresence>{isTyping && <ThinkingTelemetry />}</AnimatePresence>

              <div ref={messagesEndRef} />
            </div>

            {/* Collapsible 2-Column Command Topics Deck */}
            <AnimatePresence>
              {showPrompts && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden border-t border-slate-200/70 bg-slate-50/80 px-3 py-2.5 dark:border-white/10 dark:bg-[#0a120f]"
                >
                  <div className="grid grid-cols-2 gap-1.5">
                    {COMMAND_PROMPTS.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => sendMessage(item.query)}
                        className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-left font-mono text-[10px] font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-emerald-400/50 dark:hover:text-emerald-300"
                      >
                        <span className="truncate">{item.label}</span>
                        <ArrowRight className="h-3 w-3 shrink-0 opacity-50 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Command Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 border-t border-slate-200/80 bg-white px-3 py-2.5 dark:border-white/10 dark:bg-[#070d0b]"
            >
              <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-emerald-500 dark:border-white/10 dark:bg-[#0c1612]">
                <Terminal className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Query skills, projects, AWS certs..."
                  className="w-full bg-transparent font-mono text-xs text-slate-900 placeholder:text-slate-400 outline-none dark:text-white dark:placeholder:text-zinc-500"
                />
              </div>
              <motion.button
                type="submit"
                whileTap={{ scale: 0.92 }}
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-400 text-slate-950 shadow-sm transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <CornerDownLeft className="h-4 w-4" />
              </motion.button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Unified Magnetic Neural Dock Launcher (Zero Emojis, Zero Star Icons) */}
      <div className="fixed right-4 bottom-20 z-50 sm:right-6 sm:bottom-20">
        <motion.button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          aria-label={isOpen ? 'Close ABHAY.AI assistant' : 'Open ABHAY.AI assistant'}
          className="group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-emerald-400/40 bg-white/95 px-3 py-2.5 shadow-2xl shadow-emerald-950/20 backdrop-blur-xl transition hover:border-emerald-400 dark:bg-[#09130f]/95 dark:shadow-black/80"
        >
          {/* Subtle animated border sweep */}
          <motion.span
            aria-hidden="true"
            animate={{ x: ['-120%', '220%'] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.4 }}
            className="pointer-events-none absolute top-0 left-0 h-[1.5px] w-1/2 bg-gradient-to-r from-transparent via-emerald-400 to-transparent"
          />

          {/* Neural Waveform Core Tile */}
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-400/35 bg-[#071510] shadow-inner">
            <AnimatePresence mode="wait" initial={false}>
              {isOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <X className="h-4 w-4 text-emerald-300" />
                </motion.span>
              ) : (
                <motion.span
                  key="wave"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.16 }}
                >
                  <NeuralWaveGlyph />
                </motion.span>
              )}
            </AnimatePresence>
            <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#09130f] bg-emerald-400" />
          </span>

          {/* Crisp Typography Label (always clean on sm+, compact icon on narrow mobile if closed? Actually fits nicely!) */}
          <span className="hidden flex-col items-start pr-1 text-left sm:flex">
            <span className="font-mono text-xs font-bold tracking-wide text-slate-900 dark:text-white">
              {isOpen ? 'CLOSE AI' : 'ABHAY.AI'}
            </span>
            <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
              {isOpen ? 'Minimize console' : 'Interactive assistant'}
            </span>
          </span>
        </motion.button>
      </div>
    </>
  );
}
