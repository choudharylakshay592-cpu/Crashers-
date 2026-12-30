import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { COKE_IMAGE } from '../data/crashers';

type DrinkChoice = 'coke' | 'tuborg' | null;

interface DrinkSectionProps {
  onDrinkBurst: (color: string) => void;
  reducedMotion: boolean;
}

function TuborgCardArtwork() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 50% 42%, #047857 0%, #064E3B 42%, #022C22 76%, #05110E 100%)',
      }}
    >
      {/* Subtle golden backlight aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-45 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #FACC15 0%, #10B981 50%, transparent 72%)',
        }}
      />

      {/* Decorative condensation speckles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-35">
        {[
          { left: '14%', top: '22%', size: 6 },
          { left: '24%', top: '68%', size: 8 },
          { left: '78%', top: '28%', size: 5 },
          { left: '84%', top: '62%', size: 7 },
          { left: '66%', top: '16%', size: 4 },
          { left: '34%', top: '18%', size: 5 },
          { left: '18%', top: '46%', size: 4 },
          { left: '80%', top: '44%', size: 6 },
        ].map((d, idx) => (
          <span
            key={idx}
            className="absolute rounded-full border border-emerald-100/40 bg-white/25"
            style={{
              left: d.left,
              top: d.top,
              width: `${d.size}px`,
              height: `${d.size}px`,
            }}
          />
        ))}
      </div>

      {/* Stylized Tuborg Green Can + Frothy Pint Composition */}
      <div className="relative z-10 flex items-end justify-center gap-4 transition-transform duration-500 ease-out group-hover:scale-105">
        {/* Chilled Green Tuborg Can */}
        <div
          className="relative flex h-44 w-24 flex-col items-center justify-between overflow-hidden rounded-xl border border-emerald-200/40 px-2 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
          style={{
            background:
              'linear-gradient(100deg, #064E3B 0%, #059669 26%, #10B981 48%, #047857 76%, #022C22 100%)',
          }}
        >
          {/* Can top silver rim */}
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 left-0 h-2.5 bg-gradient-to-b from-slate-100 via-slate-300 to-slate-500"
          />
          {/* Gloss reflection streak */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 bottom-2 left-2.5 w-3 rounded-full bg-gradient-to-b from-white/35 via-white/10 to-transparent"
          />

          <div className="relative mt-2 text-center">
            <p className="text-[7px] font-bold tracking-[0.22em] text-amber-300 uppercase">
              Copenhagen
            </p>
            <div className="mt-1 rounded-sm border border-amber-300/70 bg-[#022C22]/85 px-1.5 py-0.5">
              <span className="font-display text-[10px] font-extrabold tracking-[0.14em] text-white">
                TUBORG
              </span>
            </div>
          </div>

          <div className="relative flex flex-col items-center text-center">
            <div className="h-8 w-8 rounded-full border-2 border-amber-300/80 bg-[#065F46]/90 flex items-center justify-center shadow-inner">
              <span className="font-display text-[11px] font-black text-amber-300">T</span>
            </div>
            <p className="mt-1.5 text-[7px] font-bold tracking-[0.18em] text-emerald-100/90 uppercase">
              Green · Cold
            </p>
          </div>

          <p className="relative text-[7px] font-semibold tracking-[0.16em] text-amber-200/90 uppercase">
            2027 Edition
          </p>

          {/* Can bottom silver rim */}
          <div
            aria-hidden="true"
            className="absolute right-0 bottom-0 left-0 h-2 bg-gradient-to-t from-slate-500 via-slate-300 to-slate-100"
          />
        </div>

        {/* Frothy Golden Pint Glass */}
        <div className="relative h-36 w-20 overflow-hidden rounded-t-sm rounded-b-2xl border-2 border-white/40 bg-white/10 shadow-[0_18px_40px_rgba(0,0,0,0.6)] backdrop-blur-[2px]">
          {/* Creamy Foam Head */}
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 left-0 z-10 h-8 bg-gradient-to-b from-white via-[#FFFBEB] to-[#FEF3C7] shadow-sm"
          />
          {/* Golden Lager */}
          <div
            aria-hidden="true"
            className="absolute right-0 bottom-0 left-0 top-6"
            style={{
              background:
                'linear-gradient(180deg, #FDE047 0%, #F59E0B 45%, #B45309 100%)',
            }}
          />
          {/* Glass Shine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-2 z-20 w-2 bg-gradient-to-b from-white/55 via-white/15 to-transparent"
          />
          {/* Tiny Bubbles */}
          {[
            { left: '28%', bottom: '18%', size: 4 },
            { left: '54%', bottom: '36%', size: 5 },
            { left: '70%', bottom: '58%', size: 3.5 },
            { left: '38%', bottom: '68%', size: 4 },
          ].map((b, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="absolute z-10 rounded-full bg-white/75"
              style={{ left: b.left, bottom: b.bottom, width: `${b.size}px`, height: `${b.size}px` }}
            />
          ))}
        </div>
      </div>

      {/* Bottom dark vignette for clean legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#061812] via-transparent to-black/20"
      />
    </div>
  );
}

export function DrinkSection({ onDrinkBurst, reducedMotion }: DrinkSectionProps) {
  const [selected, setSelected] = useState<DrinkChoice>(null);
  const [pourKey, setPourKey] = useState(0);

  const bubbles = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: 8 + ((i * 31) % 84),
        size: 3.5 + (i % 5) * 1.9,
        delay: (i % 9) * 0.18,
        duration: 1.5 + (i % 4) * 0.4,
        drift: i % 2 === 0 ? 10 : -10,
      })),
    []
  );

  const chooseDrink = (choice: DrinkChoice) => {
    setSelected(choice);
    setPourKey((k) => k + 1);
    onDrinkBurst(choice === 'coke' ? '#F97316' : '#10B981');
  };

  const isCoke = selected === 'coke';

  return (
    <section
      id="drinks"
      className="relative z-20 mx-auto max-w-6xl scroll-mt-20 px-5 py-24 sm:px-8 sm:py-28"
    >
      {/* Ambient section backdrop glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[560px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-28"
        style={{
          background:
            selected === 'tuborg'
              ? 'radial-gradient(ellipse at center, rgba(16,185,129,0.7) 0%, rgba(250,204,21,0.28) 38%, transparent 72%)'
              : selected === 'coke'
                ? 'radial-gradient(ellipse at center, rgba(249,115,22,0.7) 0%, rgba(239,68,68,0.28) 38%, transparent 72%)'
                : 'radial-gradient(ellipse at center, rgba(139,92,246,0.58) 0%, rgba(16,185,129,0.24) 40%, transparent 72%)',
          transition: 'background 500ms ease',
        }}
      />

      <div className="mb-12 text-center">
        <p className="mb-2 text-xs font-semibold tracking-[0.22em] text-emerald-300 uppercase">
          Official Coping Mechanism
        </p>
        <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.06] font-extrabold tracking-tight text-white">
          WHAT’S YOUR 2027 DRINK?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-slate-300">
          Pick your poison below. No judgement — well, actually a little judgement depending on how many rounds we’re on.
        </p>
      </div>

      {/* Choice Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Coke Choice */}
        <motion.button
          type="button"
          onClick={() => chooseDrink('coke')}
          whileHover={reducedMotion ? undefined : { y: -4 }}
          whileTap={reducedMotion ? undefined : { scale: 0.985 }}
          aria-pressed={selected === 'coke'}
          className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border text-left transition-colors duration-200 ${
            selected === 'coke'
              ? 'border-amber-400/70 bg-[#1a0d12]/88 shadow-[0_22px_60px_-18px_rgba(249,115,22,0.5)]'
              : 'border-white/12 bg-[#110d22]/75 hover:border-amber-400/40'
          }`}
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <img
              src={COKE_IMAGE}
              alt="Ice-cold dark cola splashing dramatically into a faceted crystal glass"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#140a0e] via-black/25 to-transparent"
            />
            <span className="absolute top-4 left-4 text-3xl" aria-hidden="true">🥤</span>
          </div>

          <div className="flex flex-1 flex-col justify-between p-6">
            <div>
              <h3 className="font-display text-2xl font-extrabold text-white">Coke</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                For the designated driver, the fake innocent one, or whoever still has to explain everything tomorrow morning.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between text-xs font-semibold">
              <span className="text-amber-300">
                {selected === 'coke' ? 'Currently poured' : 'Tap to pour'}
              </span>
              <span className="text-slate-400">Ice cold · Aggressive fizz</span>
            </div>
          </div>
        </motion.button>

        {/* Tuborg Beer Choice */}
        <motion.button
          type="button"
          onClick={() => chooseDrink('tuborg')}
          whileHover={reducedMotion ? undefined : { y: -4 }}
          whileTap={reducedMotion ? undefined : { scale: 0.985 }}
          aria-pressed={selected === 'tuborg'}
          className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border text-left transition-colors duration-200 ${
            selected === 'tuborg'
              ? 'border-emerald-400/75 bg-[#071c15]/92 shadow-[0_22px_60px_-18px_rgba(16,185,129,0.52)]'
              : 'border-white/12 bg-[#110d22]/75 hover:border-emerald-400/45'
          }`}
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <TuborgCardArtwork />
            <span className="absolute top-4 left-4 text-3xl" aria-hidden="true">🍺</span>
          </div>

          <div className="flex flex-1 flex-col justify-between p-6">
            <div>
              <h3 className="font-display text-2xl font-extrabold text-white">
                Beer (Tuborg)
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                Cold green can, golden courage, and the official sponsor of 2:14 AM texts you will immediately deny sending.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between text-xs font-semibold">
              <span className="text-emerald-300">
                {selected === 'tuborg' ? 'Currently poured' : 'Tap to pour'}
              </span>
              <span className="text-slate-400">Chilled · Thick foam</span>
            </div>
          </div>
        </motion.button>
      </div>

      {/* Animated Pouring Stage */}
      <AnimatePresence mode="wait">
        {selected && (
          <motion.div
            key={`${selected}-${pourKey}`}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface mt-8 overflow-hidden rounded-3xl p-7 sm:p-10"
          >
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              {/* Live Animated Glass */}
              <div className="relative flex items-end justify-center md:col-span-5">
                <div className="relative flex h-76 w-52 items-end justify-center">
                  {/* Pouring Stream */}
                  {!reducedMotion && (
                    <div
                      aria-hidden="true"
                      className="absolute top-0 left-1/2 z-10 h-56 w-3.5 -translate-x-1/2 rounded-full"
                      style={{
                        background: isCoke
                          ? 'linear-gradient(180deg, #7C2D12 0%, #451A03 55%, #D97706 100%)'
                          : 'linear-gradient(180deg, #FDE047 0%, #F59E0B 52%, #B45309 100%)',
                        animation: 'pourStream 1.5s cubic-bezier(0.22, 1, 0.36, 1) forwards',
                        boxShadow: isCoke
                          ? '0 0 18px rgba(249,115,22,0.5)'
                          : '0 0 22px rgba(250,204,21,0.65)',
                      }}
                    />
                  )}

                  {/* Tall Glass Shell */}
                  <div
                    className={`relative w-36 overflow-hidden border-2 border-white/35 bg-white/5 shadow-[inset_0_0_24px_rgba(255,255,255,0.12)] backdrop-blur-sm ${
                      isCoke ? 'h-52 rounded-t-md rounded-b-3xl' : 'h-60 rounded-t-sm rounded-b-2xl'
                    }`}
                  >
                    {/* Filling Liquid */}
                    <motion.div
                      initial={reducedMotion ? { height: '86%' } : { height: '0%' }}
                      animate={{ height: isCoke ? '82%' : '88%' }}
                      transition={{ duration: 1.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute right-0 bottom-0 left-0 overflow-hidden"
                      style={{
                        background: isCoke
                          ? 'linear-gradient(180deg, #9A3412 0%, #451A03 42%, #1C0A04 100%)'
                          : 'linear-gradient(180deg, #FACC15 0%, #F59E0B 40%, #D97706 78%, #92400E 100%)',
                      }}
                    >
                      {/* Fizzy Foam Head (Extra thick creamy head for Tuborg) */}
                      <motion.div
                        aria-hidden="true"
                        initial={reducedMotion ? { height: isCoke ? 12 : 34 } : { height: 0 }}
                        animate={{ height: isCoke ? 12 : 36 }}
                        transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        className="relative w-full"
                        style={{
                          background: isCoke
                            ? 'linear-gradient(90deg, rgba(254,215,170,0.85), rgba(255,255,255,0.9), rgba(251,146,60,0.75))'
                            : 'linear-gradient(180deg, #FFFFFF 0%, #FFFBEB 65%, #FDE68A 100%)',
                          boxShadow: isCoke ? undefined : '0 4px 12px rgba(255,251,235,0.45)',
                        }}
                      >
                        {!isCoke && (
                          <div className="flex w-full justify-around px-1 pt-2 opacity-40">
                            <span className="h-2 w-2 rounded-full bg-amber-300" />
                            <span className="h-1.5 w-1.5 rounded-full bg-amber-200" />
                            <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                            <span className="h-1.5 w-1.5 rounded-full bg-amber-200" />
                          </div>
                        )}
                      </motion.div>

                      {/* Ice Cubes only for Coke */}
                      {isCoke &&
                        [0, 1, 2].map((cube) => (
                          <div
                            key={cube}
                            aria-hidden="true"
                            className="absolute rounded-md border border-white/45 bg-white/22 backdrop-blur-[2px]"
                            style={{
                              width: cube === 1 ? '34px' : '28px',
                              height: cube === 1 ? '34px' : '28px',
                              left: cube === 0 ? '14px' : cube === 1 ? '50px' : '90px',
                              top: cube === 0 ? '20px' : cube === 1 ? '44px' : '24px',
                              transform: `rotate(${cube === 0 ? -14 : cube === 1 ? 18 : -8}deg)`,
                              animation: reducedMotion
                                ? undefined
                                : `iceDrop 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.45 + cube * 0.16}s both`,
                            }}
                          />
                        ))}

                      {/* Dense Rising Carbonation Bubbles */}
                      {!reducedMotion &&
                        bubbles.map((b) => (
                          <span
                            key={b.id}
                            aria-hidden="true"
                            className="absolute bottom-0 rounded-full bg-white/80"
                            style={
                              {
                                left: `${b.left}%`,
                                width: `${b.size}px`,
                                height: `${b.size}px`,
                                '--drift': `${b.drift}px`,
                                animation: `bubbleRise ${b.duration}s ease-in ${b.delay}s infinite`,
                              } as React.CSSProperties
                            }
                          />
                        ))}
                    </motion.div>

                    {/* Subtle Tuborg label mark on pint */}
                    {!isCoke && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-[56%] left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-sm border border-emerald-900/30 bg-emerald-950/65 px-2.5 py-0.5 backdrop-blur-[1px]"
                      >
                        <span className="font-display text-[10px] font-extrabold tracking-[0.18em] text-amber-300">
                          TUBORG
                        </span>
                      </div>
                    )}

                    {/* Glass Vertical Reflection Highlight */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 bottom-0 left-3 w-3 bg-gradient-to-b from-white/40 via-white/10 to-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Pour Outcome Copy */}
              <div className="text-center md:col-span-7 md:text-left">
                <p
                  className="text-xs font-semibold tracking-[0.22em] uppercase"
                  style={{ color: isCoke ? '#FDBA74' : '#6EE7B7' }}
                >
                  {isCoke ? 'Coke Selected' : 'Tuborg Beer Selected'}
                </p>

                <h3 className="font-display mt-3 text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.1] font-extrabold tracking-tight text-white">
                  {isCoke
                    ? 'Fuel for another year of questionable decisions!'
                    : 'Liquid courage for promises you’ll break by Jan 3rd!'}
                </h3>

                <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-300">
                  {isCoke
                    ? 'Zero alcohol, 100% still somehow getting blamed for whatever happens after midnight. Stay hydrated, screenshot everything.'
                    : 'Ice-cold Tuborg poured with zero hesitation. Side effects include sudden life advice, tragic bowling scores, and texting people you specifically swore off in November.'}
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                  <button
                    type="button"
                    onClick={() => chooseDrink(selected)}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold text-slate-950 transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
                    style={{
                      background: isCoke
                        ? 'linear-gradient(120deg, #FACC15, #F97316)'
                        : 'linear-gradient(120deg, #6EE7B7, #10B981, #FACC15)',
                    }}
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Pour Another</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => chooseDrink(isCoke ? 'tuborg' : 'coke')}
                    className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/12"
                  >
                    Switch to {isCoke ? 'Tuborg Beer' : 'Coke'}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="mt-6 text-center text-xs text-slate-500">
        Disclaimer: Drink responsibly. Or at least assign someone sober enough to delete the blurry stories.
      </p>
    </section>
  );
}
