import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  ExternalLink,
  GraduationCap,
  Languages,
  ShieldCheck,
  Sparkles,
  X,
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
    pill: 'border-sky-400/35 bg-sky-500/10 text-sky-700 dark:text-sky-300',
    glow: 'from-sky-500/20 via-cyan-500/5 to-transparent',
    borderHover: 'hover:border-sky-400/60',
    halo: 'bg-sky-500/15',
  },
  emerald: {
    pill: 'border-emerald-400/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    glow: 'from-emerald-500/20 via-teal-500/5 to-transparent',
    borderHover: 'hover:border-emerald-400/60',
    halo: 'bg-emerald-500/15',
  },
  amber: {
    pill: 'border-amber-400/35 bg-amber-500/10 text-amber-700 dark:text-amber-300',
    glow: 'from-amber-500/20 via-orange-500/5 to-transparent',
    borderHover: 'hover:border-amber-400/60',
    halo: 'bg-amber-500/15',
  },
  violet: {
    pill: 'border-violet-400/35 bg-violet-500/10 text-violet-700 dark:text-violet-300',
    glow: 'from-violet-500/20 via-indigo-500/5 to-transparent',
    borderHover: 'hover:border-violet-400/60',
    halo: 'bg-violet-500/15',
  },
  rose: {
    pill: 'border-rose-400/35 bg-rose-500/10 text-rose-700 dark:text-rose-300',
    glow: 'from-rose-500/20 via-pink-500/5 to-transparent',
    borderHover: 'hover:border-rose-400/60',
    halo: 'bg-rose-500/15',
  },
};

export default function CredentialsSection() {
  const [certFilter, setCertFilter] = useState('all');
  const [selectedCert, setSelectedCert] = useState(null);

  const featuredCerts = useMemo(
    () => CERTIFICATIONS.filter((c) => c.featured),
    []
  );

  const filteredCerts = useMemo(
    () =>
      certFilter === 'all'
        ? CERTIFICATIONS
        : CERTIFICATIONS.filter((c) => c.category === certFilter),
    [certFilter]
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="credentials" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6">
        {/* Section Header + Filter Controls */}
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
                Verified Credentials &amp; Official Badges
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                Certified across Multi-Cloud, AI &amp; Cybersecurity.
              </h2>
            </motion.div>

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
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2 font-mono text-xs font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
              >
                Credly Profile <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Core Headline Certifications Spotlight (Featured 3 Cards with OG Badges) */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {featuredCerts.map((cert, idx) => {
              const style = CERT_COLOR[cert.color] || CERT_COLOR.emerald;
              return (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  onClick={() => setSelectedCert(cert)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedCert(cert);
                    }
                  }}
                  className={`group relative flex cursor-pointer items-center gap-4 overflow-hidden rounded-2xl border border-emerald-500/30 bg-white/90 p-4 shadow-lg shadow-slate-900/5 backdrop-blur-xl transition-all ${style.borderHover} dark:border-emerald-400/20 dark:bg-[#0a120f]/90 dark:shadow-black/40`}
                >
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${style.glow} opacity-50 transition-opacity group-hover:opacity-90`}
                  />

                  <div className="relative z-10 flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-slate-200/70 bg-slate-50/90 p-2 dark:border-white/10 dark:bg-black/40">
                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      className="h-full w-full object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  <div className="relative z-10 min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
                      <Sparkles className="h-3 w-3 shrink-0" />
                      <span>Core Credential</span>
                    </div>
                    <h3 className="mt-1 line-clamp-2 font-display text-sm font-bold leading-snug text-slate-900 dark:text-white">
                      {cert.title}
                    </h3>
                    <div className="mt-2 flex items-center justify-between gap-2 font-mono text-[10px] text-slate-500 dark:text-zinc-400">
                      <span>{cert.year}</span>
                      <a
                        href={cert.verifyUrl || PROFILE.socials.credly}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 font-semibold text-sky-600 hover:underline dark:text-sky-400"
                      >
                        Verify <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Interactive Official Badge Vault Grid */}
          <motion.div
            layout
            className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredCerts.map((cert) => {
                const style = CERT_COLOR[cert.color] || CERT_COLOR.emerald;
                return (
                  <motion.article
                    layout
                    key={cert.title}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.25 }}
                    whileHover={{ y: -5 }}
                    onClick={() => setSelectedCert(cert)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedCert(cert);
                      }
                    }}
                    className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white/85 p-5 shadow-md shadow-slate-900/5 backdrop-blur-xl transition-all duration-300 ${style.borderHover} dark:border-white/10 dark:bg-[#090e12]/90 dark:shadow-black/40`}
                  >
                    <div
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${style.glow} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                    />

                    {/* Top Issuer + Category Badge */}
                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-[10px] font-semibold tracking-wider text-slate-500 uppercase dark:text-zinc-400">
                        {cert.issuer === 'Amazon Web Services (AWS)' ? 'AWS' : cert.issuer}
                      </span>
                      <span className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold ${style.pill}`}>
                        {cert.badge}
                      </span>
                    </div>

                    {/* Centerpiece Official OG Badge Seal */}
                    <div className="relative z-10 my-5 flex items-center justify-center">
                      <div
                        className={`pointer-events-none absolute h-24 w-24 rounded-full blur-xl opacity-50 transition-opacity group-hover:opacity-90 ${style.halo}`}
                      />
                      <img
                        src={cert.imageUrl}
                        alt={`${cert.title} official badge`}
                        loading="lazy"
                        className="relative z-10 h-28 w-28 object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>

                    {/* Title & Verification Footer */}
                    <div className="relative z-10">
                      <h3 className="line-clamp-2 min-h-[2.6rem] font-display text-sm font-bold leading-snug text-slate-900 dark:text-white">
                        {cert.title}
                      </h3>

                      <div className="mt-3 flex items-center justify-between border-t border-slate-200/80 pt-3 font-mono text-[10px] text-slate-500 dark:border-white/10 dark:text-zinc-400">
                        <span>{cert.year}</span>
                        <a
                          href={cert.verifyUrl || PROFILE.socials.credly}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 font-semibold text-emerald-600 transition hover:text-emerald-500 dark:text-emerald-400"
                        >
                          <BadgeCheck className="h-3 w-3" />
                          Verify
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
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

      {/* Credential Badge Detail Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-2xl sm:p-8 dark:border-white/10 dark:bg-[#0b1116]"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close badge details"
                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:text-slate-900 dark:border-white/10 dark:text-zinc-400 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto flex h-40 w-40 items-center justify-center rounded-3xl border border-slate-200/80 bg-slate-50/90 p-4 dark:border-white/10 dark:bg-black/40">
                <img
                  src={selectedCert.imageUrl}
                  alt={selectedCert.title}
                  className="h-full w-full object-contain drop-shadow-xl"
                />
              </div>

              <p className="mt-5 font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
                {selectedCert.issuer} · {selectedCert.badge}
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-white">
                {selectedCert.title}
              </h3>
              <p className="mt-2 font-mono text-xs text-slate-500 dark:text-zinc-400">
                {selectedCert.platform} · {selectedCert.year}
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/5"
                >
                  Close
                </button>
                <a
                  href={selectedCert.verifyUrl || PROFILE.socials.credly}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-2 text-xs font-bold text-slate-950 transition hover:bg-emerald-300"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Verify Official Credential
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
