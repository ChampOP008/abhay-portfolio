import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ExternalLink, Eye, FileText, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  FEATURED_PROJECTS,
  PROFILE,
  SKILLS,
} from '../data/portfolioData';

export default function ResumeSection() {
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewMode, setViewMode] = useState('pdf'); // 'pdf' | 'structured'

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setViewerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Default to structured readable view on narrow mobile screens where PDF iframes may not render inline
  const handleOpenViewer = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 640) {
      setViewMode('structured');
    } else {
      setViewMode('pdf');
    }
    setViewerOpen(true);
  };

  return (
    <section id="resume" className="relative isolate overflow-hidden py-20 sm:py-28">
      {/* Low-Poly Faceted Geometric Backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-200 via-emerald-50 to-slate-100 dark:from-[#04120d] dark:via-[#072118] dark:to-[#04140f]" />
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 540"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g className="stroke-emerald-900/10 dark:stroke-emerald-300/10" strokeWidth="1">
            <polygon points="0,0 240,90 120,240" className="fill-emerald-500/10 dark:fill-emerald-400/15" />
            <polygon points="240,90 480,0 380,190" className="fill-emerald-700/10 dark:fill-emerald-900/40" />
            <polygon points="120,240 240,90 380,190" className="fill-teal-500/10 dark:fill-emerald-500/20" />
            <polygon points="480,0 740,120 560,260" className="fill-slate-400/15 dark:fill-slate-900/45" />
            <polygon points="380,190 480,0 560,260" className="fill-emerald-600/10 dark:fill-emerald-800/30" />
            <polygon points="740,120 1020,0 900,230" className="fill-teal-600/10 dark:fill-teal-700/25" />
            <polygon points="1020,0 1280,110 1120,270" className="fill-emerald-500/15 dark:fill-emerald-400/15" />
            <polygon points="1280,110 1440,0 1440,260" className="fill-slate-500/15 dark:fill-emerald-900/45" />
            <polygon points="0,540 120,240 310,410" className="fill-emerald-700/10 dark:fill-emerald-800/35" />
            <polygon points="120,240 380,190 310,410" className="fill-slate-400/15 dark:fill-emerald-950/50" />
            <polygon points="310,410 560,260 660,540" className="fill-emerald-500/10 dark:fill-emerald-600/20" />
            <polygon points="560,260 900,230 780,440" className="fill-teal-500/10 dark:fill-emerald-900/35" />
            <polygon points="780,440 900,230 1120,270" className="fill-emerald-600/15 dark:fill-emerald-400/15" />
            <polygon points="780,440 1120,270 1060,540" className="fill-slate-500/10 dark:fill-emerald-950/50" />
            <polygon points="1120,270 1440,260 1290,470" className="fill-teal-600/15 dark:fill-teal-500/20" />
            <polygon points="1060,540 1120,270 1290,470" className="fill-emerald-700/10 dark:fill-emerald-800/35" />
            <polygon points="1290,470 1440,260 1440,540" className="fill-emerald-500/15 dark:fill-emerald-300/15" />
          </g>
        </svg>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-transparent to-slate-50 dark:from-[#060908] dark:via-transparent dark:to-[#060908]" />
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Centered Header matching reference */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Resume
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mx-auto mt-3 h-1 w-12 origin-center rounded-full bg-gradient-to-r from-emerald-400 to-teal-400"
          />
        </motion.div>

        {/* Resume Action Card */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mx-auto mt-10 max-w-4xl rounded-2xl border border-slate-300/70 bg-white/85 px-6 py-10 text-center shadow-2xl shadow-slate-900/10 backdrop-blur-xl sm:px-12 sm:py-12 dark:border-slate-700/60 dark:bg-slate-900/80 dark:shadow-black/50"
        >
          <h3 className="font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
            {PROFILE.name}
          </h3>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base dark:text-slate-300">
            View my resume online or download it as a PDF.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleOpenViewer}
              className="inline-flex min-w-[168px] items-center justify-center gap-2 rounded-lg bg-teal-400 px-6 py-3 font-mono text-xs font-bold tracking-wider text-slate-950 uppercase shadow-lg shadow-teal-500/20 transition hover:bg-teal-300"
            >
              <Eye className="h-4 w-4" />
              View Resume
            </motion.button>

            <motion.a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex min-w-[168px] items-center justify-center gap-2 rounded-lg bg-teal-400 px-6 py-3 font-mono text-xs font-bold tracking-wider text-slate-950 uppercase shadow-lg shadow-teal-500/20 transition hover:bg-teal-300"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Interactive Online Resume Viewer Modal */}
      <AnimatePresence>
        {viewerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setViewerOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            >
              {/* Modal Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <FileText className="h-4 w-4 text-teal-500" />
                  <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {PROFILE.name} — Resume
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {/* Mode Switcher */}
                  <div className="flex rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
                    <button
                      type="button"
                      onClick={() => setViewMode('pdf')}
                      className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                        viewMode === 'pdf'
                          ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-white'
                          : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
                      }`}
                    >
                      PDF
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('structured')}
                      className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                        viewMode === 'structured'
                          ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-white'
                          : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
                      }`}
                    >
                      Summary View
                    </button>
                  </div>

                  <a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hidden items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 font-mono text-xs font-semibold text-slate-700 transition hover:border-teal-400 hover:text-teal-600 sm:inline-flex dark:border-slate-700 dark:text-slate-200"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    New Tab
                  </a>

                  <a
                    href={PROFILE.resumeUrl}
                    download={PROFILE.resumeFileName}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal-400 px-3 py-1.5 font-mono text-xs font-bold text-slate-950 transition hover:bg-teal-300"
                  >
                    <Download className="h-3.5 w-3.5" />
                    PDF
                  </a>

                  <button
                    type="button"
                    onClick={() => setViewerOpen(false)}
                    aria-label="Close resume viewer"
                    className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="flex-1 overflow-y-auto bg-slate-100 dark:bg-slate-950">
                {viewMode === 'pdf' ? (
                  <iframe
                    src={`${PROFILE.resumeUrl}#navpanes=0&view=FitH`}
                    title={`${PROFILE.name} Resume PDF`}
                    className="h-full w-full border-0"
                  />
                ) : (
                  <div className="mx-auto max-w-3xl space-y-6 p-6 text-left sm:p-8">
                    <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
                      <h4 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                        {PROFILE.name}
                      </h4>
                      <p className="mt-1 font-mono text-xs text-slate-600 dark:text-slate-400">
                        {PROFILE.email} · {PROFILE.phone} · {PROFILE.location}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {PROFILE.summary}
                      </p>
                    </div>

                    <div>
                      <h5 className="font-mono text-xs font-bold tracking-wider text-teal-600 uppercase dark:text-teal-400">
                        Experience
                      </h5>
                      {EXPERIENCE.map((job) => (
                        <div key={job.id} className="mt-2">
                          <div className="flex flex-wrap justify-between gap-2">
                            <p className="font-display font-bold text-slate-900 dark:text-white">
                              {job.role} — {job.company}
                            </p>
                            <span className="font-mono text-xs text-slate-500">{job.period}</span>
                          </div>
                          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700 dark:text-slate-300">
                            {job.highlights.map((h) => (
                              <li key={h.title}>
                                <strong>{h.title}:</strong> {h.description}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h5 className="font-mono text-xs font-bold tracking-wider text-teal-600 uppercase dark:text-teal-400">
                        Projects
                      </h5>
                      <div className="mt-2 space-y-3">
                        {FEATURED_PROJECTS.map((p) => (
                          <div key={p.id}>
                            <p className="font-display font-semibold text-slate-900 dark:text-white">
                              {p.title}{' '}
                              <span className="font-mono text-xs font-normal text-slate-500">
                                ({p.techStack.join(', ')})
                              </span>
                            </p>
                            <p className="text-sm text-slate-700 dark:text-slate-300">
                              {p.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <h5 className="font-mono text-xs font-bold tracking-wider text-teal-600 uppercase dark:text-teal-400">
                          Education
                        </h5>
                        <div className="mt-2 space-y-2 text-sm">
                          {EDUCATION.map((edu) => (
                            <div key={edu.degree}>
                              <p className="font-semibold text-slate-900 dark:text-white">
                                {edu.degree}
                              </p>
                              <p className="text-xs text-slate-600 dark:text-slate-400">
                                {edu.institution} ({edu.period})
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h5 className="font-mono text-xs font-bold tracking-wider text-teal-600 uppercase dark:text-teal-400">
                          Certifications
                        </h5>
                        <ul className="mt-2 space-y-1 text-sm text-slate-700 dark:text-slate-300">
                          {CERTIFICATIONS.map((c) => (
                            <li key={c.title}>
                              <strong>{c.issuer}:</strong> {c.title} ({c.year})
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div>
                      <h5 className="font-mono text-xs font-bold tracking-wider text-teal-600 uppercase dark:text-teal-400">
                        Skills
                      </h5>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {SKILLS.map((s) => (
                          <span
                            key={s.name}
                            className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                          >
                            {s.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
