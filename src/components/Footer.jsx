import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 pt-8 pb-20 sm:py-8 dark:border-white/10">
      <div className="mx-auto flex max-w-6xl items-center justify-center px-4 text-center sm:px-6">
        <p className="font-mono text-xs text-slate-500 dark:text-zinc-400">
          © {new Date().getFullYear()} {PROFILE.name} · Built with React, Tailwind &amp; Framer Motion
        </p>
      </div>
    </footer>
  );
}
