import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Sun, Moon, ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'terminal', label: 'Terminal' },
  { id: 'credentials', label: 'Education' },
  { id: 'skills', label: 'Domains' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ isDark, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = NAV_LINKS.map((l) => l.id);
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? 'py-2.5' : 'py-4'
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav
            className={`flex items-center justify-between rounded-full border px-3 py-2 backdrop-blur-xl transition-all duration-300 ${
              scrolled
                ? 'border-slate-200/90 bg-white/85 shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-[#0a0f0d]/85 dark:shadow-black/50'
                : 'border-slate-200/70 bg-white/75 dark:border-white/10 dark:bg-[#0a0f0d]/70'
            }`}
          >
            {/* Left Identity Pill with Avatar */}
            <a
              href="#hero"
              className="group flex items-center gap-2.5 pl-1 font-display text-sm font-semibold tracking-tight text-slate-900 dark:text-white"
            >
              <span className="h-9 w-9 overflow-hidden rounded-xl border border-slate-200 bg-white p-0.5 shadow-sm transition-transform duration-300 group-hover:scale-105 dark:border-white/15">
                <img
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.shortName}
                  className="h-full w-full rounded-[9px] object-cover object-top"
                />
              </span>
              <span className="flex flex-col leading-tight">
                <span>{PROFILE.shortName}</span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] font-medium text-slate-500 dark:text-zinc-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {PROFILE.sysTag}
                </span>
              </span>
            </a>

            {/* Center Floating Nav Capsule (matching reference) */}
            <div className="hidden items-center gap-0.5 rounded-full border border-slate-200/80 bg-slate-100/70 p-1 lg:flex dark:border-white/10 dark:bg-black/40">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'text-slate-950 dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm dark:bg-white/10"
                      />
                    )}
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-emerald-400" />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle color theme"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-700 transition hover:border-emerald-400 hover:text-emerald-500 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:border-emerald-400 dark:hover:text-emerald-400"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={isDark ? 'sun' : 'moon'}
                    initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.18 }}
                  >
                    {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  </motion.span>
                </AnimatePresence>
              </button>

              <a
                href="#contact"
                className="group hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-900 py-1 pr-1 pl-3.5 text-xs font-semibold text-white transition hover:border-emerald-400/50 sm:inline-flex dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
              >
                <span>Let&apos;s Talk</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-400 text-slate-950 transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-700 lg:hidden dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </nav>

          {/* Mobile Menu Drawer */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="mt-2 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 p-3 shadow-xl backdrop-blur-xl lg:hidden dark:border-white/10 dark:bg-[#0a0f0d]/95"
              >
                <div className="flex flex-col gap-1">
                  {NAV_LINKS.map((link, idx) => (
                    <motion.a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={() => setMobileOpen(false)}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.03 }}
                      className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                        activeSection === link.id
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-zinc-200 dark:hover:bg-white/5'
                      }`}
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
