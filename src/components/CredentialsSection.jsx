import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Cloud,
  ExternalLink,
  GraduationCap,
  Languages,
  Pause,
  Play,
  Shield,
  Sparkles,
} from 'lucide-react';
import {
  CERT_CATEGORIES,
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  SPOKEN_LANGUAGES,
} from '../data/portfolioData';

const CERT_COLOR = {
  sky: {
    pill: 'border-sky-400/35 bg-sky-500/15 text-sky-600 dark:text-sky-300',
    glow: 'from-sky-500/20 via-cyan-500/5 to-transparent',
    iconBg: 'bg-sky-500/15 text-sky-500 dark:text-sky-300',
  },
  emerald: {
    pill: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300',
    glow: 'from-emerald-500/20 via-teal-500/5 to-transparent',
    iconBg: 'bg-emerald-500/15 text-emerald-500 dark:text-emerald-300',
  },
  amber: {
    pill: 'border-amber-400/35 bg-amber-500/15 text-amber-600 dark:text-amber-300',
    glow: 'from-amber-500/20 via-orange-500/5 to-transparent',
    iconBg: 'bg-amber-500/15 text-amber-500 dark:text-amber-300',
  },
  violet: {
    pill: 'border-violet-400/35 bg-violet-500/15 text-violet-600 dark:text-violet-300',
    glow: 'from-violet-500/20 via-indigo-500/5 to-transparent',
    iconBg: 'bg-violet-500/15 text-violet-500 dark:text-violet-300',
  },
  rose: {
    pill: 'border-rose-400/35 bg-rose-500/15 text-rose-600 dark:text-rose-300',
    glow: 'from-rose-500/20 via-pink-500/5 to-transparent',
    iconBg: 'bg-rose-500/15 text-rose-500 dark:text-rose-300',
  },
};

