import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Cloud, ExternalLink, GraduationCap, Languages, Shield, Sparkles } from 'lucide-react';
import {
  CERT_CATEGORIES,
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  SPOKEN_LANGUAGES,
} from '../data/portfolioData';

const CERT_COLOR = {
  sky: 'border-sky-500/25 bg-sky-500/10 text-sky-600 dark:text-sky-300',
  emerald: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300',
  amber: 'border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-300',
  violet: 'border-violet-500/25 bg-violet-500/10 text-violet-600 dark:text-violet-300',
  rose: 'border-rose-500/25 bg-rose-500/10 text-rose-600 dark:text-rose-300',
};

export default function CredentialsSection() {
  const [certFilter, setCertFilter] = useState('all');

  const filteredCerts =
    certFilter === 'all'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.category === certFilter);

  return (
    <section id="credentials" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
            <Award className="h-3.5 w-3.5" />
            Credentials &amp; Education
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Certified across AWS Cloud, AI, and Cybersecurity.
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Certifications Column */}
          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                <Shield className="h-5 w-5 text-emerald-500" />
                Certifications &amp; Credly Badges
              </h3>
              <a
                href={PROFILE.socials.credly}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
              >
                Credly Profile <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white/80 p-1.5 backdrop-blur dark:border-white/10 dark:bg-[#0c1210]/85">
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

            {/* Compact 2-Column Responsive Badges Grid */}
            <motion.div layout className="grid gap-3 sm:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {filteredCerts.map((cert) => (
                  <motion.div
                    key={cert.title}
                    layout
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.22 }}
                    whileHover={{ y: -3 }}
                    className={`flex flex-col justify-between gap-3 rounded-2xl border bg-white/85 p-4 backdrop-blur transition dark:bg-[#0c1210]/85 ${
                      cert.featured
                        ? 'border-emerald-500/40 shadow-md shadow-emerald-500/5 dark:border-emerald-400/35'
                        : 'border-slate-200/90 hover:border-emerald-400/50 dark:border-white/10'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-slate-500 dark:text-zinc-400">
                          {cert.category === 'aws' ? (
                            <Cloud className="h-3.5 w-3.5 text-sky-500" />
                          ) : (
                            <Shield className="h-3.5 w-3.5 text-emerald-500" />
                          )}
                          {cert.issuer === 'Amazon Web Services (AWS)' ? 'AWS' : cert.issuer}
                        </span>
                        <span
                          className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold ${
                            CERT_COLOR[cert.color] || CERT_COLOR.emerald
                          }`}
                        >
                          {cert.badge}
                        </span>
                      </div>

                      <h4 className="mt-2 flex items-start gap-1.5 font-display text-sm font-bold leading-snug text-slate-900 dark:text-white">
                        {cert.featured && (
                          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        )}
                        <span>{cert.title}</span>
                      </h4>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-slate-200/70 pt-2.5 font-mono text-[10px] text-slate-500 dark:border-white/10 dark:text-zinc-400">
                      <span>{cert.platform}</span>
                      <span className="text-emerald-600 dark:text-emerald-400">{cert.year}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Education & Languages Column */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                <GraduationCap className="h-5 w-5 text-emerald-500" />
                Education
              </h3>

              <div className="mt-4 space-y-3.5">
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

            {/* Spoken Languages */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="rounded-2xl border border-slate-200/90 bg-white/85 p-5 backdrop-blur dark:border-white/10 dark:bg-[#0c1210]/85"
            >
              <h3 className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                <Languages className="h-4 w-4 text-emerald-500" />
                Languages
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {SPOKEN_LANGUAGES.map((lang) => (
                  <div
                    key={lang.name}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-white/10 dark:bg-black/40"
                  >
                    <p className="font-display text-xs font-semibold text-slate-900 dark:text-white">
                      {lang.name}
                    </p>
                    <p className="font-mono text-[10px] text-slate-500 dark:text-zinc-400">
                      {lang.level}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
