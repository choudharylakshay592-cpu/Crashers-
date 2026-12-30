import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { FLOATING_EMOJIS, HERO_BACKDROP } from '../data/crashers';
import { NewYearCountdown } from './NewYearCountdown';

interface OpeningScreenProps {
  onEnter: () => void;
  onTriggerBurst: () => void;
  reducedMotion: boolean;
}

export function OpeningScreen({ onEnter, onTriggerBurst, reducedMotion }: OpeningScreenProps) {
  const [exiting, setExiting] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 12, ry: nx * 16 });
  };

  const handleEnter = () => {
    if (exiting) return;
    setExiting(true);
    onTriggerBurst();
    window.setTimeout(onEnter, reducedMotion ? 160 : 620);
  };

  return (
    <motion.section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('button')) return;
        onTriggerBurst();
      }}
      initial={{ opacity: 0 }}
      animate={{
        opacity: exiting ? 0 : 1,
        scale: exiting ? 1.12 : 1,
        filter: exiting ? 'blur(10px)' : 'blur(0px)',
      }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-20 flex min-h-svh w-full flex-col items-center justify-center overflow-hidden px-5 py-16 text-center"
    >
      {/* Generated Fireworks Skyline Backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <img
          src={HERO_BACKDROP}
          alt="City skyline lit with golden, electric blue, violet, and magenta New Year fireworks"
          referrerPolicy="no-referrer"
          className="h-full w-full scale-105 object-cover opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(7,5,16,0.68) 0%, rgba(7,5,16,0.42) 45%, rgba(7,5,16,0.92) 100%)',
          }}
        />
      </div>

      {/* Animated Multi-Colour Aurora Layer */}
      <div
        aria-hidden="true"
        className="aurora-layer pointer-events-none absolute inset-[-15%] -z-10 opacity-55"
        style={{
          background:
            'radial-gradient(circle at 20% 25%, rgba(139,92,246,0.52), transparent 44%), radial-gradient(circle at 80% 22%, rgba(236,72,153,0.48), transparent 42%), radial-gradient(circle at 50% 80%, rgba(59,130,246,0.42), transparent 46%), radial-gradient(circle at 72% 68%, rgba(249,115,22,0.38), transparent 40%)',
        }}
      />

      {/* Floating Emojis (GPU transform only) */}
      {!reducedMotion &&
        FLOATING_EMOJIS.slice(0, 7).map((emoji, idx) => (
          <motion.span
            key={emoji + idx}
            aria-hidden="true"
            initial={{ opacity: 0, y: 30 }}
            animate={{
              opacity: [0.35, 0.85, 0.35],
              y: [0, -18, 0],
              rotate: [0, idx % 2 === 0 ? 12 : -12, 0],
            }}
            transition={{
              duration: 5.5 + idx * 0.65,
              repeat: Infinity,
              delay: idx * 0.35,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute hidden select-none text-2xl sm:block lg:text-3xl"
            style={{
              left: `${8 + ((idx * 14) % 86)}%`,
              top: `${16 + ((idx * 19) % 66)}%`,
            }}
          >
            {emoji}
          </motion.span>
        ))}

      {/* Main Cinematic Centerpiece */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center">
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: -18, letterSpacing: '0.45em' }}
          animate={{ opacity: 1, y: 0, letterSpacing: '0.28em' }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4 text-xs font-semibold text-amber-300 uppercase sm:text-sm"
        >
          CRASHERS PRESENTS
        </motion.p>

        {/* Massive 3D Rotating 2027 Typography */}
        <div
          className="perspective-1200 relative my-2 select-none"
          style={{
            transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.72, y: 36 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="year-3d relative"
          >
            {/* Layered 3D extrusion shadow */}
            <span
              aria-hidden="true"
              className="font-display pointer-events-none absolute inset-0 text-[clamp(5.2rem,19vw,15.5rem)] leading-[0.88] font-extrabold tracking-tighter text-violet-900/75"
              style={{ transform: 'translate3d(6px, 8px, -24px)' }}
            >
              2027
            </span>
            <span
              aria-hidden="true"
              className="font-display pointer-events-none absolute inset-0 text-[clamp(5.2rem,19vw,15.5rem)] leading-[0.88] font-extrabold tracking-tighter text-pink-600/55"
              style={{ transform: 'translate3d(3px, 4px, -12px)' }}
            >
              2027
            </span>
            <span
              className="font-display gradient-text-animated relative block text-[clamp(5.2rem,19vw,15.5rem)] leading-[0.88] font-extrabold tracking-tighter tabular-nums"
              style={{
                backgroundImage:
                  'linear-gradient(125deg, #FDE047 0%, #F97316 22%, #EC4899 45%, #A855F7 68%, #3B82F6 88%, #67E8F9 100%)',
                filter: 'drop-shadow(0 18px 42px rgba(236,72,153,0.42))',
              }}
            >
              2027
            </span>
          </motion.div>
        </div>

        <motion.h1
          initial={reducedMotion ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.78, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="font-display mt-3 text-[clamp(2rem,5.2vw,4.1rem)] leading-[1.06] font-extrabold tracking-tight text-white"
        >
          HAPPY NEW YEAR 2027!
        </motion.h1>

        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg"
        >
          Eight friends, zero functioning sleep schedules, and a group chat that could legally get us exiled.
        </motion.p>

        {/* Live Countdown right on the Opening Screen */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <NewYearCountdown compact reducedMotion={reducedMotion} onMidnight={onTriggerBurst} />
        </motion.div>

        {/* Primary Action Button */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 22, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-col items-center gap-4"
        >
          <button
            type="button"
            onClick={handleEnter}
            className="shimmer-btn group relative inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full px-8 py-4 text-sm font-bold tracking-wide text-slate-950 transition-transform duration-200 hover:scale-[1.04] active:scale-[0.97] sm:px-10 sm:text-base whitespace-nowrap shrink-0"
            style={{
              background:
                'linear-gradient(120deg, #FACC15 0%, #F97316 38%, #EC4899 74%, #A855F7 100%)',
              boxShadow:
                '0 14px 44px rgba(236,72,153,0.45), 0 0 0 1px rgba(255,255,255,0.35) inset',
            }}
          >
            <Sparkles className="h-5 w-5 text-slate-950" aria-hidden="true" />
            <span>ENTER THE CHAOS</span>
            <ArrowRight
              className="h-5 w-5 text-slate-950 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>

          <p className="text-xs text-slate-400">
            Tap anywhere in the sky to launch fireworks
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}
