import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cloud, Code2, Cpu, Database, Layers, Radio, Sparkles, Wrench } from 'lucide-react';
import { SKILLS, SKILL_CATEGORIES } from '../data/portfolioData';

const LEVEL_STYLES = {
  Core: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  Proficient: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
  Working: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30',
  Strength: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
};

const CLUSTER_META = {
  cloud: {
    title: 'Cloud & Security',
    subtitle: 'Infrastructure, monitoring & network triage',
    icon: Cloud,
    accent: 'text-emerald-500 dark:text-emerald-400',
  },
  frontend: {
    title: 'Frontend & Mobile',
    subtitle: 'Cross-platform apps & responsive interfaces',
    icon: Code2,
    accent: 'text-sky-500 dark:text-sky-400',
  },
  backend: {
    title: 'Backend & Databases',
    subtitle: 'APIs, relational schemas & real-time sync',
    icon: Database,
    accent: 'text-violet-500 dark:text-violet-400',
  },
  tools: {
    title: 'Tools & Engineering Craft',
    subtitle: 'Developer workflow & problem solving',
    icon: Wrench,
    accent: 'text-amber-500 dark:text-amber-400',
  },
};

const RADAR_SHORT = {
  AWS: 'AWS',
  'Microsoft Azure': 'Azure',
  'Google Cloud (GCP)': 'GCP',
  Linux: 'Linux',
  Wireshark: 'Wireshark',
  Flutter: 'Flutter',
  Dart: 'Dart',
  'React.js': 'React',
  'Tailwind CSS': 'Tailwind',
  JavaScript: 'JS',
  'HTML5 & CSS3': 'HTML/CSS',
  'Java & Spring Boot': 'Spring',
  Python: 'Python',
  'Node.js & Express.js': 'Node.js',
  'Firebase & Realtime DB': 'Firebase',
  MySQL: 'MySQL',
  MongoDB: 'MongoDB',
  'Git & GitHub': 'Git',
  Postman: 'Postman',
  'VS Code': 'VS Code',
  'Analytical Thinking': 'Analysis',
  'Problem Solving': 'Debug',
  'Team Collaboration': 'Team',
};

