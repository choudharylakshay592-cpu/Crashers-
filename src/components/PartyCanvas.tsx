import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export type CanvasMode = 'ambient' | 'celebration' | 'intense' | 'calm';

export interface PartyCanvasHandle {
  launchFirework: (xRatio?: number, yRatio?: number, color?: string) => void;
  confettiBurst: (originX?: number, originY?: number, count?: number) => void;
  triggerBarrage: (bursts?: number) => void;
  sparkleAt: (x: number, y: number, color?: string) => void;
}

interface PartyCanvasProps {
  mode: CanvasMode;
  reducedMotion: boolean;
  className?: string;
}

type ShellStyle = 'chrysanthemum' | 'willow' | 'peony' | 'ring';

interface Spark {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  colorIdx: number;
  gravity: number;
  drag: number;
  strobe: boolean;
  phase: number;
}

interface Confetti {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  w: number;
  h: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  tilt: number;
  tiltSpeed: number;
  gravity: number;
  wobble: number;
}

interface Flash {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  colorIdx: number;
}

interface Rocket {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  targetY: number;
  colorIdx: number;
  style: ShellStyle;
  wobblePhase: number;
}

// Rich pyrotechnic color palette (true firework chemistry hues)
const FIREWORK_COLORS = [
  '#FFD166', // warm gold (sodium/iron)
  '#FF4D6D', // crimson red (strontium)
  '#FF8C42', // brilliant orange (calcium)
  '#5CE1E6', // electric cyan (copper)
  '#9D4EDD', // royal violet
  '#F472B6', // magenta pink
  '#FFF3B0', // white-hot titanium
  '#4ADE80', // emerald green (barium)
];

const CONFETTI_COLORS = [
  '#FACC15',
  '#EC4899',
  '#3B82F6',
  '#F97316',
  '#8B5CF6',
  '#EF4444',
  '#10B981',
  '#F8FAFC',
];

const SHELL_STYLES: ShellStyle[] = ['chrysanthemum', 'willow', 'peony', 'ring'];

function buildGlowSprites(): HTMLCanvasElement[] {
  return FIREWORK_COLORS.map((hex) => {
    const size = 64;
    const off = document.createElement('canvas');
    off.width = size;
    off.height = size;
    const c = off.getContext('2d');
    if (c) {
      const grad = c.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      grad.addColorStop(0, '#FFFFFF');
      grad.addColorStop(0.18, hex);
      grad.addColorStop(0.45, `${hex}66`);
      grad.addColorStop(1, `${hex}00`);
      c.fillStyle = grad;
      c.fillRect(0, 0, size, size);
    }
    return off;
  });
}

// Swap-remove O(1) helper to avoid array shifting & GC stalls at 120 FPS
function swapRemove<T>(arr: T[], index: number) {
  const last = arr.length - 1;
  if (index !== last) {
    arr[index] = arr[last];
  }
  arr.pop();
}

