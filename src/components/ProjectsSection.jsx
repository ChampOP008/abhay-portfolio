import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  Brain,
  Car,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cloud,
  ExternalLink,
  Film,
  FolderGit2,
  GitBranch,
  GitFork,
  Github,
  Globe,
  KeyRound,
  Layers,
  Link2,
  Maximize2,
  Network,
  ParkingSquare,
  Pause,
  Play,
  Radar,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Star,
  Terminal,
  X,
} from 'lucide-react';
import { FEATURED_PROJECTS, PROFILE } from '../data/portfolioData';

const ACCENT_MAP = {
  sky: {
    badge: 'bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/30',
    glow: 'from-sky-500/20 via-cyan-500/5 to-transparent',
    ring: 'border-sky-400/70 bg-sky-500/10 text-sky-600 dark:text-sky-300',
    bar: 'bg-sky-400',
    btn: 'bg-sky-400 hover:bg-sky-300 text-slate-950',
  },
  emerald: {
    badge: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30',
    glow: 'from-emerald-500/20 via-teal-500/5 to-transparent',
    ring: 'border-emerald-400/70 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300',
    bar: 'bg-emerald-400',
    btn: 'bg-emerald-400 hover:bg-emerald-300 text-slate-950',
  },
  violet: {
    badge: 'bg-violet-500/15 text-violet-600 dark:text-violet-300 border-violet-500/30',
    glow: 'from-violet-500/20 via-indigo-500/5 to-transparent',
    ring: 'border-violet-400/70 bg-violet-500/10 text-violet-600 dark:text-violet-300',
    bar: 'bg-violet-400',
    btn: 'bg-violet-400 hover:bg-violet-300 text-slate-950',
  },
  rose: {
    badge: 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/30',
    glow: 'from-rose-500/20 via-orange-500/5 to-transparent',
    ring: 'border-rose-400/70 bg-rose-500/10 text-rose-600 dark:text-rose-300',
    bar: 'bg-rose-400',
    btn: 'bg-rose-400 hover:bg-rose-300 text-slate-950',
  },
};

const PROJECT_FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'cybersecurity', label: 'Cybersecurity & SOC' },
  { id: 'cloud-ai', label: 'AWS Cloud, DevOps & AI' },
  { id: 'fullstack-mobile', label: 'Full-Stack & Mobile' },
];

const SLIDE_DURATION_MS = 6000;