export default function SkillsMatrix() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeSkillName, setActiveSkillName] = useState('AWS');

  const visibleClusters = useMemo(() => {
    const keys =
      selectedCategory === 'all'
        ? ['cloud', 'frontend', 'backend', 'tools']
        : [selectedCategory];
    return keys.map((key) => ({
      key,
      meta: CLUSTER_META[key],
      items: SKILLS.filter((s) => s.category === key),
    }));
  }, [selectedCategory]);

  // Radar nodes: up to 8 balanced skills in "all" view, or all skills in filtered category
  const radarNodes = useMemo(() => {
    const pool =
      selectedCategory === 'all'
        ? SKILLS.filter((s) =>
            ['AWS', 'Linux', 'Wireshark', 'React.js', 'Flutter', 'Java & Spring Boot', 'Firebase & Realtime DB', 'Python'].includes(
              s.name
            )
          )
        : SKILLS.filter((s) => s.category === selectedCategory);

    return pool.map((skill, idx) => {
      const angle = (idx / pool.length) * Math.PI * 2 - Math.PI / 2;
      const radiusPct = skill.level === 'Core' ? 28 : skill.level === 'Proficient' ? 37 : 43;
      return {
        ...skill,
        short: RADAR_SHORT[skill.name] || skill.name,
        x: 50 + Math.cos(angle) * radiusPct,
        y: 50 + Math.sin(angle) * radiusPct,
      };
    });
  }, [selectedCategory]);

  const activeSkill = useMemo(
    () => SKILLS.find((s) => s.name === activeSkillName) || SKILLS[0],
    [activeSkillName]
  );

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    const firstInCat = catId === 'all' ? SKILLS[0] : SKILLS.find((s) => s.category === catId);
    if (firstInCat) setActiveSkillName(firstInCat.name);
  };

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header & Filter Pills */}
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
              Interactive cloud &amp; full-stack radar.
            </h2>
          </motion.div>

          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white/85 p-1.5 backdrop-blur dark:border-white/10 dark:bg-[#0c1210]/85">
            {SKILL_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? 'text-white dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-zinc-300 dark:hover:text-white'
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

        {/* Interactive Split Layout: Left Radar + Live Inspector | Right Domain Clusters */}
        <div className="mt-10 grid items-start gap-6 lg:grid-cols-12">
          {/* Left 5 Cols: Animated Radar & Live Skill Inspector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-slate-200/90 bg-white/85 p-5 shadow-xl shadow-slate-900/5 backdrop-blur-xl lg:col-span-5 dark:border-white/10 dark:bg-[#0c1210]/90 dark:shadow-black/40"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                <Radio className="h-3.5 w-3.5 animate-pulse" />
                STACK TELEMETRY RADAR
              </span>
              <span className="font-mono text-[10px] text-slate-400 dark:text-zinc-500">
                Tap any node
              </span>
            </div>

            {/* Concentric Radar Visualization */}
            <div className="relative mx-auto my-5 aspect-square w-full max-w-[290px] overflow-hidden rounded-full border border-emerald-500/20 bg-slate-50/90 dark:bg-[#070d0a]">
              {/* Concentric Orbit Rings */}
              <div className="pointer-events-none absolute inset-[14%] rounded-full border border-dashed border-emerald-500/20" />
              <div className="pointer-events-none absolute inset-[30%] rounded-full border border-emerald-500/20" />
              <div className="pointer-events-none absolute inset-[46%] rounded-full border border-emerald-500/30 bg-emerald-500/10" />

              {/* Crosshairs */}
              <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-emerald-500/15" />
              <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-emerald-500/15" />

              {/* Rotating Conic Radar Sweep */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
                style={{
                  background:
                    'conic-gradient(from 0deg, rgba(16, 185, 129, 0.24) 0deg, rgba(16, 185, 129, 0) 65deg, transparent 360deg)',
                }}
                className="pointer-events-none absolute inset-0 rounded-full"
              />

              {/* Center Core Emblem */}
              <div className="pointer-events-none absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-emerald-400/40 bg-white shadow dark:bg-[#0c1612]">
                <Cpu className="h-4 w-4 text-emerald-500" />
              </div>

              {/* Interactive Radar Nodes */}
              {radarNodes.map((node) => {
                const isSelected = activeSkill.name === node.name;
                return (
                  <motion.button
                    key={node.name}
                    type="button"
                    onClick={() => setActiveSkillName(node.name)}
                    onMouseEnter={() => setActiveSkillName(node.name)}
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.94 }}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold shadow-md transition ${
                      isSelected
                        ? 'z-20 border-emerald-300 bg-emerald-400 text-slate-950 shadow-emerald-500/35'
                        : 'z-10 border-slate-300/80 bg-white/95 text-slate-800 hover:border-emerald-400 dark:border-white/20 dark:bg-[#101c17] dark:text-zinc-200'
                    }`}
                  >
                    {node.short}
                  </motion.button>
                );
              })}
            </div>

            {/* Live Skill Inspector Box */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSkill.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="rounded-2xl border border-emerald-500/25 bg-slate-50/90 p-4 dark:border-emerald-400/20 dark:bg-black/45"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-emerald-500" />
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {activeSkill.name}
                    </h3>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                      LEVEL_STYLES[activeSkill.level] || LEVEL_STYLES.Core
                    }`}
                  >
                    {activeSkill.level}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                  {activeSkill.tag}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-zinc-300">
                  {activeSkill.usage}
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Right 7 Cols: Categorized Domain Cluster Bento Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <AnimatePresence mode="popLayout">
              {visibleClusters.map((cluster) => {
                const Icon = cluster.meta.icon;
                return (
                  <motion.div
                    key={cluster.key}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.24 }}
                    className={`rounded-3xl border border-slate-200/90 bg-white/85 p-5 backdrop-blur-xl dark:border-white/10 dark:bg-[#0c1210]/85 ${
                      visibleClusters.length === 1 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3 border-b border-slate-200/80 pb-3.5 dark:border-white/10">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-white/5">
                        <Icon className={`h-4 w-4 ${cluster.meta.accent}`} />
                      </span>
                      <div>
                        <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                          {cluster.meta.title}
                        </h3>
                        <p className="font-mono text-[10px] text-slate-500 dark:text-zinc-400">
                          {cluster.meta.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {cluster.items.map((skill) => {
                        const isSelected = activeSkill.name === skill.name;
                        return (
                          <motion.button
                            key={skill.name}
                            type="button"
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setActiveSkillName(skill.name)}
                            onMouseEnter={() => setActiveSkillName(skill.name)}
                            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                              isSelected
                                ? 'border-emerald-400 bg-emerald-400/20 text-emerald-700 shadow-sm dark:text-emerald-200'
                                : 'border-slate-200 bg-slate-50/80 text-slate-700 hover:border-emerald-400/50 dark:border-white/10 dark:bg-black/40 dark:text-zinc-200'
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                isSelected ? 'bg-emerald-400' : 'bg-slate-400 dark:bg-zinc-500'
                              }`}
                            />
                            <span>{skill.name}</span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Continuous Horizontal Stack Ticker Ribbon */}
        <div className="relative mt-8 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/70 py-3 dark:border-white/10 dark:bg-[#0a100e]/80">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-slate-50 to-transparent dark:from-[#060908]" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-slate-50 to-transparent dark:from-[#060908]" />
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            className="flex w-max items-center gap-6 px-4"
          >
            {[...SKILLS, ...SKILLS].map((skill, idx) => (
              <span
                key={`${skill.name}-${idx}`}
                className="inline-flex shrink-0 items-center gap-2 font-mono text-xs text-slate-600 dark:text-zinc-400"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
                {skill.name}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
