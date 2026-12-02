import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Brain,
  Car,
  CheckCircle2,
  Cloud,
  ExternalLink,
  Film,
  FolderGit2,
  GitFork,
  Github,
  ParkingSquare,
  Shield,
  Star,
  X,
} from 'lucide-react';
import { FEATURED_PROJECTS, PROFILE } from '../data/portfolioData';

const ACCENT_MAP = {
  sky: {
    badge: 'bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/20',
    glow: 'from-sky-500/20 via-cyan-500/5 to-transparent',
    borderHover: 'hover:border-sky-400/60',
  },
  emerald: {
    badge: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/20',
    glow: 'from-emerald-500/20 via-teal-500/5 to-transparent',
    borderHover: 'hover:border-emerald-400/60',
  },
  violet: {
    badge: 'bg-violet-500/15 text-violet-600 dark:text-violet-300 border-violet-500/20',
    glow: 'from-violet-500/20 via-indigo-500/5 to-transparent',
    borderHover: 'hover:border-violet-400/60',
  },
};

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [githubRepos, setGithubRepos] = useState([]);
  const [githubStatus, setGithubStatus] = useState('loading'); // loading | ready | empty | error

  useEffect(() => {
    let active = true;
    async function loadRepos() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${PROFILE.handle}/repos?sort=updated&per_page=6`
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
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              <FolderGit2 className="h-3.5 w-3.5" />
              Featured Work
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Projects built for real-time speed and reliability.
            </h2>
          </div>

          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white/80 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-sky-400 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
          >
            <Github className="h-4 w-4" />
            github.com/{PROFILE.handle}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>

        {/* 3 Featured Project Cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((project, idx) => {
            const style = ACCENT_MAP[project.accent] || ACCENT_MAP.sky;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white/85 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-xl transition-all duration-300 ${style.borderHover} dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/30`}
              >
                {/* Hover ambient glow */}
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${style.glow} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div className="relative z-10">
                  {/* Animated Visual UI Mockup */}
                  <ProjectMockup type={project.mockupType} />

                  <div className="mt-5 flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${style.badge}`}
                    >
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400 transition group-hover:text-sky-500">
                      Inspect <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack Badges */}
                <div className="relative z-10 mt-5 flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-4 dark:border-slate-800/80">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-950 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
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
                Automatically synced public repositories from GitHub API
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
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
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
    </section>
  );
}

