import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin, TrendingUp } from 'lucide-react';
import { ABOUT_BIO, EXPERIENCE } from '../data/portfolioData';

export default function AboutExperience() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl space-y-20 px-4 sm:px-6">
        {/* Editorial "A bit about me." Section */}
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-emerald-600 uppercase dark:text-emerald-400">
              {ABOUT_BIO.eyebrow}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              {ABOUT_BIO.heading}
            </h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-4 h-[2px] w-12 origin-left bg-emerald-500/80 dark:bg-emerald-400/80"
            />

            <div className="mt-7 space-y-5 text-[15px] leading-relaxed text-slate-600 sm:text-base dark:text-zinc-300">
              <p>
                <span className="float-left mt-1 mr-3 font-display text-5xl font-bold leading-[0.8] text-emerald-600 dark:text-emerald-400">
                  {ABOUT_BIO.leadDropCap}
                </span>
                {ABOUT_BIO.paragraphOneAfterDropCap}
              </p>
              <p>{ABOUT_BIO.paragraphTwo}</p>
            </div>
          </motion.div>

          {/* Compact Editorial Snapshot Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="rounded-3xl border border-slate-200/90 bg-white/85 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-xl lg:col-span-5 dark:border-white/10 dark:bg-[#0c1210]/85 dark:shadow-black/40"
          >
            <p className="font-mono text-[11px] font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              Profile Snapshot
            </p>
            <div className="mt-4 divide-y divide-slate-200/80 dark:divide-white/10">
              {ABOUT_BIO.highlights.map((item) => (
                <div key={item.label} className="py-3 first:pt-0 last:pb-0">
                  <p className="font-mono text-[10px] tracking-wider text-slate-500 uppercase dark:text-zinc-400">
                    {item.label}
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-white">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Work Experience Block */}
        <div>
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
            <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Operational precision meets cloud engineering.
            </h3>
            <p className="mt-3 text-base text-slate-600 dark:text-zinc-300">
              Hands-on industry experience monitoring cloud workloads, diagnosing network issues, and
              optimizing engineering workflows.
            </p>
          </motion.div>

          <div className="mt-10 space-y-8">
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
                      <h4 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                        {job.role}
                      </h4>
                      <span className="rounded-full bg-emerald-500/15 px-3 py-0.5 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-300">
                        {job.duration}
                      </span>
                    </div>
                    <p className="mt-1 text-base font-medium text-slate-700 dark:text-zinc-300">
                      {job.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 font-mono text-xs text-slate-500 dark:text-zinc-400">
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 dark:border-white/10 dark:bg-black/40">
                      <Calendar className="h-3.5 w-3.5 text-emerald-500" />
                      {job.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 dark:border-white/10 dark:bg-black/40">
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
                      className="group rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 transition hover:border-emerald-400/50 hover:bg-white dark:border-white/10 dark:bg-black/40 dark:hover:border-emerald-400/40 dark:hover:bg-[#101815]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                          <TrendingUp className="h-3.5 w-3.5" />
                          {item.metric}
                        </span>
                        <CheckCircle2 className="h-4 w-4 text-slate-300 transition group-hover:text-emerald-500 dark:text-zinc-700" />
                      </div>
                      <h5 className="mt-3 font-display text-base font-semibold text-slate-900 dark:text-white">
                        {item.title}
                      </h5>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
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
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1 font-mono text-xs text-slate-600 dark:border-white/10 dark:bg-black/40 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
