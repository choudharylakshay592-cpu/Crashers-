import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PartyPopper } from 'lucide-react';

interface NewYearCountdownProps {
  compact?: boolean;
  reducedMotion: boolean;
  onMidnight?: () => void;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
  progressPct: number;
}

// Local midnight: Jan 1, 2027 00:00:00
const TARGET_MS = new Date(2027, 0, 1, 0, 0, 0).getTime();
const YEAR_START_MS = new Date(2026, 0, 1, 0, 0, 0).getTime();

function computeTimeLeft(): TimeLeft {
  const now = Date.now();
  const diff = TARGET_MS - now;
  const elapsedYear = Math.max(0, Math.min(1, (now - YEAR_START_MS) / (TARGET_MS - YEAR_START_MS)));

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true, progressPct: 100 };
  }

  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    arrived: false,
    progressPct: Math.min(100, Math.max(0, elapsedYear * 100)),
  };
}

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

function FlipDigit({
  value,
  label,
  compact,
  reducedMotion,
  accent,
}: {
  value: string;
  label: string;
  compact: boolean;
  reducedMotion: boolean;
  accent: string;
}) {
  return (
    <div
      className={`glass-surface relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/15 ${
        compact ? 'min-w-[68px] px-3 py-2.5 sm:min-w-[82px] sm:py-3' : 'min-w-[74px] px-3 py-4 sm:min-w-[116px] sm:px-6 sm:py-6'
      }`}
      style={{
        boxShadow: `0 18px 46px -22px ${accent}99`,
        contain: 'layout paint',
      }}
    >
      <div className="relative flex h-[1.15em] items-center justify-center overflow-hidden font-display font-extrabold tracking-tight text-white tabular-nums"
        style={{ fontSize: compact ? 'clamp(1.35rem, 3.2vw, 2rem)' : 'clamp(2rem, 5.2vw, 3.8rem)' }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={reducedMotion ? { opacity: 0 } : { y: '-65%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { y: '65%', opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="block leading-none"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>
      <span
        className={`mt-1.5 font-mono uppercase tracking-[0.2em] ${
          compact ? 'text-[9px]' : 'text-[10px] sm:text-[11px]'
        }`}
        style={{ color: accent }}
      >
        {label}
      </span>
    </div>
  );
}

export function NewYearCountdown({
  compact = false,
  reducedMotion,
  onMidnight,
}: NewYearCountdownProps) {
  const [time, setTime] = useState<TimeLeft>(() => computeTimeLeft());
  const firedMidnightRef = useRef(false);

  useEffect(() => {
    const tick = () => {
      const next = computeTimeLeft();
      setTime((prev) =>
        prev.seconds === next.seconds &&
        prev.minutes === next.minutes &&
        prev.hours === next.hours &&
        prev.days === next.days &&
        prev.arrived === next.arrived
          ? prev
          : next
      );
      if (next.arrived && !firedMidnightRef.current) {
        firedMidnightRef.current = true;
        onMidnight?.();
      }
    };

    const id = window.setInterval(tick, 250);
    return () => clearInterval(id);
  }, [onMidnight]);

  const units = [
    { value: pad2(time.days), label: 'Days', accent: '#FDE047' },
    { value: pad2(time.hours), label: 'Hours', accent: '#F97316' },
    { value: pad2(time.minutes), label: 'Mins', accent: '#EC4899' },
    { value: pad2(time.seconds), label: 'Secs', accent: '#38BDF8' },
  ];

  if (time.arrived) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto flex flex-col items-center text-center ${
          compact ? 'mt-5' : 'max-w-4xl px-5 pt-4 pb-8 sm:px-8'
        }`}
      >
        <div className="glass-surface inline-flex items-center gap-2.5 rounded-full border border-amber-300/40 px-6 py-3 text-sm font-extrabold tracking-wide text-amber-300 shadow-[0_0_40px_rgba(250,204,21,0.35)]">
          <PartyPopper className="h-5 w-5" aria-hidden="true" />
          <span>IT’S OFFICIALLY 2027 — HAPPY NEW YEAR, CRASHERS!</span>
        </div>
      </motion.div>
    );
  }

  if (compact) {
    return (
      <div className="mt-6 flex flex-col items-center">
        <p className="mb-2.5 font-mono text-[10px] font-semibold tracking-[0.26em] text-amber-300/90 uppercase">
          Countdown to 2027 Midnight
        </p>
        <div className="flex items-center justify-center gap-2 sm:gap-3">
          {units.map((u) => (
            <FlipDigit
              key={u.label}
              value={u.value}
              label={u.label}
              compact
              reducedMotion={reducedMotion}
              accent={u.accent}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <section
      id="countdown"
      className="relative z-20 mx-auto max-w-5xl scroll-mt-20 px-5 pt-2 pb-10 sm:px-8 sm:pb-12"
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center text-center"
      >
        <p className="mb-3 font-mono text-xs font-semibold tracking-[0.26em] text-amber-300 uppercase">
          Time Left Until 2027 Midnight
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {units.map((u) => (
            <FlipDigit
              key={u.label}
              value={u.value}
              label={u.label}
              compact={false}
              reducedMotion={reducedMotion}
              accent={u.accent}
            />
          ))}
        </div>

        {/* Hairline 2026 Completion Bar */}
        <div className="mt-6 w-full max-w-xl">
          <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-slate-400 tabular-nums">
            <span>2026 almost dead</span>
            <span className="font-semibold text-amber-300">
              {time.progressPct.toFixed(2)}% complete
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full origin-left rounded-full transition-transform duration-500 ease-out"
              style={{
                transform: `scaleX(${time.progressPct / 100})`,
                background:
                  'linear-gradient(90deg, #8B5CF6 0%, #EC4899 42%, #F97316 74%, #FDE047 100%)',
              }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