const slideVariants = {
  enter: (direction) => ({
    x: direction >= 0 ? 72 : -72,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (direction) => ({
    x: direction >= 0 ? -72 : 72,
    opacity: 0,
    scale: 0.98,
    transition: { duration: 0.28, ease: [0.4, 0, 1, 1] },
  }),
};

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [lightboxProject, setLightboxProject] = useState(null);
  const [imgFailed, setImgFailed] = useState({});
  const [githubRepos, setGithubRepos] = useState([]);
  const [githubStatus, setGithubStatus] = useState('loading');

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') return FEATURED_PROJECTS;
    return FEATURED_PROJECTS.filter((p) => p.group === activeFilter);
  }, [activeFilter]);

  const safeIndex = Math.min(activeIndex, Math.max(0, visibleProjects.length - 1));
  const currentProject = visibleProjects[safeIndex] || FEATURED_PROJECTS[0];
  const currentAccent = ACCENT_MAP[currentProject.accent] || ACCENT_MAP.sky;

  const goToSlide = useCallback(
    (nextIdx, explicitDir = null) => {
      const total = visibleProjects.length;
      if (!total) return;
      const wrapped = ((nextIdx % total) + total) % total;
      const computedDir = explicitDir !== null ? explicitDir : wrapped >= safeIndex ? 1 : -1;
      setDirection(computedDir);
      setActiveIndex(wrapped);
    },
    [visibleProjects.length, safeIndex]
  );

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    setDirection(1);
    setActiveIndex(0);
  };

  useEffect(() => {
    if (!isPlaying || isHovered || selectedProject || lightboxProject || visibleProjects.length <= 1) return;
    const timer = setInterval(() => {
      goToSlide(safeIndex + 1, 1);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [isPlaying, isHovered, selectedProject, lightboxProject, visibleProjects.length, safeIndex, goToSlide]);

  useEffect(() => {
    let active = true;
    async function loadRepos() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${PROFILE.handle}/repos?sort=updated&per_page=9`
        );
        if (!res.ok) throw new Error('GitHub request failed');
        const data = await res.json();
        if (!active) return;
        if (Array.isArray(data) && data.length > 0) {
          setGithubRepos(data);
          setGithubStatus('ready');
        } else {
          setGithubStatus('empty');
        }
      } catch {
        if (active) setGithubStatus('error');
      }
    }
    loadRepos();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setLightboxProject(null);
      } else if (!selectedProject && !lightboxProject && e.key === 'ArrowRight') {
        goToSlide(safeIndex + 1, 1);
      } else if (!selectedProject && !lightboxProject && e.key === 'ArrowLeft') {
        goToSlide(safeIndex - 1, -1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, lightboxProject, safeIndex, goToSlide]);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header + Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              <FolderGit2 className="h-3.5 w-3.5" />
              Interactive Project Showcase · {FEATURED_PROJECTS.length} Builds
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Projects presented slide-by-slide with live deployments.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {PROJECT_FILTERS.map((tab) => {
              const count =
                tab.id === 'all'
                  ? FEATURED_PROJECTS.length
                  : FEATURED_PROJECTS.filter((p) => p.group === tab.id).length;
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleFilterChange(tab.id)}
                  className={`rounded-xl border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                    active
                      ? 'border-emerald-400/60 bg-emerald-400/15 text-emerald-700 dark:text-emerald-300'
                      : 'border-slate-200 bg-white/80 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {tab.label} ({count})
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Main Animated Slide Theater */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative mt-10 overflow-hidden rounded-3xl border border-slate-200/90 bg-white/85 shadow-2xl shadow-slate-900/10 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-black/50"
        >
          {/* Ambient Accent Glow */}
          <div
            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${currentAccent.glow} opacity-60 transition-colors duration-500`}
          />

          {/* Top Progress & Playback Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 px-5 py-3.5 sm:px-7 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <span className="rounded-lg bg-slate-900 px-2.5 py-1 font-mono text-xs font-bold text-white dark:bg-white/10">
                SLIDE {String(safeIndex + 1).padStart(2, '0')} /{' '}
                {String(visibleProjects.length).padStart(2, '0')}
              </span>
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${currentAccent.badge}`}
              >
                {currentProject.category}
              </span>
              {currentProject.liveUrl && (
                <span className="hidden items-center gap-1.5 font-mono text-[11px] text-emerald-600 sm:inline-flex dark:text-emerald-400">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  {currentProject.liveUrl.includes('onrender.com') ? 'Live on Render' : 'Live on Netlify'}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/80 px-3 py-1.5 font-mono text-xs font-semibold text-slate-700 transition hover:border-sky-400 dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-200"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {isPlaying ? 'Auto' : 'Paused'}
              </button>
              <button
                type="button"
                onClick={() => goToSlide(safeIndex - 1, -1)}
                aria-label="Previous project slide"
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition hover:border-sky-400 dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-200"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => goToSlide(safeIndex + 1, 1)}
                aria-label="Next project slide"
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition hover:border-sky-400 dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-200"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Animated Auto-Advance Timer Strip */}
          <div className="relative z-10 h-1 w-full bg-slate-200/70 dark:bg-slate-800/80">
            {isPlaying && !isHovered && !selectedProject && !lightboxProject && (
              <motion.div
                key={`${activeFilter}-${safeIndex}`}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }}
                className={`h-full ${currentAccent.bar}`}
              />
            )}
          </div>

          {/* Active Animated Slide Content */}
          <div className="relative z-10 p-5 sm:p-8">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentProject.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="grid items-stretch gap-7 lg:grid-cols-12"
              >
                {/* Left Showcase Visual Stage: Dashboard Browser Screen Preview */}
                <div className="flex flex-col justify-between gap-4 lg:col-span-6">
                  <div className="group relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-[#070b12] shadow-xl dark:border-slate-700/80">
                    {/* Browser Window Header Bar */}
                    <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#0d131f] px-3.5 py-2">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-500/90" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/90" />
                      </div>
                      <span className="max-w-[230px] truncate rounded-md bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-slate-300 sm:max-w-[290px]">
                        {(currentProject.liveUrl || currentProject.repoUrl).replace(/^https?:\/\//, '')}
                      </span>
                      {currentProject.imageUrl && !imgFailed[currentProject.id] ? (
                        <button
                          type="button"
                          onClick={() => setLightboxProject(currentProject)}
                          aria-label={`Expand ${currentProject.title} dashboard preview`}
                          title="Expand screenshot"
                          className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-mono text-[10px] text-slate-400 transition hover:bg-white/10 hover:text-white"
                        >
                          <Maximize2 className="h-3 w-3" />
                        </button>
                      ) : (
                        <span className="w-4" />
                      )}
                    </div>

                    {/* Real Dashboard Screen or Interactive Fallback */}
                    {currentProject.imageUrl && !imgFailed[currentProject.id] ? (
                      <button
                        type="button"
                        onClick={() => setLightboxProject(currentProject)}
                        aria-label={`Inspect full screenshot of ${currentProject.title}`}
                        className="relative flex-1 cursor-zoom-in overflow-hidden bg-[#060a10] text-left focus:outline-none"
                      >
                        <img
                          src={currentProject.imageUrl}
                          alt={`${currentProject.title} dashboard screen`}
                          loading="eager"
                          onError={() =>
                            setImgFailed((prev) => ({ ...prev, [currentProject.id]: true }))
                          }
                          className="aspect-[16/10] h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent px-4 py-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          <span className="font-mono text-[11px] font-semibold text-emerald-300">
                            Dashboard Screen · {currentProject.title}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-lg border border-white/20 bg-slate-900/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-white">
                            <Maximize2 className="h-3 w-3" />
                            Expand
                          </span>
                        </div>
                      </button>
                    ) : (
                      <div className="p-2">
                        <ProjectMockup type={currentProject.mockupType} tall />
                      </div>
                    )}
                  </div>

                  {/* Quick Tech Tags Strip */}
                  <div className="flex flex-wrap gap-1.5">
                    {currentProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Architecture Overview & Action Links */}
                <div className="flex flex-col justify-between lg:col-span-6">
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                      {currentProject.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs font-semibold text-sky-600 dark:text-sky-400">
                      {currentProject.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {currentProject.description}
                    </p>

                    <div className="mt-5 space-y-2.5 border-t border-slate-200/70 pt-4 dark:border-slate-800/80">
                      <p className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        Architecture &amp; Engineering Highlights
                      </p>
                      {currentProject.highlights.map((bullet) => (
                        <div
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                          <span>{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Direct Netlify & GitHub Action Buttons */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200/70 pt-5 dark:border-slate-800">
                    {currentProject.liveUrl && (
                      <a
                        href={currentProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold shadow-lg transition hover:-translate-y-0.5 ${currentAccent.btn}`}
                      >
                        <Globe className="h-4 w-4" />
                        {currentProject.liveUrl.includes('onrender.com')
                          ? 'Open Live App'
                          : 'Open Live Netlify App'}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={currentProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 transition hover:-translate-y-0.5 hover:border-sky-400 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-300"
                    >
                      <Github className="h-4 w-4" />
                      Open GitHub Repo
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(currentProject)}
                      className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 font-mono text-xs font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                    >
                      Full Specs
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Interactive Filmstrip Deck (All Slides) */}
          <div className="relative z-10 border-t border-slate-200/80 bg-slate-50/70 px-4 py-3.5 sm:px-6 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex gap-2.5 overflow-x-auto pb-1">
              {visibleProjects.map((proj, index) => {
                const isActive = index === safeIndex;
                const accent = ACCENT_MAP[proj.accent] || ACCENT_MAP.sky;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => goToSlide(index)}
                    className={`relative flex shrink-0 items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition ${
                      isActive
                        ? `${accent.ring} shadow-sm`
                        : 'border-slate-200/90 bg-white/70 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    <span className="font-mono text-[10px] font-bold opacity-70">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="max-w-[140px] truncate text-xs font-semibold">{proj.title}</span>
                    {proj.liveUrl && (
                      <span
                        title="Live on Netlify"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live GitHub Repositories Feed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-14 rounded-3xl border border-slate-200/80 bg-white/75 p-6 backdrop-blur-xl sm:p-8 dark:border-slate-800 dark:bg-slate-900/60"
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                <Github className="h-5 w-5 text-sky-500" />
                Live from GitHub (@{PROFILE.handle})
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Automatically synced public repositories sorted by most recent commit
              </p>
            </div>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-sky-600 hover:underline dark:text-sky-400"
            >
              View Profile <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {githubStatus === 'loading' && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-28 animate-pulse rounded-2xl border border-slate-200 bg-slate-100/80 dark:border-slate-800 dark:bg-slate-800/50"
                />
              ))}
            </div>
          )}

          {githubStatus === 'ready' && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {githubRepos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition hover:-translate-y-1 hover:border-sky-400/60 hover:bg-white dark:border-slate-800 dark:bg-slate-950/70 dark:hover:bg-slate-900"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-xs font-semibold text-slate-900 group-hover:text-sky-500 dark:text-white">
                        {repo.name}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition group-hover:text-sky-500" />
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                      {repo.description || 'Repository on GitHub.'}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {repo.language && <span>{repo.language}</span>}
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3" /> {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3 w-3" /> {repo.forks_count}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}

          {(githubStatus === 'empty' || githubStatus === 'error') && (
            <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-5 sm:flex-row sm:items-center dark:border-slate-700 dark:bg-slate-950/60">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Explore repositories, contributions, and upcoming builds directly on GitHub.
              </p>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-600 dark:bg-sky-400 dark:text-slate-950"
              >
                <Github className="h-4 w-4" />
                Open @{PROFILE.handle}
              </a>
            </div>
          )}
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-slate-800 dark:bg-slate-900"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-xs font-semibold text-sky-600 dark:text-sky-400">
                {selectedProject.category}
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                {selectedProject.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
                {selectedProject.subtitle}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {selectedProject.description}
              </p>

              <div className="mt-5 space-y-2.5">
                <p className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  Key Implementation Highlights
                </p>
                {selectedProject.highlights.map((bullet) => (
                  <div key={bullet} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Close
                </button>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-400/15 px-4 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-400/25 dark:text-emerald-300"
                  >
                    <Globe className="h-4 w-4" />
                    {selectedProject.liveUrl.includes('onrender.com')
                      ? 'Open Live App'
                      : 'Open Live Netlify App'}
                  </a>
                )}
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-300"
                >
                  <Github className="h-4 w-4" />
                  View on GitHub
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dashboard Screenshot Lightbox Modal */}
      <AnimatePresence>
        {lightboxProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-700/80 bg-[#080d16] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 bg-[#0d1420] px-4 py-3">
                <div>
                  <h4 className="font-display text-sm font-bold text-white sm:text-base">
                    {lightboxProject.title}
                  </h4>
                  <p className="font-mono text-[11px] text-slate-400">{lightboxProject.subtitle}</p>
                </div>
                <div className="flex items-center gap-2">
                  {lightboxProject.liveUrl && (
                    <a
                      href={lightboxProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-3 py-1.5 font-mono text-xs font-bold text-slate-950 transition hover:bg-emerald-300"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Open Live
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setLightboxProject(null)}
                    aria-label="Close screenshot lightbox"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-slate-300 transition hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="max-h-[82vh] overflow-auto bg-[#060a10] p-2 sm:p-4">
                <img
                  src={lightboxProject.imageUrl}
                  alt={`${lightboxProject.title} full dashboard view`}
                  className="mx-auto w-full rounded-xl border border-white/10 shadow-xl"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ProjectMockup({ type, tall = false }) {
  const heightCls = tall ? 'h-64 sm:h-72 p-6' : 'h-40 p-4';

  if (type === 'minisoc') {
    return (
      <div className={`relative flex ${heightCls} flex-col justify-between overflow-hidden rounded-2xl border border-rose-500/25 bg-gradient-to-br from-[#070b14] via-[#0f1728] to-[#1a0b14] text-white`}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-rose-300">
            <Shield className="h-4 w-4" />
            MINI SOC · LIVE SIEM CONSOLE
          </span>
          <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
            ● LIVE SSE
          </span>
        </div>
        <div className="space-y-2 font-mono text-[11px]">
          <div className="flex items-center justify-between rounded-lg bg-rose-500/15 px-3 py-2 text-rose-200">
            <span>T1059.001 · Decoded: IEX (New-Object</span>
            <span>CRITICAL</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-slate-300">
            <span>IOC 45.155.205.91 · Risk 100/100</span>
            <span className="text-emerald-300">BLOCKED</span>
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span>Collect → Detect → Alert → Investigate → Respond</span>
          <span className="text-rose-300">NIST Playbooks</span>
        </div>
      </div>
    );
  }

  if (type === 'soc') {
    return (
      <div className={`relative flex ${heightCls} flex-col justify-between overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-[#060913] via-[#091221] to-[#061c17] text-white`}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300">
            <Shield className="h-4 w-4" />
            CYBERGUARD · SOC v3.2
          </span>
          <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
            5 Live Modules
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2.5 font-mono text-xs">
          <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-center">
            <p className="text-base font-bold text-emerald-300">88/100</p>
            <p className="mt-1 text-[10px] text-slate-400">Entropy Score</p>
          </div>
          <div className="rounded-xl border border-rose-400/25 bg-rose-500/15 px-3 py-3 text-center">
            <p className="text-base font-bold text-rose-300">4 Alerts</p>
            <p className="mt-1 text-[10px] text-slate-400">SIEM Log</p>
          </div>
          <div className="rounded-xl border border-sky-400/25 bg-sky-500/15 px-3 py-3 text-center">
            <p className="text-base font-bold text-sky-300">94% Risk</p>
            <p className="mt-1 text-[10px] text-slate-400">Phishing ML</p>
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span>Entropy · PCAP · ML · OWASP · SIEM</span>
          <span className="text-emerald-300">Enterprise SOC</span>
        </div>
      </div>
    );
  }

  if (type === 'passvault') {
    return (
      <div className={`relative flex ${heightCls} flex-col justify-between overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-[#060b10] via-[#0b161b] to-[#062019] text-white`}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300">
            <KeyRound className="h-4 w-4" />
            PASSVAULT · ENTROPY ENGINE
          </span>
          <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
            SOC2 · PCI-DSS · NIST
          </span>
        </div>
        <div className="space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5">
            <span>AbhayCloud#2026!</span>
            <span className="text-emerald-300">104 bits · 1B+ yrs</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-11/12 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" />
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span>Web Crypto CSPRNG + Python CLI</span>
          <span className="text-emerald-300">Enterprise Strong</span>
        </div>
      </div>
    );
  }

  if (type === 'netpulse') {
    return (
      <div className={`relative flex ${heightCls} flex-col justify-between overflow-hidden rounded-2xl border border-sky-500/25 bg-gradient-to-br from-[#060a10] via-[#091322] to-[#081c2c] text-white`}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-300">
            <Network className="h-4 w-4" />
            NETPULSE · PCAP INSPECTOR
          </span>
          <span className="rounded-full bg-rose-500/20 px-2.5 py-0.5 font-mono text-[11px] text-rose-300">
            4 Anomalies Flagged
          </span>
        </div>
        <div className="space-y-2 font-mono text-[11px]">
          <div className="flex items-center justify-between rounded-lg bg-rose-500/15 px-3 py-2 text-rose-200">
            <span>SSH · 45.142.120.9 → :22</span>
            <span>SYN Brute-Force</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-amber-500/15 px-3 py-2 text-amber-200">
            <span>DNS · TXT a9f8e1c4b722...</span>
            <span>Entropy 3.74</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-slate-300">
            <span>TLSv1.3 · 192.168.1.24 → :443</span>
            <span className="text-emerald-300">Clean</span>
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span>Python struct PCAP + Hex Dump</span>
          <span className="text-sky-300">Wireshark Dissector</span>
        </div>
      </div>
    );
  }

  if (type === 'phishguard') {
    return (
      <div className={`relative flex ${heightCls} flex-col justify-between overflow-hidden rounded-2xl border border-violet-500/25 bg-gradient-to-br from-[#080710] via-[#130e24] to-[#1e102e] text-white`}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-violet-300">
            <Link2 className="h-4 w-4" />
            PHISHGUARD ML · CLASSIFIER
          </span>
          <span className="rounded-full bg-rose-500/20 px-2.5 py-0.5 font-mono text-[11px] text-rose-300">
            94% Phishing Risk
          </span>
        </div>
        <div className="space-y-2.5 font-mono text-[11px]">
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2.5 text-rose-200">
            http://paypa1-secure-verify.xyz/login?id=8842
          </div>
          <div className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2">
            <span>Brand Spoof + Risky TLD (.xyz)</span>
            <span className="text-amber-300">Edit Dist = 1</span>
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span>9 Lexical &amp; Punycode Features</span>
          <span className="text-violet-300">Logistic Scoring</span>
        </div>
      </div>
    );
  }

  if (type === 'owasp') {
    return (
      <div className={`relative flex ${heightCls} flex-col justify-between overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-[#060b09] via-[#0b1812] to-[#082219] text-white`}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300">
            <ShieldCheck className="h-4 w-4" />
            APPSHIELD · OWASP LAB SCANNER
          </span>
          <span className="rounded-full bg-rose-500/20 px-2.5 py-0.5 font-mono text-[11px] text-rose-300">
            Grade D → Fix Ready
          </span>
        </div>
        <div className="space-y-2 font-mono text-[11px]">
          <div className="flex items-center justify-between rounded-lg bg-rose-500/15 px-3 py-2 text-rose-200">
            <span>A03: DOM XSS (.innerHTML sink)</span>
            <span>CRITICAL</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-orange-500/15 px-3 py-2 text-orange-200">
            <span>A05: Missing CSP &amp; HttpOnly</span>
            <span>HIGH</span>
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span>Headers + HTML + netlify.toml Fix</span>
          <span className="text-emerald-300">OWASP Top 10</span>
        </div>
      </div>
    );
  }

  if (type === 'siem') {
    return (
      <div className={`relative flex ${heightCls} flex-col justify-between overflow-hidden rounded-2xl border border-rose-500/25 bg-gradient-to-br from-[#0b060a] via-[#1a0b14] to-[#260b16] text-white`}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-rose-300">
            <Terminal className="h-4 w-4" />
            SENTINEL IDS · SIEM CORRELATOR
          </span>
          <span className="rounded-full bg-rose-500/20 px-2.5 py-0.5 font-mono text-[11px] text-rose-300">
            MITRE ATT&amp;CK
          </span>
        </div>
        <div className="space-y-2 font-mono text-[11px]">
          <div className="flex items-center justify-between rounded-lg bg-rose-500/15 px-3 py-2 text-rose-200">
            <span>T1078 · 91.240.118.172 (Root Login)</span>
            <span>CRITICAL</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-slate-300">
            <span>sudo ufw deny from 185.220.101.4 to any</span>
            <span className="text-emerald-300">UFW Ready</span>
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span>auth.log + Nginx + CEF Export</span>
          <span className="text-rose-300">Auto-Mitigation</span>
        </div>
      </div>
    );
  }

  if (type === 'security') {
    return (
      <div className={`relative flex ${heightCls} flex-col justify-between overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-[#07110d] via-[#0b1813] to-[#061c14] text-white`}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300">
            <ShieldAlert className="h-4 w-4" />
            API SENTINEL · SURFACE AUDIT
          </span>
          <span className="rounded-full bg-rose-500/20 px-2.5 py-0.5 font-mono text-[11px] text-rose-300">
            3 Risks Found
          </span>
        </div>
        <div className="space-y-2 font-mono text-[11px]">
          <div className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2">
            <span>POST /api/v1/auth/login</span>
            <span className="text-emerald-300">HSTS OK</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-rose-500/15 px-3 py-2">
            <span>GET /api/admin/export</span>
            <span className="text-rose-300">NO AUTH</span>
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span>HAR Parser + Live Probe + JWT</span>
          <span className="text-emerald-300">OWASP API Audit</span>
        </div>
      </div>
    );
  }

  if (type === 'ecs') {
    const steps = ['mvn verify', 'docker build', 'push → ECR', 'deploy → ECS'];
    return (
      <div className={`relative flex ${heightCls} flex-col justify-between overflow-hidden rounded-2xl border border-sky-500/25 bg-gradient-to-br from-[#060b14] via-[#0a1626] to-[#0a1f33] text-white`}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-300">
            <GitBranch className="h-4 w-4" />
            CI/CD · main → ap-south-1
          </span>
          <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
            OIDC · no keys
          </span>
        </div>
        <div className="grid grid-cols-4 gap-1.5 font-mono text-[10px] sm:text-[11px]">
          {steps.map((step) => (
            <div key={step} className="rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-1.5 py-2 text-center text-emerald-200">
              <CheckCircle2 className="mx-auto mb-1 h-3.5 w-3.5 text-emerald-300" />
              {step}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span>ALB → 2–6 Fargate tasks · 2 AZs</span>
          <span className="text-sky-300">auto-rollback</span>
        </div>
      </div>
    );
  }

  if (type === 'threetier') {
    const tiers = [
      { label: 'Web · ALB', detail: 'public subnets', cls: 'border-sky-400/30 bg-sky-500/10 text-sky-200' },
      { label: 'App · Auto Scaling EC2', detail: 'private · IMDSv2 · SSM', cls: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200' },
      { label: 'DB · RDS MySQL Multi-AZ', detail: 'isolated · encrypted', cls: 'border-violet-400/30 bg-violet-500/10 text-violet-200' },
    ];
    return (
      <div className={`relative flex ${heightCls} flex-col justify-between overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-[#060c0b] via-[#0a1714] to-[#0b1a24] text-white`}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300">
            <Layers className="h-4 w-4" />
            VPC 10.30.0.0/16 · 2 AZs
          </span>
          <span className="rounded-full bg-sky-400/20 px-2.5 py-0.5 font-mono text-[11px] text-sky-300">
            terraform apply
          </span>
        </div>
        <div className="space-y-1.5 font-mono text-[11px]">
          {tiers.map((tier) => (
            <div key={tier.label} className={`flex items-center justify-between rounded-lg border px-3 py-1.5 ${tier.cls}`}>
              <span>{tier.label}</span>
              <span className="text-slate-400">{tier.detail}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span>network · app · database modules</span>
          <span className="text-emerald-300">AZ-failure tolerant</span>
        </div>
      </div>
    );
  }

  if (type === 'guardian') {
    const rows = [
      { sev: 'HIGH', text: 'SSH :22 open to 0.0.0.0/0', cost: '', cls: 'text-rose-300' },
      { sev: 'MED', text: '100 GiB gp3 volume unattached', cost: '$8.00/mo', cls: 'text-amber-300' },
      { sev: 'LOW', text: 'Elastic IP not associated', cost: '$3.65/mo', cls: 'text-sky-300' },
    ];
    return (
      <div className={`relative flex ${heightCls} flex-col justify-between overflow-hidden rounded-2xl border border-violet-500/25 bg-gradient-to-br from-[#0b0914] via-[#120f22] to-[#0d1526] text-white`}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-violet-300">
            <Radar className="h-4 w-4" />
            GUARDIAN · daily 09:00 IST
          </span>
          <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
            read-only IAM
          </span>
        </div>
        <div className="space-y-1.5 font-mono text-[11px]">
          {rows.map((row) => (
            <div key={row.text} className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
              <span className="truncate">
                <span className={`mr-2 font-bold ${row.cls}`}>{row.sev}</span>
                {row.text}
              </span>
              <span className="shrink-0 text-emerald-300">{row.cost}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span>Lambda · EventBridge · DynamoDB · SNS</span>
          <span className="text-violet-300">FinOps + SecOps</span>
        </div>
      </div>
    );
  }

  if (type === 'aws') {
    return (
      <div className={`relative flex ${heightCls} flex-col justify-between overflow-hidden rounded-2xl border border-sky-500/25 bg-gradient-to-br from-[#070d16] via-[#0b1524] to-[#081c2e] text-white`}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-300">
            <Cloud className="h-4 w-4" />
            CLOUDPULSE · ap-south-1
          </span>
          <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
            -$112/mo Savings
          </span>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-xs text-slate-300">
            <span>EC2 · RDS · S3 · NAT Gateway</span>
            <span className="text-sky-300">$424.80/mo</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-sky-400 to-emerald-400" />
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span>IAM &amp; Security Group Policy Guard</span>
          <span className="text-sky-300">AWS FinOps</span>
        </div>
      </div>
    );
  }

  if (type === 'aiml') {
    return (
      <div className={`relative flex ${heightCls} flex-col justify-between overflow-hidden rounded-2xl border border-violet-500/25 bg-gradient-to-br from-[#0d0916] via-[#130e21] to-[#1a1030] text-white`}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-violet-300">
            <Brain className="h-4 w-4" />
            NEURASCAN · ML STUDIO
          </span>
          <span className="rounded-full bg-violet-400/20 px-2.5 py-0.5 font-mono text-[11px] text-violet-200">
            95.0% Accuracy
          </span>
        </div>
        <svg viewBox="0 0 220 65" className="h-20 w-full">
          <polyline
            fill="none"
            stroke="#a78bfa"
            strokeWidth="3"
            strokeLinecap="round"
            points="8,54 42,42 78,29 115,18 155,12 212,7"
          />
        </svg>
        <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span>Logistic · Linear · K-Means</span>
          <span className="text-violet-300">Live SVG Inference</span>
        </div>
      </div>
    );
  }

  if (type === 'parking') {
    return (
      <div className={`relative flex ${heightCls} flex-col justify-between overflow-hidden rounded-2xl border border-sky-500/20 bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 text-white`}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-300">
            <ParkingSquare className="h-4 w-4" />
            ZONE A · LIVE PARKING SLOTS
          </span>
          <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
            Firebase Sync
          </span>
        </div>
        <div className="grid grid-cols-4 gap-2.5">
          {['A1', 'A2', 'A3', 'A4'].map((slot, i) => (
            <div
              key={slot}
              className={`rounded-xl border px-2 py-3.5 text-center font-mono text-xs font-semibold transition-transform duration-300 group-hover:scale-105 ${
                i === 1
                  ? 'border-rose-400/40 bg-rose-500/20 text-rose-200'
                  : 'border-emerald-400/40 bg-emerald-500/20 text-emerald-200'
              }`}
            >
              {slot}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span>3 Slots Open · Real-Time Auth</span>
          <span className="text-sky-300">Flutter + Dart</span>
        </div>
      </div>
    );
  }

  if (type === 'cinema') {
    return (
      <div className={`relative flex ${heightCls} flex-col justify-between overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 text-white`}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300">
            <Film className="h-4 w-4" />
            SCREEN 02 · 19:30 SHOWTIME
          </span>
          <span className="rounded-full bg-sky-400/20 px-2.5 py-0.5 font-mono text-[11px] text-sky-300">
            Seat Map + Admin
          </span>
        </div>
        <div className="mx-auto w-4/5 space-y-2">
          <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-transparent via-emerald-400/80 to-transparent" />
          <div className="grid grid-cols-6 gap-2 pt-1">
            {Array.from({ length: 12 }).map((_, i) => (
              <span
                key={i}
                className={`h-4 rounded transition-transform duration-300 group-hover:scale-105 ${
                  i === 3 || i === 4
                    ? 'bg-emerald-400'
                    : i === 7 || i === 8
                      ? 'bg-slate-600'
                      : 'bg-slate-700/90'
                }`}
              />
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span>Selected: B4, B5</span>
          <span className="text-emerald-300">PHP PDO + PostgreSQL</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative flex ${heightCls} flex-col justify-between overflow-hidden rounded-2xl border border-violet-500/20 bg-gradient-to-br from-slate-900 via-slate-900 to-violet-950 text-white`}>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-violet-300">
          <Car className="h-4 w-4" />
          DEALERSHIP · INVENTORY DB
        </span>
        <span className="rounded-full bg-violet-400/20 px-2.5 py-0.5 font-mono text-[11px] text-violet-200">
          MySQL Schema
        </span>
      </div>
      <div className="space-y-2.5">
        <div className="flex items-center justify-between rounded-xl bg-white/10 px-3.5 py-2.5 font-mono text-xs transition-transform duration-300 group-hover:translate-x-1">
          <span>Sedan · 2023 Model</span>
          <span className="text-emerald-300">Listed</span>
        </div>
        <div className="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5 font-mono text-xs transition-transform duration-300 group-hover:translate-x-1">
          <span>SUV · AWD Inventory</span>
          <span className="text-amber-300">Verified</span>
        </div>
      </div>
      <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
        <span>Structured Vehicle Catalog</span>
        <span className="text-violet-300">HTML · CSS · JS · MySQL</span>
      </div>
    </div>
  );
}
