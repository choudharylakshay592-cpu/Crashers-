import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, Flame } from 'lucide-react';
import { CHAOS_OUTCOMES, CONFETTI_BACKDROP, type ChaosOutcome } from '../data/crashers';
import { Tubelight } from './Tubelight';

interface SurpriseSectionProps {
  onTriggerEffect: (outcome: ChaosOutcome) => void;
  reducedMotion: boolean;
}

export function SurpriseSection({ onTriggerEffect, reducedMotion }: SurpriseSectionProps) {
  const [active, setActive] = useState<ChaosOutcome | null>(null);
  const [clicks, setClicks] = useState(0);
  const [seenIds, setSeenIds] = useState<string[]>([]);
  const lastIdRef = useRef<string | null>(null);

  const triggerChaos = () => {
    const nextClick = clicks + 1;
    let chosen: ChaosOutcome;

    if (nextClick === 1) {
      // Outcome #1 is always forced first
      chosen = CHAOS_OUTCOMES[0];
    } else if (nextClick === 2) {
      // Outcome #2 is always forced second
      chosen = CHAOS_OUTCOMES[1];
    } else {
      // Outcomes #3–#10: pick unseen first, then random without immediate repeat
      const pool = CHAOS_OUTCOMES.slice(2);
      const unseen = pool.filter((o) => !seenIds.includes(o.id) && o.id !== lastIdRef.current);
      const candidates =
        unseen.length > 0 ? unseen : pool.filter((o) => o.id !== lastIdRef.current);
      chosen = candidates[Math.floor(Math.random() * candidates.length)];
    }

    lastIdRef.current = chosen.id;
    setActive(chosen);
    setClicks(nextClick);
    setSeenIds((prev) => (prev.includes(chosen.id) ? prev : [...prev, chosen.id]));
    onTriggerEffect(chosen);
  };

  const progressText = useMemo(
    () => `${seenIds.length} of ${CHAOS_OUTCOMES.length} damages unlocked`,
    [seenIds.length]
  );

  return (
    <section
      id="surprise"
      className="relative z-20 mx-auto max-w-6xl scroll-mt-20 px-5 pt-6 pb-16 sm:px-8 sm:pt-8 sm:pb-20"
    >
      <div
        className="relative overflow-hidden rounded-[2rem] border border-red-500/30 bg-[#0b040a] px-6 pt-3 pb-14 text-center shadow-[0_30px_90px_-30px_rgba(239,68,68,0.45)] sm:px-12 sm:pt-4 sm:pb-16"
        style={{ contain: 'layout paint' }}
      >
        {/* Confetti Macro Backdrop */}
        <img
          src={CONFETTI_BACKDROP}
          alt="Explosion of metallic confetti ribbons"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-18"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(220,38,38,0.22), transparent 65%), linear-gradient(180deg, rgba(10,4,10,0.68) 0%, rgba(10,4,10,0.82) 70%, rgba(7,3,8,0.96) 100%)',
          }}
        />

        {/* Hyper-Realistic Overhead Flickering Tubelight */}
        <Tubelight reducedMotion={reducedMotion} tone="danger" className="relative z-10 mb-7" />

        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-[0.26em] text-red-400 uppercase">
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            <span>Fair Warning · Zero Filters</span>
          </div>

          <h2 className="font-display text-[clamp(1.85rem,4.4vw,3.2rem)] leading-[1.06] font-extrabold tracking-tight text-white">
            Don’t cry later. We told you not to press it.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            10 brutal truth bombs loaded below. First two are guaranteed emotional damage. Remaining 8 are pure unfiltered bakchodi.
          </p>

          {/* The Forbidden Button */}
          <motion.button
            type="button"
            onClick={triggerChaos}
            whileHover={reducedMotion ? undefined : { scale: 1.045, rotate: [-0.5, 0.5, 0] }}
            whileTap={reducedMotion ? undefined : { scale: 0.94, y: 4 }}
            className="shimmer-btn relative mt-8 inline-flex min-h-15 cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full px-8 py-4 text-sm font-extrabold tracking-wider text-white sm:px-11 sm:text-base whitespace-nowrap shrink-0"
            style={{
              background: 'linear-gradient(125deg, #991B1B 0%, #DC2626 42%, #EA580C 100%)',
              boxShadow:
                '0 18px 48px -10px rgba(220,38,38,0.7), 0 6px 0 #450A0A, 0 0 0 1px rgba(255,255,255,0.28) inset',
            }}
          >
            <Flame className="h-5 w-5" aria-hidden="true" />
            <span>DO NOT CLICK THIS BUTTON.</span>
          </motion.button>

          <p className="mt-4 font-mono text-xs text-slate-400 tabular-nums">
            {clicks > 0
              ? `Clicked ${clicks}× · ${progressText}`
              : `${CHAOS_OUTCOMES.length} brutal outcomes waiting · tap tubelight to flicker`}
          </p>

          {/* Brutal Outcome Reveal */}
          <AnimatePresence mode="wait">
            {active && (
              <motion.div
                key={`${active.id}-${clicks}`}
                initial={
                  reducedMotion
                    ? { opacity: 0 }
                    : active.effect === 'gravity_flip'
                      ? { opacity: 0, rotate: 180, scale: 0.72 }
                      : active.effect === 'giant_zoom'
                        ? { opacity: 0, scale: 1.32 }
                        : { opacity: 0, y: 20, scale: 0.94 }
                }
                animate={{ opacity: 1, rotate: 0, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -10 }}
                transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                className="glass-surface mt-8 w-full rounded-2xl p-6 text-center sm:p-8"
                style={{
                  boxShadow: `0 22px 60px -18px ${active.color}88`,
                  borderColor: `${active.color}70`,
                  background: 'rgba(18, 7, 14, 0.86)',
                }}
              >
                <span className="text-5xl" aria-hidden="true">
                  {active.emoji}
                </span>
                <p className="mt-2 font-mono text-[11px] font-bold tracking-[0.2em] text-slate-400 uppercase tabular-nums">
                  Outcome #{CHAOS_OUTCOMES.findIndex((o) => o.id === active.id) + 1} of{' '}
                  {CHAOS_OUTCOMES.length}
                </p>
                <h3
                  className="font-display mt-2 text-xl font-extrabold tracking-tight sm:text-3xl"
                  style={{ color: active.color }}
                >
                  {active.title}
                </h3>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-100 sm:text-base">
                  {active.body}
                </p>
                <p className="mt-3 font-mono text-xs text-slate-400">{active.subtext}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
