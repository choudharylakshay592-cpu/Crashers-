import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useTransform } from 'framer-motion';
import {
  DEFAULT_MEMBERS,
  FLOATING_EMOJIS,
  STORAGE_KEY,
  type ChaosOutcome,
  type CrasherMember,
} from './data/crashers';
import { PartyCanvas, type CanvasMode, type PartyCanvasHandle } from './components/PartyCanvas';
import { LoadingScreen } from './components/LoadingScreen';
import { CursorAura } from './components/CursorAura';
import { OpeningScreen } from './components/OpeningScreen';
import { TopNav } from './components/TopNav';
import { MembersSection } from './components/MembersSection';
import { MemberDetailPage } from './components/MemberDetailPage';
import { MemoriesGallery } from './components/MemoriesGallery';
import { GalaxyPhotoReveal } from './components/GalaxyPhotoReveal';
import { DrinkSection } from './components/DrinkSection';
import { DarkHumourSection } from './components/DarkHumourSection';
import { SurpriseSection } from './components/SurpriseSection';
import { FinalScreen } from './components/FinalScreen';
import { AccessibilityPanel } from './components/AccessibilityPanel';
import { CheersBurstOverlay } from './components/CheersBurstOverlay';
import { MusicPlayer } from './components/MusicPlayer';
import { NewYearCountdown } from './components/NewYearCountdown';

