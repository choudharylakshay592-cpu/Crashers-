import { useState } from 'react';
import { Accessibility, Contrast, Sparkles, X, ZapOff } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface AccessibilityPanelProps {
  reducedMotion: boolean;
  highContrast: boolean;
  particlesPaused: boolean;
  onToggleReducedMotion: () => void;
  onToggleHighContrast: () => void;
  onToggleParticles: () => void;
}

export function AccessibilityPanel({
  reducedMotion,
  highContrast,
  particlesPaused,
  onToggleReducedMotion,
  onToggleHighContrast,
  onToggleParticles,
}: AccessibilityPanelProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed right-4 bottom-4 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface mb-3 w-72 rounded-2xl p-4 shadow-2xl"
            role="dialog"
            aria-label="Display and motion options"
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-white">Comfort Settings</h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close settings"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={onToggleReducedMotion}
                aria-pressed={reducedMotion}
                className={`flex min-h-11 w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                  reducedMotion
                    ? 'border-amber-400/60 bg-amber-400/15 text-amber-200'
                    : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <ZapOff className="h-4 w-4 shrink-0" />
                  <span>Reduced Motion</span>
                </span>
                <span className="font-mono text-[11px]">{reducedMotion ? 'ON' : 'OFF'}</span>
              </button>

              <button
                type="button"
                onClick={onToggleParticles}
                aria-pressed={particlesPaused}
                className={`flex min-h-11 w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                  particlesPaused
                    ? 'border-cyan-400/60 bg-cyan-400/15 text-cyan-200'
                    : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span>Pause Fireworks</span>
                </span>
                <span className="font-mono text-[11px]">{particlesPaused ? 'ON' : 'OFF'}</span>
              </button>

              <button
                type="button"
                onClick={onToggleHighContrast}
                aria-pressed={highContrast}
                className={`flex min-h-11 w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                  highContrast
                    ? 'border-violet-400/60 bg-violet-400/15 text-violet-200'
                    : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Contrast className="h-4 w-4 shrink-0" />
                  <span>High Contrast</span>
                </span>
                <span className="font-mono text-[11px]">{highContrast ? 'ON' : 'OFF'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        aria-label="Accessibility and motion options"
        aria-expanded={open}
        className="glass-surface inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-slate-100 shadow-lg transition-transform duration-150 hover:scale-105 active:scale-95"
      >
        <Accessibility className="h-5 w-5" />
      </button>
    </div>
  );
}
