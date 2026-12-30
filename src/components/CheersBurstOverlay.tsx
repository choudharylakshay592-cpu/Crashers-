import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface CheersBurst {
  id: number;
  x: number;
  y: number;
  isPhoto: boolean;
}

interface CheersBurstOverlayProps {
  reducedMotion: boolean;
  soundEnabled: boolean;
}

let sharedAudioCtx: AudioContext | null = null;

function playGlassClink() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
    if (sharedAudioCtx.state === 'suspended') {
      void sharedAudioCtx.resume();
    }

    const now = sharedAudioCtx.currentTime;
    // Two slightly detuned crystalline sine harmonics mimic a real glass clink
    const freqs = [2480, 3720, 4980];
    freqs.forEach((freq, idx) => {
      if (!sharedAudioCtx) return;
      const osc = sharedAudioCtx.createOscillator();
      const gain = sharedAudioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.992, now + 0.24);

      const peak = idx === 0 ? 0.08 : idx === 1 ? 0.045 : 0.025;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22 - idx * 0.04);

      osc.connect(gain);
      gain.connect(sharedAudioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.26);
    });
  } catch {
    // Ignore autoplay or restricted Web Audio environments
  }
}

function PintGlassSvg({ flip = false, idSuffix }: { flip?: boolean; idSuffix: string }) {
  const gradId = `lager-${idSuffix}`;
  return (
    <svg
      width="42"
      height="54"
      viewBox="0 0 42 54"
      fill="none"
      aria-hidden="true"
      style={{ transform: flip ? 'scaleX(-1)' : undefined }}
      className="drop-shadow-[0_6px_14px_rgba(250,204,21,0.45)]"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="48%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>

      {/* Glass handle */}
      <path
        d="M11 19H6.5C4.5 19 3 20.8 3 23V35C3 37.2 4.5 39 6.5 39H12"
        stroke="rgba(255,255,255,0.75)"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Glass outer body */}
      <path
        d="M11 10L13.5 47C13.7 49 15.3 50.5 17.3 50.5H31.7C33.7 50.5 35.3 49 35.5 47L38 10H11Z"
        fill="rgba(255,255,255,0.12)"
        stroke="rgba(255,255,255,0.82)"
        strokeWidth="2"
      />

      {/* Golden beer fill */}
      <path
        d="M12.4 17.5L14.4 46.5C14.5 47.9 15.7 49 17.1 49H31.9C33.3 49 34.5 47.9 34.6 46.5L36.6 17.5H12.4Z"
        fill={`url(#${gradId})`}
      />

      {/* Creamy foam head */}
      <path
        d="M11.6 11.5C11.6 9.5 13.5 8 15.6 8.6C16.8 6.4 19.6 5.6 21.8 7C23.5 5 26.8 5.2 28.4 7.4C30.3 6.2 33 7.2 33.8 9.2C35.8 8.8 37.4 10.2 37.4 12.2V18H11.6V11.5Z"
        fill="#FFFBEB"
        stroke="rgba(254,243,199,0.9)"
        strokeWidth="1"
      />

      {/* Rising carbonation dots */}
      <circle cx="20" cy="39" r="1.4" fill="rgba(255,255,255,0.75)" />
      <circle cx="27" cy="31" r="1.8" fill="rgba(255,255,255,0.7)" />
      <circle cx="23" cy="24" r="1.2" fill="rgba(255,255,255,0.8)" />
      <circle cx="29" cy="42" r="1.1" fill="rgba(255,255,255,0.65)" />

      {/* Glass specular shine streak */}
      <path
        d="M16.5 21L17.8 44"
        stroke="rgba(255,255,255,0.5)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const DROPLETS = Array.from({ length: 8 }, (_, i) => {
  const angle = -Math.PI * 0.9 + (i / 7) * Math.PI * 0.8;
  const dist = 34 + (i % 3) * 16;
  return {
    id: i,
    dx: Math.cos(angle) * dist,
    dy: Math.sin(angle) * dist - 12,
    size: i % 2 === 0 ? 6 : 4.5,
  };
});

