import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowBigDown, ArrowBigUp, MessageSquare } from 'lucide-react';
import { DARK_HUMOUR_LINES } from '../data/crashers';

interface DarkHumourSectionProps {
  reducedMotion: boolean;
}

export function DarkHumourSection({ reducedMotion }: DarkHumourSectionProps) {
  const [votes, setVotes] = useState<Record<string, 'up' | 'down' | null>>({});

  const toggleVote = (id: string, dir: 'up' | 'down') => {
    setVotes((prev) => ({ ...prev, [id]: prev[id] === dir ? null : dir }));
  };

  return (
    <section
      id="humour"
      className="relative z-20 mx-auto max-w-6xl scroll-mt-20 px-5 py-24 sm:px-8 sm:py-28"
    >
      {/* Header */}
      <div className="mb-14 max-w-3xl">
        <p className="mb-2 text-xs font-semibold tracking-[0.22em] text-cyan-300 uppercase">
          Late-Night Thread
        </p>
        <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.06] font-extrabold tracking-tight text-white">
          ANOTHER YEAR, ANOTHER UNSUCCESSFUL SUCCESS STORY.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-300">
          Equal-opportunity emotional damage, zero self-awareness, and the exact vibe of laughing at your own life collapse at 3:17 AM.
        </p>
      </div>

      {/* Reddit-Inspired Animated Humour Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {DARK_HUMOUR_LINES.map((item, idx) => {
          const vote = votes[item.id] ?? null;
          const motionVariant =
            idx % 3 === 0
              ? { x: -24, y: 24, rotate: -1.6 }
              : idx % 3 === 1
                ? { x: 0, y: 34, rotate: 0 }
                : { x: 24, y: 24, rotate: 1.6 };

          return (
            <motion.article
              key={item.id}
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, x: motionVariant.x, y: motionVariant.y, rotate: motionVariant.rotate }
              }
              whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.58, delay: (idx % 2) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={reducedMotion ? undefined : { y: -4, scale: 1.01 }}
              className="glass-surface group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 transition-shadow duration-200 sm:p-7"
            >
              {/* Soft corner accent glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full opacity-20 blur-3xl transition-opacity duration-300 group-hover:opacity-45"
                style={{ backgroundColor: item.accent }}
              />

              <div className="relative z-10">
                <div className="mb-3 flex items-center gap-2 text-xs text-slate-400">
                  <span className="font-semibold" style={{ color: item.accent }}>
                    {item.subreddit}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Posted just now</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">2027</span>
                </div>

                <h3 className="font-display text-xl leading-snug font-bold tracking-tight text-white sm:text-2xl">
                  “{item.headline}”
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {item.subline}
                </p>
              </div>

              {/* Interactive Reddit-style Upvote Footer */}
              <div className="relative z-10 mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <div className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-black/35 px-1.5 py-1">
                  <button
                    type="button"
                    onClick={() => toggleVote(item.id, 'up')}
                    aria-label="Upvote post"
                    aria-pressed={vote === 'up'}
                    className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors ${
                      vote === 'up'
                        ? 'bg-orange-500/25 text-orange-400'
                        : 'text-slate-300 hover:bg-white/10 hover:text-orange-300'
                    }`}
                  >
                    <ArrowBigUp className="h-5 w-5" />
                  </button>
                  <span className="min-w-12 text-center font-mono text-xs font-semibold text-slate-200 tabular-nums">
                    {vote === 'up' ? '↑ ' : vote === 'down' ? '↓ ' : ''}
                    {item.upvotes}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleVote(item.id, 'down')}
                    aria-label="Downvote post"
                    aria-pressed={vote === 'down'}
                    className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors ${
                      vote === 'down'
                        ? 'bg-indigo-500/25 text-indigo-300'
                        : 'text-slate-300 hover:bg-white/10 hover:text-indigo-300'
                    }`}
                  >
                    <ArrowBigDown className="h-5 w-5" />
                  </button>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                  <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Too real</span>
                </span>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
