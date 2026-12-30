import { motion } from 'framer-motion';
import { PartyPopper, RotateCcw } from 'lucide-react';
import { HERO_BACKDROP } from '../data/crashers';

interface FinalScreenProps {
  onFireworks: () => void;
  onReplay: () => void;
  reducedMotion: boolean;
}

export function FinalScreen({ onFireworks, onReplay, reducedMotion }: FinalScreenProps) {
  return (
    <section
      id="finale"
      className="relative z-20 flex min-h-[92svh] flex-col items-center justify-center overflow-hidden px-5 py-28 text-center sm:px-8"
    >
      {/* Celebration Fireworks Backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <img
          src={HERO_BACKDROP}
          alt="Midnight fireworks celebrating 2027 over the city skyline"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-50"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #070510 0%, rgba(7,5,16,0.48) 38%, rgba(7,5,16,0.72) 78%, #070510 100%)',
          }}
        />
      </div>

      {/* Vibrant Aurora Finale Glow */}
      <div
        aria-hidden="true"
        className="aurora-layer pointer-events-none absolute inset-[-12%] -z-10 opacity-50"
        style={{
          background:
            'radial-gradient(circle at 25% 40%, rgba(236,72,153,0.48), transparent 44%), radial-gradient(circle at 75% 38%, rgba(250,204,21,0.34), transparent 42%), radial-gradient(circle at 50% 72%, rgba(59,130,246,0.42), transparent 45%)',
        }}
      />

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center"
      >
        <div
          className="year-3d font-display gradient-text-animated mb-3 text-[clamp(4.6rem,15vw,11rem)] leading-[0.9] font-extrabold tracking-tighter tabular-nums select-none"
          style={{
            backgroundImage:
              'linear-gradient(120deg, #FDE047 0%, #F97316 25%, #EC4899 52%, #8B5CF6 76%, #3B82F6 100%)',
            filter: 'drop-shadow(0 18px 46px rgba(250,204,21,0.34))',
          }}
        >
          2027
        </div>

        <h2 className="font-display text-[clamp(2rem,5vw,4rem)] leading-[1.06] font-extrabold tracking-tight text-white">
          HAPPY NEW YEAR 2027, CRASHERS!
        </h2>

        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-200 sm:text-xl">
          Eight idiots. Zero character development. Another year of unforgivable memories.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onFireworks}
            className="shimmer-btn relative inline-flex min-h-12 cursor-pointer items-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-sm font-bold text-slate-950 transition-transform duration-150 hover:scale-[1.04] active:scale-[0.97] whitespace-nowrap shrink-0"
            style={{
              background:
                'linear-gradient(120deg, #FACC15 0%, #F97316 42%, #EC4899 100%)',
              boxShadow: '0 14px 40px -8px rgba(249,115,22,0.55)',
            }}
          >
            <PartyPopper className="h-4 w-4" aria-hidden="true" />
            <span>Launch More Fireworks</span>
          </button>

          <button
            type="button"
            onClick={onReplay}
            className="glass-surface inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition-transform duration-150 hover:scale-[1.03] hover:bg-white/12 active:scale-[0.97] whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Replay Experience</span>
          </button>
        </div>

        <footer className="mt-20 border-t border-white/10 pt-8 text-xs text-slate-400">
          Made for Harshit, Harshansh, Suhani, Saanvi, Lakshay, Gauri, Armaan &amp; OjasVita · Here is to surviving 2027.
        </footer>
      </motion.div>
    </section>
  );
}