export function CheersBurstOverlay({ reducedMotion, soundEnabled }: CheersBurstOverlayProps) {
  const [bursts, setBursts] = useState<CheersBurst[]>([]);
  const idRef = useRef(0);
  const timersRef = useRef<number[]>([]);
  const soundRef = useRef(soundEnabled);

  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      // Skip form inputs or explicit opt-out controls
      if (
        target.closest('input, textarea, select, [data-no-cheers="true"]')
      ) {
        return;
      }

      const isPhoto = Boolean(target.closest('img') || target.closest('[data-cheers-photo="true"]'));
      const id = ++idRef.current;

      setBursts((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY, isPhoto }]);
      if (soundRef.current) playGlassClink();

      const timer = window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 920);
      timersRef.current.push(timer);
    };

    window.addEventListener('click', handleClick, { passive: true });
    return () => {
      window.removeEventListener('click', handleClick);
      timersRef.current.forEach((t) => clearTimeout(t));
      timersRef.current = [];
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      <AnimatePresence>
        {bursts.map((burst) => {
          const scale = burst.isPhoto ? 1.18 : 0.96;
          return (
            <div
              key={burst.id}
              className="fixed"
              style={{
                left: `${burst.x}px`,
                top: `${burst.y}px`,
                transform: `translate3d(-50%, -50%, 0) scale(${scale})`,
                willChange: 'transform, opacity',
              }}
            >
              {/* Expanding Golden Clink Ring */}
              {!reducedMotion && (
                <motion.span
                  initial={{ scale: 0.2, opacity: 0.95 }}
                  animate={{ scale: 2.1, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-0 left-0 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-amber-300"
                />
              )}

              {/* Left Clinking Pint Glass */}
              <motion.div
                initial={
                  reducedMotion
                    ? { opacity: 0, x: -24, y: -26, rotate: -14 }
                    : { opacity: 0, x: -58, y: -12, rotate: -34, scale: 0.7 }
                }
                animate={
                  reducedMotion
                    ? { opacity: [0, 1, 0] }
                    : {
                        opacity: [0, 1, 1, 0],
                        x: [-58, -16, -24, -44],
                        y: [-12, -28, -24, -36],
                        rotate: [-34, 14, 6, -16],
                        scale: [0.7, 1.06, 1, 0.85],
                      }
                }
                transition={{
                  duration: 0.82,
                  times: [0, 0.24, 0.45, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <PintGlassSvg idSuffix={`l-${burst.id}`} />
              </motion.div>

              {/* Right Clinking Pint Glass */}
              <motion.div
                initial={
                  reducedMotion
                    ? { opacity: 0, x: 24, y: -26, rotate: 14 }
                    : { opacity: 0, x: 58, y: -12, rotate: 34, scale: 0.7 }
                }
                animate={
                  reducedMotion
                    ? { opacity: [0, 1, 0] }
                    : {
                        opacity: [0, 1, 1, 0],
                        x: [58, 16, 24, 44],
                        y: [-12, -28, -24, -36],
                        rotate: [34, -14, -6, 16],
                        scale: [0.7, 1.06, 1, 0.85],
                      }
                }
                transition={{
                  duration: 0.82,
                  times: [0, 0.24, 0.45, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <PintGlassSvg flip idSuffix={`r-${burst.id}`} />
              </motion.div>

              {/* Golden Foam Splash Droplets */}
              {!reducedMotion &&
                DROPLETS.map((d) => (
                  <motion.span
                    key={d.id}
                    initial={{ x: 0, y: -24, opacity: 0, scale: 0.4 }}
                    animate={{
                      x: d.dx,
                      y: -24 + d.dy,
                      opacity: [0, 1, 0],
                      scale: [0.4, 1.1, 0.3],
                    }}
                    transition={{
                      duration: 0.58,
                      delay: 0.16,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300 shadow-[0_0_8px_#FACC15]"
                    style={{ width: `${d.size}px`, height: `${d.size}px` }}
                  />
                ))}

              {/* Crisp Clink Flash & Tiny "CHEERS!" Label */}
              <motion.span
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -34, scale: 0.6 }}
                animate={
                  reducedMotion
                    ? { opacity: [0, 1, 0] }
                    : { opacity: [0, 1, 1, 0], y: -64, scale: [0.6, 1.08, 1] }
                }
                transition={{ duration: 0.78, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="font-display absolute -translate-x-1/2 -translate-y-1/2 text-xs font-extrabold tracking-[0.18em] text-amber-300 uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] whitespace-nowrap"
              >
                {burst.isPhoto ? 'CLINK! CHEERS' : 'CHEERS!'}
              </motion.span>
            </div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
