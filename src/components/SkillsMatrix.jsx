import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers } from 'lucide-react';
import { SKILLS, SKILL_CATEGORIES } from '../data/portfolioData';

const LEVEL_STYLES = {
  Core: 'bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/20',
  Proficient: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/20',
  Working: 'bg-violet-500/15 text-violet-600 dark:text-violet-300 border-violet-500/20',
  Strength: 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/20',
};

export default function SkillsMatrix() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredSkills =
    selectedCategory === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="max-w-xl"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              <Layers className="h-3.5 w-3.5" />
              Technical Arsenal
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Multi-cloud, full-stack, and mobile capabilities.
            </h2>
          </motion.div>

          {/* Animated Filter Tabs */}
          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white/80 p-1.5 backdrop-blur dark:border-white/10 dark:bg-[#0c1210]/85">
            {SKILL_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? 'text-white dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 -z-0 rounded-xl bg-slate-900 dark:bg-emerald-400"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Grid */}
        <motion.div layout className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.24 }}
                whileHover={{ y: -3 }}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white/80 p-4 backdrop-blur transition hover:border-sky-400/60 hover:shadow-lg hover:shadow-sky-500/5 dark:border-slate-800/90 dark:bg-slate-900/70 dark:hover:border-sky-400/50"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                    {skill.name}
                  </h3>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${
                      LEVEL_STYLES[skill.level] || LEVEL_STYLES.Core
                    }`}
                  >
                    {skill.level}
                  </span>
                </div>
                <p className="mt-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {skill.tag}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