function ProjectMockup({ type }) {
  if (type === 'soc') {
    return (
      <div className="relative flex h-40 flex-col justify-between overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-[#060913] via-[#091221] to-[#061c17] p-4 text-white">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-300">
            <Shield className="h-3.5 w-3.5" />
            CYBERGUARD · SOC v3.2
          </span>
          <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
            5 Modules
          </span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 font-mono text-[10px]">
          <div className="rounded-lg bg-white/5 px-2 py-1.5 text-center">
            <p className="text-emerald-300">88/100</p>
            <p className="text-[9px] text-slate-400">Posture</p>
          </div>
          <div className="rounded-lg bg-rose-500/15 px-2 py-1.5 text-center">
            <p className="text-rose-300">4 Alerts</p>
            <p className="text-[9px] text-slate-400">SIEM Log</p>
          </div>
          <div className="rounded-lg bg-sky-500/15 px-2 py-1.5 text-center">
            <p className="text-sky-300">94% Risk</p>
            <p className="text-[9px] text-slate-400">Phishing</p>
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
          <span>Entropy · Packets · OWASP</span>
          <span className="text-emerald-300">Enterprise SOC</span>
        </div>
      </div>
    );
  }

  if (type === 'security') {
    return (
      <div className="relative flex h-40 flex-col justify-between overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-[#07110d] via-[#0b1813] to-[#061c14] p-4 text-white">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-300">
            <Shield className="h-3.5 w-3.5" />
            API SENTINEL · AUDIT
          </span>
          <span className="rounded-full bg-rose-500/20 px-2 py-0.5 font-mono text-[10px] text-rose-300">
            3 Risks Found
          </span>
        </div>
        <div className="space-y-1.5 font-mono text-[10px]">
          <div className="flex items-center justify-between rounded-lg bg-white/5 px-2.5 py-1.5">
            <span>POST /api/v1/auth/login</span>
            <span className="text-emerald-300">HSTS OK</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-rose-500/10 px-2.5 py-1.5">
            <span>GET /api/admin/export</span>
            <span className="text-rose-300">NO AUTH</span>
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
          <span>HAR + Live Probe + JWT</span>
          <span className="text-emerald-300">OWASP Check</span>
        </div>
      </div>
    );
  }

  if (type === 'aws') {
    return (
      <div className="relative flex h-40 flex-col justify-between overflow-hidden rounded-2xl border border-sky-500/25 bg-gradient-to-br from-[#070d16] via-[#0b1524] to-[#081c2e] p-4 text-white">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-sky-300">
            <Cloud className="h-3.5 w-3.5" />
            CLOUDPULSE · ap-south-1
          </span>
          <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
            -$112/mo
          </span>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
            <span>EC2 · RDS · S3 · NAT</span>
            <span className="text-sky-300">$424.80/mo</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-sky-400 to-emerald-400" />
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
          <span>IAM &amp; SG Policy Guard</span>
          <span className="text-sky-300">AWS FinOps</span>
        </div>
      </div>
    );
  }

  if (type === 'aiml') {
    return (
      <div className="relative flex h-40 flex-col justify-between overflow-hidden rounded-2xl border border-violet-500/25 bg-gradient-to-br from-[#0d0916] via-[#130e21] to-[#1a1030] p-4 text-white">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-violet-300">
            <Brain className="h-3.5 w-3.5" />
            NEURASCAN · STUDIO
          </span>
          <span className="rounded-full bg-violet-400/20 px-2 py-0.5 font-mono text-[10px] text-violet-200">
            95.0% Acc
          </span>
        </div>
        <svg viewBox="0 0 220 55" className="h-14 w-full">
          <polyline
            fill="none"
            stroke="#a78bfa"
            strokeWidth="2.5"
            strokeLinecap="round"
            points="8,46 42,36 78,24 115,16 155,11 212,8"
          />
        </svg>
        <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
          <span>Logistic · Linear · K-Means</span>
          <span className="text-violet-300">Live Inference</span>
        </div>
      </div>
    );
  }

  if (type === 'parking') {
    return (
      <div className="relative flex h-40 flex-col justify-between overflow-hidden rounded-2xl border border-sky-500/20 bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 p-4 text-white">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-sky-300">
            <ParkingSquare className="h-3.5 w-3.5" />
            ZONE A · LIVE SLOTS
          </span>
          <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
            Firebase Sync
          </span>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {['A1', 'A2', 'A3', 'A4'].map((slot, i) => (
            <div
              key={slot}
              className={`rounded-lg border px-2 py-2 text-center font-mono text-[11px] font-semibold transition-transform duration-300 group-hover:scale-105 ${
                i === 1
                  ? 'border-rose-400/40 bg-rose-500/20 text-rose-200'
                  : 'border-emerald-400/40 bg-emerald-500/20 text-emerald-200'
              }`}
            >
              {slot}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
          <span>3 Slots Available</span>
          <span className="text-sky-300">Flutter Mobile UI</span>
        </div>
      </div>
    );
  }

  if (type === 'cinema') {
    return (
      <div className="relative flex h-40 flex-col justify-between overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 p-4 text-white">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-300">
            <Film className="h-3.5 w-3.5" />
            SCREEN 02 · 19:30
          </span>
          <span className="rounded-full bg-sky-400/20 px-2 py-0.5 font-mono text-[10px] text-sky-300">
            Seat Map
          </span>
        </div>
        <div className="mx-auto w-4/5 space-y-1.5">
          <div className="h-1 w-full rounded-full bg-gradient-to-r from-transparent via-emerald-400/80 to-transparent" />
          <div className="grid grid-cols-6 gap-1.5 pt-1">
            {Array.from({ length: 12 }).map((_, i) => (
              <span
                key={i}
                className={`h-3.5 rounded-sm transition-transform duration-300 group-hover:scale-105 ${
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
        <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
          <span>Selected: B4, B5</span>
          <span className="text-emerald-300">React + Node</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-40 flex-col justify-between overflow-hidden rounded-2xl border border-violet-500/20 bg-gradient-to-br from-slate-900 via-slate-900 to-violet-950 p-4 text-white">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-violet-300">
          <Car className="h-3.5 w-3.5" />
          INVENTORY DB
        </span>
        <span className="rounded-full bg-violet-400/20 px-2 py-0.5 font-mono text-[10px] text-violet-200">
          MySQL Query
        </span>
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between rounded-lg bg-white/10 px-2.5 py-1.5 font-mono text-[10px] transition-transform duration-300 group-hover:translate-x-1">
          <span>Sedan · 2023 Model</span>
          <span className="text-emerald-300">Listed</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-white/5 px-2.5 py-1.5 font-mono text-[10px] transition-transform duration-300 group-hover:translate-x-1">
          <span>SUV · AWD Inventory</span>
          <span className="text-amber-300">Verified</span>
        </div>
      </div>
      <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
        <span>Structured Vehicle Catalog</span>
        <span className="text-violet-300">JS + MySQL</span>
      </div>
    </div>
  );
}
