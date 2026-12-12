import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import ParticleCanvas from './ParticleCanvas';
import LanyardBadge from './LanyardBadge';

export default function Hero({ isDark = true }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [greetingIndex, setGreetingIndex] = useState(0);

  useEffect(() => {
    const roleInterval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3000);
    const greetingInterval = setInterval(() => {
      setGreetingIndex((prev) => (prev + 1) % PROFILE.greetings.length);
    }, 2000);
    return () => {
      clearInterval(roleInterval);
      clearInterval(greetingInterval);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Background: Subtle Grid + Particle Constellation + Emerald Ambient Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid-pattern absolute inset-0 opacity-75" />
        <ParticleCanvas isDark={isDark} />
        <div className="animate-pulse-slow absolute top-1/4 left-1/5 h-80 w-80 rounded-full bg-emerald-500/10 blur-[130px]" />
        <div className="animate-pulse-slow absolute right-1/6 bottom-1/4 h-72 w-72 rounded-full bg-teal-500/10 blur-[120px] [animation-delay:2.5s]" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Greeting, Headline, Role, Bio, Dual Pill CTAs */}
          <div className="lg:col-span-7">
            {/* Available Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-400"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {PROFILE.availability}
            </motion.div>

            {/* Bold Two-Tone Animated Greeting Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-6 font-display text-4xl font-bold leading-[1.12] tracking-tight text-slate-900 sm:text-6xl lg:text-[64px] dark:text-white"
            >
              <span className="inline-flex min-w-[4.5ch] items-baseline overflow-hidden align-bottom text-emerald-500 dark:text-emerald-400">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PROFILE.greetings[greetingIndex]}
                    initial={{ y: 22, opacity: 0, filter: 'blur(4px)' }}
                    animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                    exit={{ y: -22, opacity: 0, filter: 'blur(4px)' }}
                    transition={{ duration: 0.32, ease: 'easeOut' }}
                    className="inline-block"
                  >
                    {PROFILE.greetings[greetingIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>{' '}
              <motion.span layout transition={{ duration: 0.28, ease: 'easeOut' }}>
                I am {PROFILE.shortName}
              </motion.span>
            </motion.h1>

            {/* Emerald Rotating Role Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-4 relative h-8 overflow-hidden sm:h-9"
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={PROFILE.roles[roleIndex]}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="font-display text-lg font-semibold text-emerald-600 sm:text-2xl dark:text-emerald-400"
                >
                  {PROFILE.roles[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </motion.div>

            {/* Concise Intro Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[17px] dark:text-zinc-400"
            >
              {PROFILE.summary}
            </motion.p>

            {/* Reference Dual Pill CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-500/60 dark:border-white/15 dark:bg-[#101513] dark:text-white dark:hover:border-emerald-400/50"
              >
                Explore Projects
              </a>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-700 transition hover:-translate-y-0.5 hover:bg-emerald-500/20 dark:text-emerald-300"
              >
                <Download className="h-4 w-4" />
                Resume (PDF)
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-full bg-slate-900 py-2 pr-2 pl-5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 dark:bg-white dark:text-slate-950"
              >
                <span>Let&apos;s connect</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-400 text-slate-950 transition-transform duration-300 group-hover:translate-x-0.5 dark:bg-slate-950 dark:text-white">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </a>
            </motion.div>

            {/* Recruiter snapshot: the facts a recruiter screens for, readable in 5 seconds */}
            <motion.dl
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
              className="mt-8 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-4 dark:border-white/10 dark:bg-white/10"
            >
              {PROFILE.recruiterFacts.map((fact) => (
                <div key={fact.label} className="bg-white/90 px-3.5 py-3 dark:bg-[#0b100e]/90">
                  <dt className="font-mono text-[10px] font-semibold tracking-wider text-slate-500 uppercase dark:text-zinc-500">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-[13px] leading-snug font-semibold text-slate-900 dark:text-white">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Right Column: Interactive Hanging Lanyard ID Card */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <LanyardBadge />
          </div>
        </div>
      </div>
    </section>
  );
}
