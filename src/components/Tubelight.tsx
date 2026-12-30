import { useState } from 'react';

interface TubelightProps {
  reducedMotion: boolean;
  tone?: 'cool' | 'danger';
  className?: string;
}

export function Tubelight({ reducedMotion, tone = 'cool', className = '' }: TubelightProps) {
  const [buzzKey, setBuzzKey] = useState(0);

  const glowColor =
    tone === 'danger' ? 'rgba(255, 110, 96, 0.42)' : 'rgba(220, 244, 255, 0.46)';
  const tubeBg =
    tone === 'danger'
      ? 'linear-gradient(180deg, #ffe4e1 0%, #ffffff 38%, #ffd1c7 76%, #e0988f 100%)'
      : 'linear-gradient(180deg, #e2f5ff 0%, #ffffff 38%, #d7f1ff 76%, #9ec3d8 100%)';
  const beamBg =
    tone === 'danger'
      ? 'linear-gradient(180deg, rgba(255,100,82,0.22) 0%, rgba(239,68,68,0.08) 45%, transparent 100%)'
      : 'linear-gradient(180deg, rgba(224,244,255,0.22) 0%, rgba(148,210,255,0.06) 45%, transparent 100%)';

  return (
    <div
      className={`relative mx-auto flex w-full max-w-2xl flex-col items-center select-none ${className}`}
    >
      {/* Overhead Mount Wires / Brackets */}
      <div className="flex w-[64%] justify-between px-4" aria-hidden="true">
        <span className="h-5 w-[2px] bg-gradient-to-b from-slate-600/30 to-slate-400/70" />
        <span className="h-5 w-[2px] bg-gradient-to-b from-slate-600/30 to-slate-400/70" />
      </div>

      {/* Physical Fluorescent Tubelight Fixture (click to "tap" the tube and re-flicker) */}
      <button
        type="button"
        onClick={() => setBuzzKey((k) => k + 1)}
        title="Tap the tubelight"
        aria-label="Flickering fluorescent tubelight"
        className="group relative flex w-full cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
      >
        {/* Brushed aluminum batten housing */}
        <div
          aria-hidden="true"
          className="h-2.5 w-[92%] rounded-t-sm border-x border-t border-slate-500/50 bg-gradient-to-b from-slate-600 via-slate-700 to-slate-900 shadow-[0_2px_8px_rgba(0,0,0,0.85)]"
        />

        {/* Glass tube + end caps */}
        <div
          key={buzzKey}
          className={`relative flex h-5 w-full items-center ${
            reducedMotion ? '' : buzzKey > 0 ? 'tubelight-reignite' : 'tubelight-flicker'
          }`}
        >
          {/* Left socket end-cap */}
          <span
            aria-hidden="true"
            className="relative z-10 h-6 w-5 shrink-0 rounded-l-sm border border-slate-500/60 bg-gradient-to-b from-slate-300 via-slate-500 to-slate-700 shadow-inner"
          />

          {/* Lit phosphor glass tube */}
          <span
            aria-hidden="true"
            className="relative h-3.5 flex-1 rounded-[2px]"
            style={{
              background: tubeBg,
              boxShadow: `0 0 12px 2px #ffffff, 0 0 28px 6px ${glowColor}, 0 0 64px 12px ${glowColor}`,
            }}
          >
            {/* Dark worn filament rings at both ends (classic tube detail) */}
            <span className="absolute top-0 bottom-0 left-0 w-4 bg-gradient-to-r from-slate-900/55 via-slate-700/20 to-transparent" />
            <span className="absolute top-0 right-0 bottom-0 w-4 bg-gradient-to-l from-slate-900/55 via-slate-700/20 to-transparent" />
            {/* Specular glass reflection streak */}
            <span className="absolute top-[2px] right-4 left-4 h-[2px] rounded-full bg-white/95" />
          </span>

          {/* Right socket end-cap */}
          <span
            aria-hidden="true"
            className="relative z-10 h-6 w-5 shrink-0 rounded-r-sm border border-slate-500/60 bg-gradient-to-b from-slate-300 via-slate-500 to-slate-700 shadow-inner"
          />

          {/* Downward volumetric phosphor wash */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-full -right-6 -left-6 -z-10 h-44"
            style={{
              background: beamBg,
              clipPath: 'polygon(6% 0%, 94% 0%, 100% 100%, 0% 100%)',
            }}
          />
        </div>
      </button>
    </div>
  );
}