function getCircularOffset(index, activeIndex, total) {
  let diff = index - activeIndex;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export default function CredentialsSection() {
  const [certFilter, setCertFilter] = useState('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const filteredCerts = useMemo(
    () =>
      certFilter === 'all'
        ? CERTIFICATIONS
        : CERTIFICATIONS.filter((c) => c.category === certFilter),
    [certFilter]
  );

  // Reset active index when filter changes
  useEffect(() => {
    setActiveIndex(0);
  }, [certFilter]);

  // Smooth auto-orbit horizontal rotation
  useEffect(() => {
    if (!isPlaying || isHovered || filteredCerts.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % filteredCerts.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [isPlaying, isHovered, filteredCerts.length]);

  const stepPrev = () => {
    setActiveIndex((prev) => (prev - 1 + filteredCerts.length) % filteredCerts.length);
  };

  const stepNext = () => {
    setActiveIndex((prev) => (prev + 1) % filteredCerts.length);
  };

  const activeCert = filteredCerts[activeIndex] || filteredCerts[0];

  return (
    <section id="credentials" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6">
        {/* Top Full-Width 3D Horizontal Certifications Stage */}
        <div>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl"
            >
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
                <Award className="h-3.5 w-3.5" />
                Credentials &amp; Badges
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                Certified across AWS Cloud, AI, and Cybersecurity.
              </h2>
            </motion.div>

            {/* Category Filter Pills + Credly Link */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white/85 p-1.5 backdrop-blur dark:border-white/10 dark:bg-[#0c1210]/85">
                {CERT_CATEGORIES.map((cat) => {
                  const active = certFilter === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCertFilter(cat.id)}
                      className={`relative rounded-xl px-3 py-1.5 text-[11px] font-semibold transition ${
                        active
                          ? 'text-white dark:text-slate-950'
                          : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="cert-filter-pill"
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                          className="absolute inset-0 -z-0 rounded-xl bg-slate-900 dark:bg-emerald-400"
                        />
                      )}
                      <span className="relative z-10">{cat.label}</span>
                    </button>
                  );
                })}
              </div>

              <a
                href={PROFILE.socials.credly}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 font-mono text-xs font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
              >
                Credly <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* 3D Orbital Horizontal Carousel Stage */}
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative isolate mt-8 overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-100/80 py-10 shadow-2xl shadow-slate-900/5 dark:border-white/10 dark:bg-[#07110d] dark:shadow-black/60"
          >
            {/* Faceted Low-Poly Geometric Backdrop inside Stage */}
            <svg
              className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-80"
              viewBox="0 0 1200 420"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <g className="stroke-emerald-900/10 dark:stroke-emerald-300/10" strokeWidth="1">
                <polygon points="0,0 200,85 95,210" className="fill-emerald-500/10 dark:fill-emerald-400/10" />
                <polygon points="200,85 430,0 320,175" className="fill-sky-500/10 dark:fill-emerald-900/35" />
                <polygon points="95,210 200,85 320,175" className="fill-teal-500/10 dark:fill-emerald-500/15" />
                <polygon points="430,0 670,95 510,240" className="fill-slate-400/10 dark:fill-slate-900/40" />
                <polygon points="670,95 920,0 820,210" className="fill-emerald-600/10 dark:fill-teal-800/25" />
                <polygon points="920,0 1200,70 1050,240" className="fill-emerald-500/10 dark:fill-emerald-400/15" />
                <polygon points="0,420 95,210 270,340" className="fill-emerald-700/10 dark:fill-emerald-900/35" />
                <polygon points="270,340 510,240 610,420" className="fill-teal-500/10 dark:fill-emerald-700/20" />
                <polygon points="510,240 820,210 730,370" className="fill-emerald-500/10 dark:fill-emerald-950/50" />
                <polygon points="730,370 820,210 1050,240" className="fill-sky-500/10 dark:fill-emerald-500/15" />
                <polygon points="1050,240 1200,70 1200,420" className="fill-emerald-600/10 dark:fill-emerald-800/30" />
              </g>
            </svg>

            {/* Left & Right Depth Vignettes */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 bg-gradient-to-r from-slate-100/90 to-transparent sm:w-24 dark:from-[#07110d]" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 bg-gradient-to-l from-slate-100/90 to-transparent sm:w-24 dark:from-[#07110d]" />

            {/* 3D Perspective Orbit Container */}
            <div
              style={{ perspective: '1200px' }}
              className="relative mx-auto flex h-[285px] w-full items-center justify-center sm:h-[300px]"
            >
              <AnimatePresence initial={false}>
                {filteredCerts.map((cert, idx) => {
                  const offset = getCircularOffset(idx, activeIndex, filteredCerts.length);
                  const absOffset = Math.abs(offset);
                  if (absOffset > 2) return null;

                  const isCenter = offset === 0;
                  const style = CERT_COLOR[cert.color] || CERT_COLOR.emerald;
                  const xShift = offset * 245;
                  const zShift = -absOffset * 95;
                  const rotateY = -offset * 22;
                  const rotateZ = offset * -1.8;
                  const scale = isCenter ? 1 : absOffset === 1 ? 0.87 : 0.74;
                  const opacity = isCenter ? 1 : absOffset === 1 ? 0.78 : 0.42;

                  return (
                    <motion.article
                      key={cert.title}
                      onClick={() => setActiveIndex(idx)}
                      drag={isCenter ? 'x' : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.2}
                      onDragEnd={(_, info) => {
                        if (info.offset.x < -45) stepNext();
                        else if (info.offset.x > 45) stepPrev();
                      }}
                      initial={{ opacity: 0, scale: 0.75 }}
                      animate={{
                        x: xShift,
                        z: zShift,
                        y: absOffset * 10,
                        rotateY,
                        rotateZ,
                        scale,
                        opacity,
                        zIndex: 30 - absOffset * 10,
                      }}
                      exit={{ opacity: 0, scale: 0.75 }}
                      transition={{ type: 'spring', stiffness: 230, damping: 26 }}
                      whileHover={isCenter ? { y: -6, scale: 1.02 } : { opacity: 0.95 }}
                      style={{ transformStyle: 'preserve-3d' }}
                      className={`absolute flex h-[238px] w-[268px] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-5 backdrop-blur-xl select-none sm:h-[250px] sm:w-[320px] ${
                        isCenter
                          ? 'border-emerald-400/60 bg-white/95 shadow-2xl shadow-emerald-500/20 dark:bg-[#0c1612]/95 dark:shadow-black/80'
                          : 'border-slate-300/70 bg-white/80 shadow-xl dark:border-white/15 dark:bg-[#0a120f]/85'
                      }`}
                    >
                      {/* Top Color Glow Bar */}
                      <div
                        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${style.glow} opacity-80`}
                      />
                      <div className="relative z-10 flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${style.iconBg}`}
                        >
                          {cert.category === 'aws' ? (
                            <Cloud className="h-4 w-4" />
                          ) : (
                            <Shield className="h-4 w-4" />
                          )}
                        </span>

                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${style.pill}`}
                        >
                          {cert.badge}
                        </span>
                      </div>

                      <div className="relative z-10 my-auto py-2">
                        <p className="font-mono text-[10px] font-semibold tracking-wider text-slate-500 uppercase dark:text-zinc-400">
                          {cert.issuer === 'Amazon Web Services (AWS)' ? 'Amazon Web Services' : cert.issuer}
                        </p>
                        <h3 className="mt-1.5 flex items-start gap-1.5 font-display text-base font-bold leading-snug text-slate-900 sm:text-lg dark:text-white">
                          {cert.featured && (
                            <Sparkles className="mt-1 h-4 w-4 shrink-0 text-emerald-500" />
                          )}
                          <span className="line-clamp-3">{cert.title}</span>
                        </h3>
                      </div>

                      <div className="relative z-10 flex items-center justify-between border-t border-slate-200/80 pt-3 font-mono text-[10px] text-slate-500 dark:border-white/10 dark:text-zinc-400">
                        <span>{cert.platform}</span>
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                          {cert.year}
                        </span>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Bottom Carousel Controls & Active Counter */}
            <div className="relative z-30 mt-3 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-8">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={stepPrev}
                  aria-label="Previous certification"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/80 bg-white/90 text-slate-700 transition hover:border-emerald-400 hover:text-emerald-600 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-emerald-400"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause certification orbit' : 'Play certification orbit'}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/80 bg-white/90 text-slate-700 transition hover:border-emerald-400 hover:text-emerald-600 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-emerald-400"
                >
                  {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={stepNext}
                  aria-label="Next certification"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/80 bg-white/90 text-slate-700 transition hover:border-emerald-400 hover:text-emerald-600 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-emerald-400"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {/* Progress Dots */}
              <div className="hidden items-center gap-1.5 sm:flex">
                {filteredCerts.map((c, idx) => (
                  <button
                    key={c.title}
                    type="button"
                    aria-label={`Select ${c.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? 'w-6 bg-emerald-400'
                        : 'w-1.5 bg-slate-300 hover:bg-emerald-400/50 dark:bg-white/20'
                    }`}
                  />
                ))}
              </div>

              <div className="font-mono text-xs text-slate-600 dark:text-zinc-300">
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <span className="mx-1 text-slate-400">/</span>
                <span>{String(filteredCerts.length).padStart(2, '0')}</span>
                <span className="ml-2 hidden text-slate-400 md:inline">
                  · {activeCert?.badge}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Horizontal Row: Education (7 cols) + Spoken Languages (5 cols) */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
              <GraduationCap className="h-5 w-5 text-emerald-500" />
              Education
            </h3>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {EDUCATION.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="rounded-2xl border border-slate-200/90 bg-white/85 p-5 backdrop-blur dark:border-white/10 dark:bg-[#0c1210]/85"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                      {edu.period}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                        edu.status === 'Pursuing'
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                          : 'bg-slate-200 text-slate-700 dark:bg-white/10 dark:text-zinc-300'
                      }`}
                    >
                      {edu.status}
                    </span>
                  </div>
                  <h4 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-white">
                    {edu.degree}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-slate-600 dark:text-zinc-300">
                    {edu.institution}
                  </p>
                  <p className="mt-2 text-xs text-slate-500 dark:text-zinc-400">{edu.focus}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
              <Languages className="h-5 w-5 text-emerald-500" />
              Languages
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {SPOKEN_LANGUAGES.map((lang) => (
                <div
                  key={lang.name}
                  className="flex items-center justify-between rounded-2xl border border-slate-200/90 bg-white/85 px-4 py-3.5 backdrop-blur dark:border-white/10 dark:bg-[#0c1210]/85"
                >
                  <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                    {lang.name}
                  </p>
                  <p className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                    {lang.level}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