export const PartyCanvas = forwardRef<PartyCanvasHandle, PartyCanvasProps>(
  ({ mode, reducedMotion, className = '' }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const sparksRef = useRef<Spark[]>([]);
    const confettiRef = useRef<Confetti[]>([]);
    const flashesRef = useRef<Flash[]>([]);
    const rocketsRef = useRef<Rocket[]>([]);
    const modeRef = useRef<CanvasMode>(mode);
    const reducedRef = useRef<boolean>(reducedMotion);
    const sizeRef = useRef({ w: 1, h: 1 });
    const timersRef = useRef<number[]>([]);

    useEffect(() => {
      modeRef.current = mode;
    }, [mode]);

    useEffect(() => {
      reducedRef.current = reducedMotion;
    }, [reducedMotion]);

    const colorToIdx = (hex?: string) => {
      if (!hex) return Math.floor(Math.random() * FIREWORK_COLORS.length);
      const exact = FIREWORK_COLORS.findIndex((c) => c.toLowerCase() === hex.toLowerCase());
      if (exact >= 0) return exact;
      // Map common accent colors cleanly
      if (hex.includes('EF') || hex.includes('F4')) return 1;
      if (hex.includes('F9')) return 2;
      if (hex.includes('06') || hex.includes('3B')) return 3;
      if (hex.includes('8B') || hex.includes('A8')) return 4;
      if (hex.includes('EC')) return 5;
      if (hex.includes('10')) return 7;
      return 0;
    };

    const spawnExplosion = (
      x: number,
      y: number,
      primaryIdx: number,
      style: ShellStyle
    ) => {
      if (reducedRef.current) return;
      const isMobile = sizeRef.current.w < 768;
      const maxSparks = isMobile ? 360 : 780;
      const sparks = sparksRef.current;

      // Bright momentary bloom flash right at detonation center
      flashesRef.current.push({
        x,
        y,
        radius: 6,
        maxRadius: isMobile ? 95 : 145,
        alpha: 0.72,
        colorIdx: primaryIdx,
      });

      const secondaryIdx = Math.random() > 0.35 ? (primaryIdx + 2) % FIREWORK_COLORS.length : 6;
      const count =
        style === 'ring'
          ? isMobile
            ? 42
            : 64
          : style === 'willow'
            ? isMobile
              ? 52
              : 86
            : isMobile
              ? 64
              : 108;

      if (sparks.length + count > maxSparks) return;

      for (let i = 0; i < count; i++) {
        let angle = 0;
        let speed = 0;

        if (style === 'ring') {
          angle = (Math.PI * 2 * i) / count;
          speed = 4.6 + (Math.random() - 0.5) * 0.45;
        } else {
          // Physically convincing spherical projection distribution
          angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
          const radialShell = Math.pow(Math.random(), 0.42);
          speed = (style === 'willow' ? 2.2 : 1.5) + radialShell * (style === 'willow' ? 4.8 : 6.4);
        }

        const isWillow = style === 'willow';
        const isPeony = style === 'peony';
        const useSecondary = isPeony && i % 3 === 0;

        sparks.push({
          x,
          y,
          px: x,
          py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: isWillow
            ? 0.0068 + Math.random() * 0.0045
            : 0.009 + Math.random() * 0.009,
          size: isWillow ? 2.4 + Math.random() * 1.4 : 2.1 + Math.random() * 2.2,
          colorIdx: isWillow ? 0 : useSecondary ? secondaryIdx : primaryIdx,
          gravity: isWillow ? 0.095 : 0.072,
          drag: isWillow ? 0.962 : 0.954,
          strobe: Math.random() > 0.72,
          phase: Math.random() * Math.PI * 2,
        });
      }

      // Inner crackling white-gold core burst for chrysanthemum/peony
      if (style === 'chrysanthemum' || style === 'peony') {
        const inner = isMobile ? 16 : 26;
        for (let i = 0; i < inner; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 0.8 + Math.random() * 2.6;
          sparks.push({
            x,
            y,
            px: x,
            py: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: 0.017 + Math.random() * 0.014,
            size: 2.0 + Math.random() * 1.5,
            colorIdx: 6,
            gravity: 0.055,
            drag: 0.95,
            strobe: true,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }
    };

    const launchFirework = (xRatio?: number, yRatio?: number, color?: string) => {
      if (reducedRef.current) return;
      const { w, h } = sizeRef.current;
      const startX = (xRatio ?? 0.14 + Math.random() * 0.72) * w;
      const targetY = (yRatio ?? 0.12 + Math.random() * 0.32) * h;
      const riseDist = h + 16 - targetY;
      // Solve initial upward speed from gravity so shell hits apogee gracefully near targetY
      const g = 0.14;
      const speedY = Math.sqrt(2 * g * riseDist) * (0.94 + Math.random() * 0.08);
      const style = SHELL_STYLES[Math.floor(Math.random() * SHELL_STYLES.length)];

      rocketsRef.current.push({
        x: startX,
        y: h + 12,
        px: startX,
        py: h + 12,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -speedY,
        targetY,
        colorIdx: colorToIdx(color),
        style,
        wobblePhase: Math.random() * Math.PI * 2,
      });
    };

    const confettiBurst = (originX = 0.5, originY = 0.45, count = 64) => {
      if (reducedRef.current) return;
      const { w, h } = sizeRef.current;
      const capped = sizeRef.current.w < 768 ? Math.min(count, 44) : count;
      const x = originX * w;
      const y = originY * h;
      const list = confettiRef.current;
      if (list.length > 260) return;

      for (let i = 0; i < capped; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 3.2 + Math.random() * 9.5;
        list.push({
          x,
          y,
          vx: Math.cos(angle) * speed * (0.85 + Math.random() * 0.4),
          vy: Math.sin(angle) * speed - 4.2,
          alpha: 1,
          decay: 0.0052 + Math.random() * 0.0045,
          w: 6 + Math.random() * 5,
          h: 3.5 + Math.random() * 3.5,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.22,
          tilt: Math.random() * Math.PI,
          tiltSpeed: (Math.random() - 0.5) * 0.16,
          gravity: 0.145,
          wobble: Math.random() * Math.PI * 2,
        });
      }
    };

    const triggerBarrage = (bursts = 7) => {
      if (reducedRef.current) return;
      for (let i = 0; i < bursts; i++) {
        const id = window.setTimeout(() => {
          launchFirework(0.12 + Math.random() * 0.76, 0.12 + Math.random() * 0.3);
          if (i % 2 === 0) confettiBurst(0.2 + Math.random() * 0.6, 0.32, 36);
        }, i * 210);
        timersRef.current.push(id);
      }
    };

    const sparkleAt = (x: number, y: number, color?: string) => {
      if (reducedRef.current || sparksRef.current.length > 620) return;
      sparksRef.current.push({
        x,
        y,
        px: x,
        py: y,
        vx: (Math.random() - 0.5) * 1.1,
        vy: -0.5 - Math.random() * 1.1,
        alpha: 0.85,
        decay: 0.036 + Math.random() * 0.02,
        size: 1.6 + Math.random() * 1.8,
        colorIdx: colorToIdx(color),
        gravity: 0.015,
        drag: 0.96,
        strobe: false,
        phase: 0,
      });
    };

    useImperativeHandle(ref, () => ({
      launchFirework,
      confettiBurst,
      triggerBarrage,
      sparkleAt,
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { alpha: true, desynchronized: true });
      if (!ctx) return;

      const glowSprites = buildGlowSprites();

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = window.innerWidth;
        const h = window.innerHeight;
        sizeRef.current = { w, h };
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      resize();
      window.addEventListener('resize', resize, { passive: true });

      const ambientCount = window.innerWidth < 768 ? 18 : 34;
      const ambient = Array.from({ length: ambientCount }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 4 + Math.random() * 6,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -0.14 - Math.random() * 0.28,
        colorIdx: Math.floor(Math.random() * FIREWORK_COLORS.length),
        alpha: 0.2 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
      }));

      let rafId = 0;
      let lastTime = performance.now();
      let launchTimer = 0;
      let rainTimer = 0;
      let pausedByTab = document.hidden;

      const handleVisibility = () => {
        pausedByTab = document.hidden;
        if (!pausedByTab) lastTime = performance.now();
      };
      document.addEventListener('visibilitychange', handleVisibility);

      let lastPointerSpark = 0;
      const handlePointerMove = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse' || reducedRef.current) return;
        const now = performance.now();
        if (now - lastPointerSpark > 32) {
          lastPointerSpark = now;
          sparkleAt(e.clientX, e.clientY);
        }
      };
      window.addEventListener('pointermove', handlePointerMove, { passive: true });

      const loop = (now: number) => {
        rafId = requestAnimationFrame(loop);
        if (pausedByTab) return;

        // Smooth delta normalized to 60Hz ticks — behaves identically on 60Hz, 90Hz, 120Hz, 144Hz
        const elapsedMs = Math.min(now - lastTime, 48);
        lastTime = now;
        const dt = elapsedMs / 16.6667;

        const { w, h } = sizeRef.current;
        ctx.clearRect(0, 0, w, h);

        if (reducedRef.current) {
          for (let i = 0; i < Math.min(ambient.length, 14); i++) {
            const a = ambient[i];
            ctx.globalAlpha = 0.24;
            ctx.drawImage(glowSprites[a.colorIdx], a.x - a.r, a.y - a.r, a.r * 2, a.r * 2);
          }
          ctx.globalAlpha = 1;
          return;
        }

        const currentMode = modeRef.current;

        // Scheduled realistic aerial launches
        launchTimer += elapsedMs;
        const launchInterval =
          currentMode === 'intense'
            ? 420
            : currentMode === 'celebration'
              ? 1100
              : currentMode === 'ambient'
                ? 3600
                : 9999999;

        if (launchTimer > launchInterval && rocketsRef.current.length < 6) {
          launchTimer = 0;
          launchFirework();
          if (currentMode === 'intense' && Math.random() > 0.4) {
            launchFirework();
          }
        }

        // Falling top confetti rain in celebration / intense modes
        rainTimer += elapsedMs;
        const rainInterval =
          currentMode === 'intense' ? 120 : currentMode === 'celebration' ? 320 : 9999999;
        if (rainTimer > rainInterval && confettiRef.current.length < 180) {
          rainTimer = 0;
          confettiRef.current.push({
            x: Math.random() * w,
            y: -14,
            vx: (Math.random() - 0.5) * 1.4,
            vy: 1.7 + Math.random() * 2.1,
            alpha: 0.9,
            decay: 0.0021,
            w: 6 + Math.random() * 5,
            h: 3.5 + Math.random() * 3.5,
            color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.14,
            tilt: Math.random() * Math.PI,
            tiltSpeed: (Math.random() - 0.5) * 0.1,
            gravity: 0.012,
            wobble: Math.random() * Math.PI * 2,
          });
        }

        // --- Pass 1: Confetti ribbons (normal blend) ---
        const conf = confettiRef.current;
        for (let i = conf.length - 1; i >= 0; i--) {
          const c = conf[i];
          c.wobble += 0.07 * dt;
          c.vx *= Math.pow(0.988, dt);
          c.vy = c.vy * Math.pow(0.988, dt) + c.gravity * dt;
          c.x += (c.vx + Math.sin(c.wobble) * 0.55) * dt;
          c.y += c.vy * dt;
          c.alpha -= c.decay * dt;

          if (c.alpha <= 0.02 || c.y > h + 30) {
            swapRemove(conf, i);
            continue;
          }

          c.rotation += c.rotationSpeed * dt;
          c.tilt += c.tiltSpeed * dt;
          ctx.globalAlpha = c.alpha;
          ctx.fillStyle = c.color;
          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.rotate(c.rotation);
          ctx.fillRect(-c.w * 0.5, -c.h * 0.5 * Math.cos(c.tilt), c.w, c.h * Math.abs(Math.cos(c.tilt)) + 0.8);
          ctx.restore();
        }

        // --- Pass 2: Additive luminous lighting (fireworks, flashes, trails, ambient) ---
        ctx.globalCompositeOperation = 'lighter';

        // Ambient floating glow motes
        for (let i = 0; i < ambient.length; i++) {
          const a = ambient[i];
          a.x += a.vx * dt;
          a.y += a.vy * dt;
          a.phase += 0.025 * dt;
          if (a.y < -20) {
            a.y = h + 20;
            a.x = Math.random() * w;
          }
          if (a.x < -20) a.x = w + 20;
          if (a.x > w + 20) a.x = -20;

          const twinkle = 0.55 + Math.sin(a.phase) * 0.45;
          ctx.globalAlpha = a.alpha * twinkle * (currentMode === 'calm' ? 0.4 : 0.85);
          ctx.drawImage(glowSprites[a.colorIdx], a.x - a.r, a.y - a.r, a.r * 2, a.r * 2);
        }

        // Expanding bloom detonation flashes
        const flashes = flashesRef.current;
        for (let i = flashes.length - 1; i >= 0; i--) {
          const f = flashes[i];
          f.radius += (f.maxRadius - f.radius) * Math.min(1, 0.24 * dt);
          f.alpha -= 0.048 * dt;
          if (f.alpha <= 0.015) {
            swapRemove(flashes, i);
            continue;
          }
          ctx.globalAlpha = f.alpha;
          const s = glowSprites[f.colorIdx];
          ctx.drawImage(s, f.x - f.radius, f.y - f.radius, f.radius * 2, f.radius * 2);
        }

        // Ascending shells with trailing spark plumes
        const rockets = rocketsRef.current;
        for (let i = rockets.length - 1; i >= 0; i--) {
          const r = rockets[i];
          r.px = r.x;
          r.py = r.y;
          r.wobblePhase += 0.24 * dt;
          r.x += (r.vx + Math.sin(r.wobblePhase) * 0.35) * dt;
          r.y += r.vy * dt;
          r.vy += 0.14 * dt;

          // Hot rising streak
          ctx.globalAlpha = 0.9;
          ctx.strokeStyle = '#FFF3B0';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(r.px, r.py);
          ctx.lineTo(r.x, r.y);
          ctx.stroke();

          ctx.globalAlpha = 0.95;
          ctx.drawImage(glowSprites[6], r.x - 8, r.y - 8, 16, 16);

          // Shed golden ascent embers
          if (sparksRef.current.length < 760) {
            sparksRef.current.push({
              x: r.x,
              y: r.y,
              px: r.px,
              py: r.py,
              vx: (Math.random() - 0.5) * 0.65,
              vy: 0.7 + Math.random() * 1.1,
              alpha: 0.78,
              decay: 0.055 + Math.random() * 0.03,
              size: 1.5,
              colorIdx: 0,
              gravity: 0.035,
              drag: 0.93,
              strobe: false,
              phase: 0,
            });
          }

          if (r.vy >= -0.9 || r.y <= r.targetY) {
            spawnExplosion(r.x, r.y, r.colorIdx, r.style);
            swapRemove(rockets, i);
          }
        }

        // Realistic sparks with velocity trails, drag, gravity, and pre-baked glow halos
        const sparks = sparksRef.current;
        ctx.lineCap = 'round';
        for (let i = sparks.length - 1; i >= 0; i--) {
          const p = sparks[i];
          p.px = p.x;
          p.py = p.y;
          const damp = Math.pow(p.drag, dt);
          p.vx *= damp;
          p.vy = p.vy * damp + p.gravity * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.alpha -= p.decay * dt;

          if (p.alpha <= 0.025 || p.y > h + 50) {
            swapRemove(sparks, i);
            continue;
          }

          let drawAlpha = p.alpha;
          if (p.strobe && p.alpha < 0.65) {
            p.phase += 0.65 * dt;
            drawAlpha *= 0.45 + 0.55 * Math.abs(Math.sin(p.phase));
          }

          ctx.globalAlpha = drawAlpha * 0.78;
          ctx.strokeStyle = FIREWORK_COLORS[p.colorIdx];
          ctx.lineWidth = Math.max(1, p.size * 0.72);
          ctx.beginPath();
          ctx.moveTo(p.px, p.py);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();

          // Luminous additive glow tip from cached sprite (no gradient allocation!)
          const halo = p.size * 3.8;
          ctx.globalAlpha = drawAlpha;
          ctx.drawImage(glowSprites[p.colorIdx], p.x - halo, p.y - halo, halo * 2, halo * 2);
        }

        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
      };

      // Opening welcoming salvo
      if (modeRef.current === 'celebration' && !reducedRef.current) {
        timersRef.current.push(
          window.setTimeout(() => launchFirework(0.24, 0.24, '#EC4899'), 220),
          window.setTimeout(() => launchFirework(0.76, 0.22, '#FFD166'), 520),
          window.setTimeout(() => launchFirework(0.5, 0.18, '#5CE1E6'), 880)
        );
      }

      rafId = requestAnimationFrame(loop);

      return () => {
        cancelAnimationFrame(rafId);
        timersRef.current.forEach((id) => clearTimeout(id));
        timersRef.current = [];
        window.removeEventListener('resize', resize);
        window.removeEventListener('pointermove', handlePointerMove);
        document.removeEventListener('visibilitychange', handleVisibility);
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-10 ${className}`}
        style={{ willChange: 'transform', contain: 'strict' }}
      />
    );
  }
);

PartyCanvas.displayName = 'PartyCanvas';
