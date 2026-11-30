import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Check,
  Clock,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Radio,
  Send,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const INQUIRY_TOPICS = [
  {
    id: 'cloud',
    label: 'AWS / Cloud Role',
    subject: 'AWS Cloud / DevOps Opportunity',
    starter: 'Hi Abhay, we are hiring for a Cloud / AWS Engineer role and would love to connect.',
  },
  {
    id: 'fullstack',
    label: 'Full-Stack / Flutter',
    subject: 'Full-Stack / Flutter Collaboration',
    starter: 'Hi Abhay, I saw your React & Flutter projects and would like to discuss building an app.',
  },
  {
    id: 'security',
    label: 'Security / Audit',
    subject: 'Security & API Audit Inquiry',
    starter: 'Hi Abhay, loved API Sentinel and your Fortinet/Forage work — let us talk!',
  },
  {
    id: 'hello',
    label: 'Say Hello 👋',
    subject: 'Hello from your Portfolio!',
    starter: '',
  },
];

function getMumbaiTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return 'IST (UTC+5:30)';
  }
}

export default function ContactSection() {
  const [selectedTopic, setSelectedTopic] = useState(INQUIRY_TOPICS[0]);
  const [copiedField, setCopiedField] = useState(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [messageTouched, setMessageTouched] = useState(false);
  const [sent, setSent] = useState(false);
  const [istTime, setIstTime] = useState(getMumbaiTime);

  useEffect(() => {
    const timer = setInterval(() => setIstTime(getMumbaiTime()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleTopicSelect = (topic) => {
    setSelectedTopic(topic);
    if (!messageTouched || formState.message.trim() === '') {
      setFormState((prev) => ({ ...prev, message: topic.starter }));
    }
  };

  const copyValue = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[${selectedTopic.label}] ${selectedTopic.subject} — ${formState.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Hi Abhay,\n\n${formState.message}\n\nBest regards,\n${formState.name}\n(${formState.email})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading + Live IST Telemetry Bar */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              <Radio className="h-3.5 w-3.5 animate-pulse" />
              Direct Connect Hub
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              Let&apos;s ship something{' '}
              <span className="text-emerald-500 dark:text-emerald-400">resilient</span>.
            </h2>
          </motion.div>

          {/* Live Mumbai Clock & Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="inline-flex flex-wrap items-center gap-3 self-start rounded-2xl border border-slate-200/90 bg-white/85 px-4 py-2.5 font-mono text-xs backdrop-blur-xl lg:self-auto dark:border-white/10 dark:bg-[#0c1210]/85"
          >
            <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Mumbai, IN
            </span>
            <span className="text-slate-300 dark:text-white/15">|</span>
            <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-zinc-200">
              <Clock className="h-3.5 w-3.5 text-emerald-500" />
              {istTime} IST
            </span>
          </motion.div>
        </div>

        {/* Main Bento Hub */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="relative mt-10 overflow-clip rounded-3xl border border-slate-200/90 bg-white/85 p-5 shadow-2xl shadow-slate-900/5 backdrop-blur-2xl sm:p-8 lg:p-10 dark:border-white/10 dark:bg-[#0a100e]/90 dark:shadow-black/60"
        >
          {/* Ambient Emerald Orbs */}
          <div className="pointer-events-none absolute -top-28 -right-28 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -left-28 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-12 lg:gap-10">
            {/* LEFT 7 COLS: Topic Selector + Interactive Composer */}
            <div className="space-y-6 lg:col-span-7">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-zinc-400">
                  1. Select Inquiry Topic
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {INQUIRY_TOPICS.map((topic) => {
                    const active = selectedTopic.id === topic.id;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => handleTopicSelect(topic)}
                        className={`relative rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                          active
                            ? 'border-emerald-400 text-slate-950'
                            : 'border-slate-200 bg-slate-50/80 text-slate-700 hover:border-emerald-400/50 dark:border-white/10 dark:bg-black/40 dark:text-zinc-300'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="contact-topic-pill"
                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                            className="absolute inset-0 -z-0 rounded-[11px] bg-emerald-400"
                          />
                        )}
                        <span className="relative z-10">{topic.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[11px] font-medium text-slate-600 dark:text-zinc-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Recruiter / Founder / Peer"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-white/10 dark:bg-black/45 dark:text-white dark:placeholder:text-zinc-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[11px] font-medium text-slate-600 dark:text-zinc-300"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-white/10 dark:bg-black/45 dark:text-white dark:placeholder:text-zinc-500"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[11px] font-medium text-slate-600 dark:text-zinc-300"
                  >
                    Message Payload
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    placeholder="Share role details, cloud architecture goals, or project timeline..."
                    value={formState.message}
                    onChange={(e) => {
                      setMessageTouched(true);
                      setFormState({ ...formState, message: e.target.value });
                    }}
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-white/10 dark:bg-black/45 dark:text-white dark:placeholder:text-zinc-500"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <AnimatePresence mode="wait">
                    {sent ? (
                      <motion.span
                        key="sent"
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400"
                      >
                        <Check className="h-4 w-4" /> Signal dispatched to your mail app!
                      </motion.span>
                    ) : (
                      <motion.span
                        key="idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="font-mono text-[11px] text-slate-500 dark:text-zinc-400"
                      >
                        Subject: [{selectedTopic.label}] · Ready to send
                      </motion.span>
                    )}
                  </AnimatePresence>

                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 px-6 py-3 font-mono text-xs font-bold tracking-wider text-slate-950 uppercase shadow-lg shadow-emerald-500/25 transition hover:shadow-emerald-500/45"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Transmit Message
                  </motion.button>
                </div>
              </form>
            </div>

            {/* RIGHT 5 COLS: Live Dispatch Terminal + Quick Copy Channels */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-5">
              {/* Live Dispatch Terminal Preview */}
              <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-900 text-slate-200 shadow-inner dark:border-white/10 dark:bg-[#050807]">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
                    <Terminal className="h-3 w-3" />
                    connect.sh
                  </span>
                </div>

                <div className="p-4 font-mono text-[11px] leading-relaxed">
                  <p className="text-zinc-400">$ abhay --dispatch-inquiry</p>
                  <pre className="mt-2 overflow-x-auto whitespace-pre-wrap text-emerald-300">
{`{
  "to": "${PROFILE.email}",
  "topic": "${selectedTopic.label}",
  "from": "${formState.name || 'visitor'}",
  "replyTo": "${formState.email || 'pending@email'}",
  "location": "Goregaon, Mumbai"
}`}
                  </pre>
                </div>
              </div>

              {/* Direct Copy Cards */}
              <div className="space-y-2.5">
                <DirectChannelRow
                  icon={Mail}
                  label="Direct Email"
                  value={PROFILE.email}
                  href={`mailto:${PROFILE.email}`}
                  copied={copiedField === 'email'}
                  onCopy={() => copyValue('email', PROFILE.email)}
                />
                <DirectChannelRow
                  icon={Phone}
                  label="Phone / WhatsApp"
                  value={PROFILE.phone}
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  copied={copiedField === 'phone'}
                  onCopy={() => copyValue('phone', PROFILE.phone)}
                />
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 dark:border-white/10 dark:bg-black/40">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] text-slate-500 uppercase dark:text-zinc-400">
                      Location
                    </p>
                    <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links Pill Row */}
              <div className="grid grid-cols-3 gap-2">
                <SocialPill icon={Github} label="GitHub" href={PROFILE.socials.github} />
                <SocialPill icon={Linkedin} label="LinkedIn" href={PROFILE.socials.linkedin} />
                <SocialPill icon={Award} label="Credly" href={PROFILE.socials.credly} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Copy Toast */}
      <AnimatePresence>
        {copiedField && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-emerald-500/30 bg-slate-900 px-4 py-2 font-mono text-xs font-medium text-emerald-300 shadow-xl"
          >
            Copied {copiedField} to clipboard
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function DirectChannelRow({ icon: Icon, label, value, href, copied, onCopy }) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 transition hover:border-emerald-400/50 dark:border-white/10 dark:bg-black/40">
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
          <Icon className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="font-mono text-[10px] text-slate-500 uppercase dark:text-zinc-400">
            {label}
          </p>
          <a
            href={href}
            className="block truncate text-xs font-semibold text-slate-900 hover:text-emerald-500 dark:text-white"
          >
            {value}
          </a>
        </div>
      </div>

      <button
        type="button"
        onClick={onCopy}
        aria-label={`Copy ${label}`}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-emerald-400 hover:text-emerald-500 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
      </button>
    </div>
  );
}

function SocialPill({ icon: Icon, label, href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center justify-center gap-1.5 rounded-xl border border-slate-200/90 bg-slate-50/90 py-2.5 font-mono text-[11px] font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-emerald-400 hover:text-emerald-600 dark:border-white/10 dark:bg-black/40 dark:text-zinc-200 dark:hover:border-emerald-400/60 dark:hover:text-emerald-300"
    >
      <Icon className="h-3.5 w-3.5" />
      <span>{label}</span>
      <ArrowUpRight className="h-3 w-3 opacity-60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}
