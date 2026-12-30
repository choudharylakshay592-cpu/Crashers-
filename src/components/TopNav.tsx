import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';

interface TopNavProps {
  onNavigate: (sectionId: string) => void;
  onReplayIntro: () => void;
}

const NAV_ITEMS = [
  { id: 'members', label: 'Members' },
  { id: 'memories', label: 'Memories' },
  { id: 'drinks', label: 'Drinks' },
  { id: 'humour', label: 'Humour' },
  { id: 'finale', label: 'Finale' },
];

export function TopNav({ onNavigate, onReplayIntro }: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const handleLink = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#070510]/82 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single text brand wordmark */}
        <button
          type="button"
          onClick={onReplayIntro}
          className="font-display cursor-pointer text-lg font-extrabold tracking-tight text-white transition-opacity hover:opacity-85 whitespace-nowrap shrink-0"
        >
          CRASHERS
        </button>

        {/* Zone 2: Clean single-line nav links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLink(item.id)}
              className="cursor-pointer text-sm font-medium text-slate-300 transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLink('surprise')}
            className="hidden cursor-pointer rounded-lg px-4 py-2 text-xs font-bold text-slate-950 transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97] md:inline-flex whitespace-nowrap shrink-0"
            style={{
              background: 'linear-gradient(120deg, #FACC15 0%, #F97316 55%, #EC4899 100%)',
            }}
          >
            Fair Warning
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-slate-200 transition-colors hover:bg-white/10 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/10 bg-[#090716]/95 px-5 md:hidden"
          >
            <div className="flex flex-col gap-1 py-4">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLink(item.id)}
                  className="flex min-h-11 w-full cursor-pointer items-center rounded-lg px-3 text-left text-base font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleLink('surprise')}
                className="mt-2 flex min-h-11 w-full cursor-pointer items-center justify-center rounded-lg text-sm font-bold text-slate-950"
                style={{
                  background: 'linear-gradient(120deg, #FACC15 0%, #F97316 55%, #EC4899 100%)',
                }}
              >
                Fair Warning
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      {/* Silky 120 FPS Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none h-[2px] w-full origin-left"
        style={{
          scaleX,
          willChange: 'transform',
          background:
            'linear-gradient(90deg, #8B5CF6 0%, #3B82F6 28%, #EC4899 58%, #F97316 82%, #FDE047 100%)',
        }}
      />
    </header>
  );
}