function loadSavedMembers(): CrasherMember[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_MEMBERS;
    const parsed = JSON.parse(raw) as Partial<CrasherMember>[];
    if (!Array.isArray(parsed)) return DEFAULT_MEMBERS;
    return DEFAULT_MEMBERS.map((base) => {
      const override = parsed.find((p) => p.id === base.id);
      if (!override) return base;
      return {
        ...base,
        tagline: typeof override.tagline === 'string' ? override.tagline : base.tagline,
        message: typeof override.message === 'string' ? override.message : base.message,
        roast: typeof override.roast === 'string' ? override.roast : base.roast,
        resolution2027:
          typeof override.resolution2027 === 'string'
            ? override.resolution2027
            : base.resolution2027,
        photoUrl:
          typeof override.photoUrl === 'string' || override.photoUrl === null
            ? override.photoUrl
            : base.photoUrl,
      };
    });
  } catch {
    return DEFAULT_MEMBERS;
  }
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [entered, setEntered] = useState(false);
  const [members, setMembers] = useState<CrasherMember[]>(() => loadSavedMembers());
  const [activeMemberId, setActiveMemberId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Accessibility states
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [highContrast, setHighContrast] = useState(false);
  const [particlesPaused, setParticlesPaused] = useState(false);
  const [clinkSoundEnabled, setClinkSoundEnabled] = useState(true);

  // Temporary chaos overlays
  const [shaking, setShaking] = useState(false);
  const [disco, setDisco] = useState(false);
  const [showMatrix, setShowMatrix] = useState(false);
  const [showEmojiRain, setShowEmojiRain] = useState(false);
  const [gravityFlip, setGravityFlip] = useState(false);
  const [canvasMode, setCanvasMode] = useState<CanvasMode>('celebration');

  const canvasRef = useRef<PartyCanvasHandle | null>(null);
  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const parallaxRotate = useTransform(scrollYProgress, [0, 1], [0, 14]);

  const showToast = useCallback((text: string) => {
    setToast(text);
    window.setTimeout(() => setToast(null), 2600);
  }, []);

  // Sync member customisations to localStorage
  useEffect(() => {
    try {
      const compact = members.map(({ id, tagline, message, roast, resolution2027, photoUrl }) => ({
        id,
        tagline,
        message,
        roast,
        resolution2027,
        photoUrl,
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
    } catch {
      showToast('Storage full — use Export JSON to back up edits.');
    }
  }, [members, showToast]);

  // Switch canvas mode subtly between intro and main scrolling experience
  useEffect(() => {
    if (particlesPaused || reducedMotion) {
      setCanvasMode('calm');
    } else if (!entered) {
      setCanvasMode('celebration');
    } else {
      setCanvasMode('ambient');
    }
  }, [entered, particlesPaused, reducedMotion]);

  const activeMemberIndex = activeMemberId
    ? members.findIndex((m) => m.id === activeMemberId)
    : -1;
  const activeMember = activeMemberIndex >= 0 ? members[activeMemberIndex] : null;

  const handleEnterExperience = () => {
    setEntered(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
    canvasRef.current?.triggerBarrage(6);
  };

  const handleReplay = () => {
    setEntered(false);
    setActiveMemberId(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
    canvasRef.current?.triggerBarrage(7);
  };

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const handleUpdateMember = (updated: CrasherMember) => {
    setMembers((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
  };

  const handleExportConfig = () => {
    const payload = JSON.stringify(
      members.map(({ id, name, tagline, message, roast, resolution2027, photoUrl }) => ({
        id,
        name,
        tagline,
        message,
        roast,
        resolution2027,
        photoUrl,
      })),
      null,
      2
    );
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'crashers-2027-data.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported crashers-2027-data.json');
  };

  const handleImportConfig = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<CrasherMember>[];
        if (!Array.isArray(parsed)) throw new Error('Invalid format');
        setMembers((prev) =>
          prev.map((base) => {
            const match = parsed.find((item) => item.id === base.id);
            if (!match) return base;
            return {
              ...base,
              tagline: typeof match.tagline === 'string' ? match.tagline : base.tagline,
              message: typeof match.message === 'string' ? match.message : base.message,
              roast: typeof match.roast === 'string' ? match.roast : base.roast,
              resolution2027:
                typeof match.resolution2027 === 'string'
                  ? match.resolution2027
                  : base.resolution2027,
              photoUrl:
                typeof match.photoUrl === 'string' || match.photoUrl === null
                  ? match.photoUrl
                  : base.photoUrl,
            };
          })
        );
        showToast('Imported custom messages & photos!');
      } catch {
        showToast('Invalid JSON file. Please pick an exported config.');
      }
    };
    reader.readAsText(file);
  };

  const handleResetDefaults = () => {
    setMembers(DEFAULT_MEMBERS);
    localStorage.removeItem(STORAGE_KEY);
    showToast('Reset to original Crashers messages.');
  };

  const handleChaosEffect = (outcome: ChaosOutcome) => {
    if (outcome.effect === 'confetti_storm') {
      canvasRef.current?.confettiBurst(0.25, 0.35, 95);
      canvasRef.current?.confettiBurst(0.75, 0.35, 95);
      canvasRef.current?.launchFirework(0.5, 0.2, outcome.color);
    } else if (outcome.effect === 'firework_barrage') {
      canvasRef.current?.triggerBarrage(9);
      setCanvasMode('intense');
      window.setTimeout(() => setCanvasMode(entered ? 'ambient' : 'celebration'), 3600);
    } else if (outcome.effect === 'screen_shake' && !reducedMotion) {
      setShaking(true);
      canvasRef.current?.confettiBurst(0.5, 0.5, 65);
      window.setTimeout(() => setShaking(false), 700);
    } else if (outcome.effect === 'disco_party' && !reducedMotion) {
      setDisco(true);
      canvasRef.current?.triggerBarrage(5);
      window.setTimeout(() => setDisco(false), 3800);
    } else if (outcome.effect === 'matrix_2027' && !reducedMotion) {
      setShowMatrix(true);
      window.setTimeout(() => setShowMatrix(false), 3400);
    } else if (outcome.effect === 'emoji_avalanche' && !reducedMotion) {
      setShowEmojiRain(true);
      window.setTimeout(() => setShowEmojiRain(false), 3400);
    } else if (outcome.effect === 'gravity_flip' && !reducedMotion) {
      setGravityFlip(true);
      window.setTimeout(() => setGravityFlip(false), 1800);
    } else {
      canvasRef.current?.launchFirework(0.32, 0.28, outcome.color);
      canvasRef.current?.launchFirework(0.68, 0.24, '#FACC15');
      canvasRef.current?.confettiBurst(0.5, 0.45, 70);
    }
  };

  const handleSupernova = useCallback(() => {
    canvasRef.current?.launchFirework(0.28, 0.24, '#EC4899');
    canvasRef.current?.launchFirework(0.72, 0.22, '#FFD166');
    canvasRef.current?.confettiBurst(0.5, 0.42, 42);
  }, []);

  const handleMidnight = useCallback(() => {
    canvasRef.current?.triggerBarrage(10);
  }, []);

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div
        className={`relative min-h-svh w-full overflow-x-clip bg-[#070510] text-slate-100 ${
          reducedMotion ? 'reduced-motion' : ''
        } ${highContrast ? 'high-contrast' : ''} ${shaking ? 'chaos-shake' : ''} ${
          disco ? 'disco-mode' : ''
        }`}
        style={{
          transform: gravityFlip ? 'rotate(180deg)' : undefined,
          transition: gravityFlip
            ? 'transform 650ms cubic-bezier(0.34, 1.56, 0.64, 1)'
            : 'transform 550ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* High-FPS Canvas Fireworks, Confetti & Sparkles */}
        <PartyCanvas
          ref={canvasRef}
          mode={canvasMode}
          reducedMotion={reducedMotion || particlesPaused}
        />

        {/* Desktop Cursor Chromatic Aura */}
        <CursorAura disabled={reducedMotion} />

        {/* Parallax Ambient Orbs Behind Main Page */}
        {entered && !reducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ y: parallaxY, rotate: parallaxRotate }}
            className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
          >
            <div
              className="absolute -top-24 -left-32 h-[640px] w-[640px] rounded-full opacity-22"
              style={{
                background: 'radial-gradient(circle, rgba(139,92,246,0.9) 0%, rgba(139,92,246,0.28) 38%, transparent 70%)',
                willChange: 'transform',
              }}
            />
            <div
              className="absolute top-[38%] -right-32 h-[620px] w-[620px] rounded-full opacity-20"
              style={{
                background: 'radial-gradient(circle, rgba(236,72,153,0.9) 0%, rgba(236,72,153,0.26) 38%, transparent 70%)',
                willChange: 'transform',
              }}
            />
            <div
              className="absolute bottom-[-80px] left-[28%] h-[580px] w-[580px] rounded-full opacity-18"
              style={{
                background: 'radial-gradient(circle, rgba(37,99,235,0.9) 0%, rgba(37,99,235,0.24) 38%, transparent 70%)',
                willChange: 'transform',
              }}
            />
          </motion.div>
        )}

        {/* Loading Screen */}
        <AnimatePresence>
          {loading && (
            <LoadingScreen
              onComplete={() => setLoading(false)}
              reducedMotion={reducedMotion}
            />
          )}
        </AnimatePresence>

        {/* Opening Screen vs Main Experience */}
        <AnimatePresence mode="wait">
          {!loading && !entered && (
            <OpeningScreen
              key="opening"
              onEnter={handleEnterExperience}
              onTriggerBurst={() => canvasRef.current?.triggerBarrage(4)}
              reducedMotion={reducedMotion}
            />
          )}

          {!loading && entered && (
            <motion.div
              key="main"
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-20"
            >
              <TopNav onNavigate={handleNavigate} onReplayIntro={handleReplay} />

              <main>
                {/* Main Experience Welcoming Strip */}
                <section className="mx-auto max-w-6xl px-5 pt-12 pb-6 text-center sm:px-8 sm:pt-16">
                  <p className="text-xs font-semibold tracking-[0.26em] text-amber-300 uppercase">
                    Welcome to 2027
                  </p>
                  <h1 className="font-display gradient-text-animated mx-auto mt-3 max-w-4xl text-[clamp(2.4rem,6vw,4.9rem)] leading-[1.03] font-extrabold tracking-tight"
                    style={{
                      backgroundImage:
                        'linear-gradient(120deg, #FDE047, #F97316, #EC4899, #8B5CF6, #3B82F6)',
                    }}
                  >
                    Same squad. Louder chaos.
                  </h1>
                  <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                    Hit the Fair Warning below first, scroll through the eight Crashers, inspect all 22 unsealed photos, and pour a Coke or cold Tuborg.
                  </p>
                </section>

                {/* Live Countdown to 2027 Midnight */}
                <NewYearCountdown
                  reducedMotion={reducedMotion}
                  onMidnight={handleMidnight}
                />

                {/* Fair Warning placed high near the top so users don't have to scroll far */}
                <SurpriseSection
                  onTriggerEffect={handleChaosEffect}
                  reducedMotion={reducedMotion}
                />

                {/* 120 FPS Galaxy Explosion → Original Group Photo Reveal */}
                <GalaxyPhotoReveal
                  reducedMotion={reducedMotion}
                  onSupernova={handleSupernova}
                />

                <MembersSection
                  members={members}
                  onSelectMember={(member) => setActiveMemberId(member.id)}
                  onOpenMemories={() => handleNavigate('memories')}
                  onExportConfig={handleExportConfig}
                  onImportConfig={handleImportConfig}
                  onResetDefaults={handleResetDefaults}
                  reducedMotion={reducedMotion}
                />

                <MemoriesGallery reducedMotion={reducedMotion} />

                <DrinkSection
                  onDrinkBurst={(color) => {
                    canvasRef.current?.confettiBurst(0.5, 0.5, 52);
                    canvasRef.current?.launchFirework(0.5, 0.25, color);
                  }}
                  reducedMotion={reducedMotion}
                />

                <DarkHumourSection reducedMotion={reducedMotion} />

                <FinalScreen
                  onFireworks={() => canvasRef.current?.triggerBarrage(8)}
                  onReplay={handleReplay}
                  reducedMotion={reducedMotion}
                />
              </main>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Individual Member Page Modal */}
        <AnimatePresence>
          {activeMember && (
            <MemberDetailPage
              member={activeMember}
              totalMembers={members.length}
              onClose={() => setActiveMemberId(null)}
              onPrev={() => {
                const prevIdx = (activeMemberIndex - 1 + members.length) % members.length;
                setActiveMemberId(members[prevIdx].id);
              }}
              onNext={() => {
                const nextIdx = (activeMemberIndex + 1) % members.length;
                setActiveMemberId(members[nextIdx].id);
              }}
              onSave={handleUpdateMember}
              onCelebrate={(color) => {
                canvasRef.current?.launchFirework(0.28, 0.26, color);
                canvasRef.current?.launchFirework(0.72, 0.24, '#FACC15');
                canvasRef.current?.confettiBurst(0.5, 0.35, 55);
              }}
              reducedMotion={reducedMotion}
            />
          )}
        </AnimatePresence>

        {/* Temporary Chaos Effect: Matrix 2027 Rain */}
        <AnimatePresence>
          {showMatrix && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none fixed inset-0 z-[70] overflow-hidden bg-emerald-950/35"
            >
              {Array.from({ length: 18 }).map((_, i) => (
                <span
                  key={i}
                  className="absolute top-0 font-mono text-sm font-bold text-emerald-400"
                  style={{
                    left: `${(i * 5.8) % 98}%`,
                    writingMode: 'vertical-rl',
                    animation: `matrixRain ${1.6 + (i % 4) * 0.45}s linear ${(i % 5) * 0.12}s forwards`,
                  }}
                >
                  2027 CRASHERS 2027 CHAOS 2027
                </span>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Temporary Chaos Effect: Emoji Avalanche */}
        <AnimatePresence>
          {showEmojiRain && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
            >
              {Array.from({ length: 28 }).map((_, i) => (
                <span
                  key={i}
                  className="absolute top-0 text-3xl sm:text-4xl"
                  style={{
                    left: `${(i * 3.6) % 96}%`,
                    animation: `matrixRain ${1.9 + (i % 5) * 0.35}s ease-in ${(i % 6) * 0.1}s forwards`,
                  }}
                >
                  {FLOATING_EMOJIS[i % FLOATING_EMOJIS.length]}
                </span>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle Action Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="glass-surface fixed bottom-5 left-1/2 z-[80] -translate-x-1/2 rounded-full px-5 py-2.5 text-xs font-medium text-white shadow-xl whitespace-nowrap"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global 120 FPS Clinking Glass Cheers Animation on Every Click / Photo Tap */}
        <CheersBurstOverlay
          reducedMotion={reducedMotion}
          soundEnabled={clinkSoundEnabled}
        />

        {/* Floating Background Party Music Deck (starts on ENTER THE CHAOS) */}
        <MusicPlayer
          autoStartBeat={entered}
          clinkSoundEnabled={clinkSoundEnabled}
          onToggleClinkSound={() => setClinkSoundEnabled((v) => !v)}
        />

        {/* Accessibility & Motion Options */}
        <AccessibilityPanel
          reducedMotion={reducedMotion}
          highContrast={highContrast}
          particlesPaused={particlesPaused}
          onToggleReducedMotion={() => setReducedMotion((v) => !v)}
          onToggleHighContrast={() => setHighContrast((v) => !v)}
          onToggleParticles={() => setParticlesPaused((v) => !v)}
        />
      </div>
    </MotionConfig>
  );
}
