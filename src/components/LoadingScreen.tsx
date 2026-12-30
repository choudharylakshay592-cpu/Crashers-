import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
  reducedMotion: boolean;
}

export function LoadingScreen({ onComplete, reducedMotion }: LoadingScreenProps) {
  const [progress, setProgress] = useState(reducedMotion ? 100 : 0);

  useEffect(() => {
    if (reducedMotion) {
      const t = window.setTimeout(onComplete, 220);
      return () => clearTimeout(t);
    }

    const start = performance.now();
    const duration = 1150;
    let raf = 0;

    const tick = (now: number) => {
      const ratio = Math.min((now - start) / duration, 1);
      // Smooth easeOutCubic
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));
      if (ratio < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        window.setTimeout(onComplete, 240);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete, reducedMotion]);

  const yearDisplay = Math.min(2027, 2000 + Math.round((progress / 100) * 27));

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070510] px-6"
      role="status"
      aria-label="Loading CRASHERS 2027 celebration"
    >
      {/* Ambient glow orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[560px] w-[560px] rounded-full opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.85) 0%, rgba(236,72,153,0.48) 34%, rgba(249,115,22,0.16) 58%, transparent 74%)',
        }}
      />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
        <p className="mb-3 text-xs font-medium tracking-[0.28em] text-slate-300 uppercase">
          Crashers Presents
        </p>

        <div
          className="font-display gradient-text-animated mb-6 text-7xl font-extrabold tracking-tight tabular-nums sm:text-8xl"
          style={{
            backgroundImage: 'linear-gradient(120deg, #FACC15, #EC4899, #8B5CF6, #3B82F6, #F97316)',
          }}
        >
          {yearDisplay}
        </div>

        <div className="relative h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full origin-left rounded-full transition-transform duration-75"
            style={{
              transform: `scaleX(${progress / 100})`,
              background: 'linear-gradient(90deg, #8B5CF6, #3B82F6, #EC4899, #F97316, #FACC15)',
            }}
          />
        </div>

        <p className="mt-4 font-mono text-xs text-slate-400 tabular-nums">
          Preparing the chaos · {progress}%
        </p>
      </div>
    </motion.div>
  );
}
