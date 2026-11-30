import { motion } from 'framer-motion';
import { Award, ExternalLink, GraduationCap, Languages, Shield } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, PROFILE, SPOKEN_LANGUAGES } from '../data/portfolioData';

const CERT_COLOR = {
  sky: 'border-sky-500/25 bg-sky-500/10 text-sky-600 dark:text-sky-300',
  emerald: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300',
  amber: 'border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-300',
};

export default function CredentialsSection() {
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
            Continuous learning across security, cloud, and computing.
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Certifications Column */}
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                <Shield className="h-5 w-5 text-sky-500" />
                Cybersecurity Certifications
              </h3>
              <a
                href={PROFILE.socials.credly}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-sky-600 hover:underline dark:text-sky-400"
              >
                Credly Badges <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div className="grid gap-3.5">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ x: 4 }}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white/80 p-5 backdrop-blur transition hover:border-sky-400/50 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        {cert.issuer}
                      </span>
                      <span className="text-slate-300 dark:text-slate-700">•</span>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {cert.platform} ({cert.year})
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">
                      {cert.title}
                    </p>
                  </div>

                  <span
                    className={`self-start rounded-full border px-3 py-1 font-mono text-[11px] font-semibold sm:self-center ${
                      CERT_COLOR[cert.color]
                    }`}
                  >
                    {cert.badge}
                  </span>
                </motion.div>
              ))}
            </div>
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
                    className="rounded-2xl border border-slate-200/90 bg-white/80 p-5 backdrop-blur dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-sky-600 dark:text-sky-400">
                        {edu.period}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                          edu.status === 'Pursuing'
                            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                            : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {edu.status}
                      </span>
                    </div>
                    <h4 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-white">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                      {edu.institution}
                    </p>
                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{edu.focus}</p>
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
              className="rounded-2xl border border-slate-200/90 bg-white/80 p-5 backdrop-blur dark:border-slate-800 dark:bg-slate-900/70"
            >
              <h3 className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                <Languages className="h-4 w-4 text-sky-500" />
                Languages
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {SPOKEN_LANGUAGES.map((lang) => (
                  <div
                    key={lang.name}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
                  >
                    <p className="font-display text-xs font-semibold text-slate-900 dark:text-white">
                      {lang.name}
                    </p>
                    <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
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
