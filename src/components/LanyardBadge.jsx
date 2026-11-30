import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cloud, MapPin, RotateCw, ShieldCheck } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function LanyardBadge() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="relative flex flex-col items-center justify-start pt-2 lg:pt-0">
      {/* Lanyard Assembly anchored near top */}
      <motion.div
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.15 }}
        className="relative flex flex-col items-center"
      >
        {/* Top Lanyard Strap */}
        <div className="relative h-24 w-4 overflow-hidden rounded-b-sm bg-gradient-to-r from-zinc-700 via-zinc-500 to-zinc-800 shadow-lg sm:h-32">
          <div className="absolute inset-y-0 left-1/2 w-[1px] -translate-x-1/2 bg-white/15" />
          <div className="absolute inset-x-0 bottom-0 h-3 bg-gradient-to-b from-transparent to-black/50" />
        </div>

        {/* Metallic Clip & Ring Assembly */}
        <div className="relative z-20 -mt-1 flex flex-col items-center">
          <div className="h-3 w-6 rounded-sm border border-zinc-400/50 bg-gradient-to-b from-zinc-300 to-zinc-600 shadow" />
          <div className="-mt-0.5 flex h-7 w-4 flex-col items-center justify-around rounded-md border border-zinc-400/60 bg-gradient-to-r from-zinc-400 via-zinc-200 to-zinc-500 py-1 shadow-md">
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-700" />
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-700" />
          </div>
          <div className="-mt-1 h-2.5 w-7 rounded-sm border border-zinc-400/40 bg-gradient-to-b from-zinc-500 to-zinc-700 shadow" />
        </div>

        {/* Pendulum Sway + Draggable Interactive ID Card */}
        <motion.div
          drag
          dragSnapToOrigin
          dragElastic={0.22}
          dragConstraints={{ top: -20, bottom: 30, left: -35, right: 35 }}
          whileHover={{ scale: 1.02 }}
          whileDrag={{ scale: 1.04, cursor: 'grabbing' }}
          animate={{ rotate: [-1.2, 1.2, -1.2] }}
          transition={{
            rotate: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
          }}
          style={{ transformOrigin: 'top center', perspective: 1000 }}
          onClick={() => setFlipped((prev) => !prev)}
          title="Drag to swing or click to flip badge"
          className="group relative z-10 -mt-1.5 w-[250px] cursor-grab select-none sm:w-[272px]"
        >
          {/* Ambient Emerald Card Aura */}
          <div className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl bg-emerald-500/15 opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

          {/* 3D Flip Container */}
          <motion.div
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative h-[340px] w-full sm:h-[364px]"
          >
            {/* FRONT FACE */}
            <div
              style={{ backfaceVisibility: 'hidden' }}
              className="absolute inset-0 flex flex-col items-center justify-between overflow-hidden rounded-2xl border border-zinc-300/80 bg-white/95 p-5 shadow-2xl shadow-black/20 dark:border-white/15 dark:bg-[#111614] dark:shadow-black/70"
            >
              {/* Top Emerald Accent Bar */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-400" />

              {/* Slot Punch */}
              <div className="mt-1 h-2 w-10 rounded-full bg-slate-200 dark:bg-black/70" />

              {/* Avatar Portrait Box */}
              <div className="mt-2 aspect-square w-44 overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-inner sm:w-48 dark:border-white/10">
                <img
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.name}
                  draggable={false}
                  className="h-full w-full rounded-lg object-cover object-top"
                />
              </div>

              {/* Identity Footer */}
              <div className="mt-3 w-full text-center">
                <h3 className="font-display text-base font-bold tracking-wide text-slate-900 uppercase sm:text-lg dark:text-white">
                  {PROFILE.shortName}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] font-semibold tracking-widest text-emerald-600 uppercase dark:text-emerald-400">
                  {PROFILE.badgeRole}
                </p>
                <div className="mt-2 flex items-center justify-center gap-2 font-mono text-[10px] text-slate-400 dark:text-zinc-500">
                  <span>{PROFILE.badgeId}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 text-emerald-600/80 dark:text-emerald-400/80">
                    <RotateCw className="h-2.5 w-2.5" /> Flip
                  </span>
                </div>
              </div>
            </div>

            {/* BACK FACE */}
            <div
              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-emerald-500/30 bg-slate-900 p-5 text-white shadow-2xl dark:bg-[#0d1411]"
            >
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-teal-400 via-emerald-400 to-emerald-500" />

              <div className="mt-2 flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono text-[11px] font-semibold text-emerald-400">
                  {PROFILE.sysTag}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                  <ShieldCheck className="h-3 w-3" /> VERIFIED
                </span>
              </div>

              <div className="space-y-3 text-left">
                <div>
                  <p className="font-mono text-[10px] text-zinc-400 uppercase">Experience</p>
                  <p className="mt-0.5 text-xs font-semibold text-white">
                    Cloud Analyst · SM Networks (1 Yr)
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] text-zinc-400 uppercase">Cloud &amp; Stack</p>
                  <p className="mt-0.5 font-mono text-[11px] leading-relaxed text-emerald-300">
                    AWS · Azure · GCP · Java · Spring Boot · React · Flutter · Firebase
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] text-zinc-400 uppercase">Education</p>
                  <p className="mt-0.5 text-xs font-semibold text-white">
                    MCA @ VIVA Institute (2025–Now)
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-zinc-300">
                  <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Mumbai, India</span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] text-zinc-400">
                <span className="inline-flex items-center gap-1 text-emerald-400">
                  <Cloud className="h-3 w-3" /> @{PROFILE.handle}
                </span>
                <span className="inline-flex items-center gap-1">
                  <RotateCw className="h-2.5 w-2.5" /> Tap to flip
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
