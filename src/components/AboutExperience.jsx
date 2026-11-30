import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin, TrendingUp } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';

export default function AboutExperience() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
            <Briefcase className="h-3.5 w-3.5" />
            Work Experience
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Operational precision meets cloud engineering.
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Hands-on industry experience monitoring cloud workloads, diagnosing network issues, and
            optimizing engineering workflows.
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="mt-12 space-y-8">
          {EXPERIENCE.map((job) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/85 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-xl sm:p-8 dark:border-white/10 dark:bg-[#0c1210]/85 dark:shadow-black/40"
            >
              {/* Animated Top Accent Line */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="absolute top-0 left-0 right-0 h-1 origin-left bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-400"
              />

              <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-center dark:border-white/10">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                      {job.role}
                    </h3>
                    <span className="rounded-full bg-emerald-500/15 px-3 py-0.5 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-300">
                      {job.duration}
                    </span>
                  </div>
                  <p className="mt-1 text-base font-medium text-slate-700 dark:text-slate-300">
                    {job.company}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 dark:border-slate-800 dark:bg-slate-950">
                    <Calendar className="h-3.5 w-3.5 text-sky-500" />
                    {job.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 dark:border-slate-800 dark:bg-slate-950">
                    <MapPin className="h-3.5 w-3.5 text-emerald-500" />
                    {job.location}
                  </span>
                </div>
              </div>

              {/* 3 Impact Pillars */}
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {job.highlights.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.1 }}
                    whileHover={{ y: -4 }}
                    className="group rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 transition hover:border-sky-400/60 hover:bg-white dark:border-slate-800/90 dark:bg-slate-950/60 dark:hover:border-sky-500/40 dark:hover:bg-slate-900"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        <TrendingUp className="h-3.5 w-3.5" />
                        {item.metric}
                      </span>
                      <CheckCircle2 className="h-4 w-4 text-slate-300 transition group-hover:text-sky-500 dark:text-slate-700" />
                    </div>
                    <h4 className="mt-3 font-display text-base font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Tags */}
              <div className="mt-6 flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1 font-mono text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
