import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { FULL_SQUAD_PHOTO } from '../data/crashers';

interface GalaxyPhotoRevealProps {
  reducedMotion: boolean;
  onSupernova?: () => void;
}

type Phase = 'idle' | 'implode' | 'explode' | 'reform' | 'revealed' | 'galaxy';

const GALAXY_COLORS = [
  [167, 139, 250], // cosmic violet
  [236, 72, 153],  // nebula pink
  [56, 189, 248],  // electric blue
  [250, 204, 21],  // supernova gold
  [248, 250, 252], // starlight white
];

function createCoreSprite(): HTMLCanvasElement {
  const size = 256;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const c = off.getContext('2d');
  if (c) {
    const g = c.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(255, 255, 255, 1)');
    g.addColorStop(0.14, 'rgba(253, 224, 71, 0.92)');
    g.addColorStop(0.32, 'rgba(236, 72, 153, 0.55)');
    g.addColorStop(0.6, 'rgba(99, 102, 241, 0.25)');
    g.addColorStop(1, 'rgba(7, 5, 16, 0)');
    c.fillStyle = g;
    c.fillRect(0, 0, size, size);
  }
  return off;
}

function createStarSprite(r: number, g: number, b: number): HTMLCanvasElement {
  const size = 20;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const c = off.getContext('2d');
  if (c) {
    const grad = c.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, `rgba(255,255,255,1)`);
    grad.addColorStop(0.3, `rgba(${r},${g},${b},0.9)`);
    grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
    c.fillStyle = grad;
    c.fillRect(0, 0, size, size);
  }
  return off;
}

interface ParticleArrays {
  count: number;
  x: Float32Array;
  y: Float32Array;
  vx: Float32Array;
  vy: Float32Array;
  tx: Float32Array; // final group-photo target x
  ty: Float32Array; // final group-photo target y
  gRadius: Float32Array; // galaxy orbit radius
  gAngle: Float32Array;  // galaxy orbit angle
  gSpeed: Float32Array;  // galaxy angular speed
  gTilt: Float32Array;   // galaxy arm color index
  delay: Float32Array;
  size: Float32Array;
  r: Uint8Array;
  g: Uint8Array;
  b: Uint8Array;
  colorCss: string[];
  explodeVx: Float32Array;
  explodeVy: Float32Array;
}

export function GalaxyPhotoReveal({ reducedMotion, onSupernova }: GalaxyPhotoRevealProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef<Phase>('galaxy');
  const phaseTimeRef = useRef<number>(0);
  const hasAutoPlayedRef = useRef<boolean>(false);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const arraysRef = useRef<ParticleArrays | null>(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  const sizeRef = useRef({ w: 800, h: 520, imgX: 0, imgY: 0, imgW: 800, imgH: 520 });
  const [phaseLabel, setPhaseLabel] = useState<'galaxy' | 'exploding' | 'forming' | 'revealed'>('galaxy');
  const [photoLoaded, setPhotoLoaded] = useState(false);

  const sampleParticles = useCallback((img: HTMLImageElement, cw: number, ch: number) => {
    // Fit the group photo nicely inside the stage with breathing room for galaxy glow
    const pad = cw < 640 ? 18 : 34;
    const availW = Math.max(120, cw - pad * 2);
    const availH = Math.max(120, ch - pad * 2);
    const imgAspect = img.naturalWidth / Math.max(1, img.naturalHeight);
    const boxAspect = availW / availH;

    let drawW = availW;
    let drawH = availH;
    if (imgAspect > boxAspect) {
      drawH = availW / imgAspect;
    } else {
      drawW = availH * imgAspect;
    }
    const drawX = (cw - drawW) * 0.5;
    const drawY = (ch - drawH) * 0.5;
    sizeRef.current = { w: cw, h: ch, imgX: drawX, imgY: drawY, imgW: drawW, imgH: drawH };

    // Choose high-density particle grid while keeping strict 120 FPS budget
    const cols = cw < 640 ? 78 : 108;
    const rows = Math.max(40, Math.round(cols / imgAspect));
    const maxCount = cw < 640 ? 3200 : 5800;

    const sampleCanvas = document.createElement('canvas');
    sampleCanvas.width = cols;
    sampleCanvas.height = rows;
    const sctx = sampleCanvas.getContext('2d', { willReadFrequently: true });
    if (!sctx) return;

    sctx.drawImage(img, 0, 0, cols, rows);
    const data = sctx.getImageData(0, 0, cols, rows).data;

    const totalGrid = cols * rows;
    const step = totalGrid > maxCount ? Math.sqrt(totalGrid / maxCount) : 1;
    const effCols = Math.max(24, Math.floor(cols / step));
    const effRows = Math.max(24, Math.floor(rows / step));
    const count = effCols * effRows;

    const x = new Float32Array(count);
    const y = new Float32Array(count);
    const vx = new Float32Array(count);
    const vy = new Float32Array(count);
    const tx = new Float32Array(count);
    const ty = new Float32Array(count);
    const gRadius = new Float32Array(count);
    const gAngle = new Float32Array(count);
    const gSpeed = new Float32Array(count);
    const gTilt = new Float32Array(count);
    const delay = new Float32Array(count);
    const size = new Float32Array(count);
    const rArr = new Uint8Array(count);
    const gArr = new Uint8Array(count);
    const bArr = new Uint8Array(count);
    const explodeVx = new Float32Array(count);
    const explodeVy = new Float32Array(count);
    const colorCss: string[] = new Array(count);

    const cx = cw * 0.5;
    const cy = ch * 0.5;
    const maxGalR = Math.min(cw, ch) * 0.52;
    const arms = 4;

    let idx = 0;
    for (let row = 0; row < effRows; row++) {
      const sy = Math.min(rows - 1, Math.floor(row * step));
      for (let col = 0; col < effCols; col++) {
        const sx = Math.min(cols - 1, Math.floor(col * step));
        const pOffset = (sy * cols + sx) * 4;
        const rr = data[pOffset];
        const gg = data[pOffset + 1];
        const bb = data[pOffset + 2];

        const targetX = drawX + ((col + 0.5) / effCols) * drawW;
        const targetY = drawY + ((row + 0.5) / effRows) * drawH;
        tx[idx] = targetX;
        ty[idx] = targetY;

        // Spiral galaxy home coordinates
        const armIdx = idx % arms;
        const frac = Math.pow(Math.random(), 0.72);
        const rad = 12 + frac * maxGalR;
        const swirl = frac * Math.PI * 2.8;
        const spread = (Math.random() - 0.5) * (0.48 + frac * 0.36);
        const ang = (armIdx * Math.PI * 2) / arms + swirl + spread;

        gRadius[idx] = rad;
        gAngle[idx] = ang;
        gSpeed[idx] = (0.011 + (1 - frac) * 0.022) * (Math.random() * 0.25 + 0.88);
        gTilt[idx] = Math.floor(Math.random() * GALAXY_COLORS.length);

        const gx = cx + Math.cos(ang) * rad;
        const gy = cy + Math.sin(ang) * rad * 0.56; // subtle 3D tilted disc
        x[idx] = gx;
        y[idx] = gy;

        // Radial supernova launch vectors
        const eAng = Math.atan2(gy - cy, gx - cx) + (Math.random() - 0.5) * 0.45;
        const ePower = 6 + Math.pow(Math.random(), 0.65) * (cw < 640 ? 18 : 28);
        explodeVx[idx] = Math.cos(eAng) * ePower;
        explodeVy[idx] = Math.sin(eAng) * ePower;

        delay[idx] = Math.random() * 0.42;
        const cellW = drawW / effCols;
        size[idx] = Math.max(1.8, cellW * 0.78);

        rArr[idx] = rr;
        gArr[idx] = gg;
        bArr[idx] = bb;
        colorCss[idx] = `rgb(${rr},${gg},${bb})`;
        idx++;
      }
    }

    arraysRef.current = {
      count: idx,
      x,
      y,
      vx,
      vy,
      tx,
      ty,
      gRadius,
      gAngle,
      gSpeed,
      gTilt,
      delay,
      size,
      r: rArr,
      g: gArr,
      b: bArr,
      colorCss,
      explodeVx,
      explodeVy,
    };
  }, []);

  const triggerExplosion = useCallback(() => {
    if (reducedMotion || !arraysRef.current) {
      phaseRef.current = 'revealed';
      setPhaseLabel('revealed');
      return;
    }
    const a = arraysRef.current;
    for (let i = 0; i < a.count; i++) {
      a.vx[i] = 0;
      a.vy[i] = 0;
    }
    phaseRef.current = 'implode';
    phaseTimeRef.current = 0;
    setPhaseLabel('exploding');
  }, [reducedMotion]);

  const scatterToGalaxy = useCallback(() => {
    if (reducedMotion || !arraysRef.current) return;
    phaseRef.current = 'galaxy';
    phaseTimeRef.current = 0;
    setPhaseLabel('galaxy');
  }, [reducedMotion]);

  // Load real group photo once
  useEffect(() => {
    const img = new Image();
    img.src = FULL_SQUAD_PHOTO;
    img.onload = () => {
      imageRef.current = img;
      setPhotoLoaded(true);
      const canvas = canvasRef.current;
      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          sampleParticles(img, rect.width, rect.height);
        }
      }
    };
  }, [sampleParticles]);

  // Auto-trigger supernova when the section scrolls into view
  useEffect(() => {
    if (reducedMotion || !photoLoaded) return;
    const el = sectionRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAutoPlayedRef.current) {
          hasAutoPlayedRef.current = true;
          window.setTimeout(() => {
            triggerExplosion();
          }, 550);
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [photoLoaded, reducedMotion, triggerExplosion]);

  // Locked 120 FPS Canvas Simulation Loop
  useEffect(() => {
    if (reducedMotion) {
      phaseRef.current = 'revealed';
      setPhaseLabel('revealed');
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
    if (!ctx) return;

    const coreSprite = createCoreSprite();
    const starSprites = GALAXY_COLORS.map(([r, g, b]) => createStarSprite(r, g, b));

    // Tiny background static starfield
    const bgStars = Array.from({ length: 130 }, () => ({
      rx: Math.random(),
      ry: Math.random(),
      r: 0.6 + Math.random() * 1.35,
      alpha: 0.25 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (imageRef.current) {
        sampleParticles(imageRef.current, w, h);
      } else {
        sizeRef.current = { ...sizeRef.current, w, h };
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();
    let photoAlpha = 0;
    let shockwaveR = 0;
    let shockwaveA = 0;
    let flashA = 0;
    let explodedThisRun = false;

    const loop = (now: number) => {
      rafId = requestAnimationFrame(loop);

      const elapsedMs = Math.min(now - lastTime, 48);
      lastTime = now;
      const dt = elapsedMs / 16.6667; // 1.0 @ 60Hz, 0.5 @ 120Hz for identical motion speed
      const sec = elapsedMs * 0.001;

      const { w, h, imgX, imgY, imgW, imgH } = sizeRef.current;
      const cx = w * 0.5;
      const cy = h * 0.5;

      // Deep space background clear (opaque fill = fastest canvas blit at 120 FPS)
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#04020b';
      ctx.fillRect(0, 0, w, h);

      // Subtle twinkling distant stars
      const tSec = now * 0.001;
      ctx.fillStyle = '#E2E8F0';
      for (let i = 0; i < bgStars.length; i++) {
        const s = bgStars[i];
        const tw = 0.55 + 0.45 * Math.sin(tSec * 1.9 + s.phase);
        ctx.globalAlpha = s.alpha * tw * (1 - photoAlpha * 0.55);
        ctx.fillRect(s.rx * w, s.ry * h, s.r, s.r);
      }

      const a = arraysRef.current;
      if (!a) {
        // Loading core shimmer
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.85;
        ctx.drawImage(coreSprite, cx - 120, cy - 120, 240, 240);
        return;
      }

      const phase = phaseRef.current;
      phaseTimeRef.current += sec;
      const pt = phaseTimeRef.current;

      // State transitions
      if (phase === 'implode' && pt >= 0.48) {
        phaseRef.current = 'explode';
        phaseTimeRef.current = 0;
        explodedThisRun = true;
        shockwaveR = 12;
        shockwaveA = 0.95;
        flashA = 0.92;
        onSupernova?.();
        // Inject radial supernova burst velocities
        for (let i = 0; i < a.count; i++) {
          a.vx[i] = a.explodeVx[i];
          a.vy[i] = a.explodeVy[i];
        }
      } else if (phase === 'explode' && pt >= 0.72) {
        phaseRef.current = 'reform';
        phaseTimeRef.current = 0;
        setPhaseLabel('forming');
      } else if (phase === 'reform' && pt >= 2.25) {
        phaseRef.current = 'revealed';
        phaseTimeRef.current = 0;
        setPhaseLabel('revealed');
      }

      const activePhase = phaseRef.current;

      // Cross-fade the razor-sharp real group photo once particles snap home
      if (activePhase === 'revealed') {
        photoAlpha = Math.min(1, photoAlpha + 0.045 * dt);
      } else if (activePhase === 'reform' && pt > 1.05) {
        photoAlpha = Math.min(1, ((pt - 1.05) / 1.2) * 0.92);
      } else {
        photoAlpha = Math.max(0, photoAlpha - 0.08 * dt);
      }

      // Draw crisp real photo underneath settling stardust
      if (photoAlpha > 0.01 && imageRef.current) {
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = photoAlpha;
        ctx.drawImage(imageRef.current, imgX, imgY, imgW, imgH);
        // Subtle luminous rim glow around revealed photo
        ctx.strokeStyle = `rgba(253, 224, 71, ${photoAlpha * 0.4})`;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(imgX, imgY, imgW, imgH);
      }

      const ptr = pointerRef.current;
      const damp = Math.pow(0.92, dt);
      const galDamp = Math.pow(0.86, dt);

      // Particle updates & draws
      if (activePhase === 'galaxy' || activePhase === 'implode') {
        ctx.globalCompositeOperation = 'lighter';
        const implodePull = activePhase === 'implode' ? Math.min(1, pt / 0.48) : 0;
        const shrink = 1 - implodePull * implodePull * 0.88;

        for (let i = 0; i < a.count; i++) {
          a.gAngle[i] += a.gSpeed[i] * (1 + implodePull * 2.8) * dt;
          const rNow = a.gRadius[i] * shrink;
          const gx = cx + Math.cos(a.gAngle[i]) * rNow;
          const gy = cy + Math.sin(a.gAngle[i]) * rNow * 0.56;
          a.x[i] += (gx - a.x[i]) * Math.min(1, 0.14 * dt);
          a.y[i] += (gy - a.y[i]) * Math.min(1, 0.14 * dt);

          const sprite = starSprites[a.gTilt[i] | 0];
          const sz = (a.size[i] * 1.4 + 2.4) * (0.85 + implodePull * 0.45);
          ctx.globalAlpha = 0.72;
          ctx.drawImage(sprite, a.x[i] - sz * 0.5, a.y[i] - sz * 0.5, sz, sz);
        }

        // Blazing galactic nucleus
        const coreSize = Math.min(w, h) * (0.48 + implodePull * 0.25);
        ctx.globalAlpha = 0.75 + implodePull * 0.25;
        ctx.drawImage(coreSprite, cx - coreSize * 0.5, cy - coreSize * 0.5, coreSize, coreSize);
      } else if (activePhase === 'explode') {
        ctx.globalCompositeOperation = 'lighter';
        const drag = Math.pow(0.945, dt);
        for (let i = 0; i < a.count; i++) {
          a.vx[i] *= drag;
          a.vy[i] *= drag;
          a.x[i] += a.vx[i] * dt;
          a.y[i] += a.vy[i] * dt;

          // Blend gradually from starlight into true pixel colors mid-blast
          const sz = Math.max(2.2, a.size[i] * 0.92);
          ctx.globalAlpha = 0.92;
          ctx.fillStyle = pt < 0.28 && i % 3 === 0 ? '#FFFFFF' : a.colorCss[i];
          ctx.fillRect(a.x[i] - sz * 0.5, a.y[i] - sz * 0.5, sz, sz);
        }
      } else if (activePhase === 'reform') {
        // Magnetic snap into exact pixel positions of the group photo
        ctx.globalCompositeOperation = photoAlpha < 0.65 ? 'source-over' : 'lighter';
        const partAlpha = Math.max(0.18, 1 - photoAlpha * 0.82);
        ctx.globalAlpha = partAlpha;

        for (let i = 0; i < a.count; i++) {
          const localT = Math.max(0, pt - a.delay[i]);
          const spring = localT > 0 ? Math.min(0.24, 0.045 + localT * 0.095) : 0.01;
          const dx = a.tx[i] - a.x[i];
          const dy = a.ty[i] - a.y[i];
          a.vx[i] = (a.vx[i] + dx * spring * dt) * damp;
          a.vy[i] = (a.vy[i] + dy * spring * dt) * damp;
          a.x[i] += a.vx[i] * dt;
          a.y[i] += a.vy[i] * dt;

          const sz = a.size[i];
          ctx.fillStyle = a.colorCss[i];
          ctx.fillRect(a.x[i] - sz * 0.5, a.y[i] - sz * 0.5, sz, sz);
        }
      } else {
        // Revealed state: crystal-clear photo + magnetic interactive stardust on hover!
        ctx.globalCompositeOperation = 'lighter';
        const radiusSq = 82 * 82;
        for (let i = 0; i < a.count; i++) {
          let fx = (a.tx[i] - a.x[i]) * 0.16;
          let fy = (a.ty[i] - a.y[i]) * 0.16;

          if (ptr.active) {
            const mdx = a.x[i] - ptr.x;
            const mdy = a.y[i] - ptr.y;
            const distSq = mdx * mdx + mdy * mdy;
            if (distSq < radiusSq && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / 82) * 5.2;
              fx += (mdx / dist) * force;
              fy += (mdy / dist) * force;
            }
          }

          a.vx[i] = (a.vx[i] + fx * dt) * galDamp;
          a.vy[i] = (a.vy[i] + fy * dt) * galDamp;
          a.x[i] += a.vx[i] * dt;
          a.y[i] += a.vy[i] * dt;

          // Only draw displaced or twinkling stardust particles to save fill-rate at 120 FPS
          const displaced = Math.abs(a.x[i] - a.tx[i]) + Math.abs(a.y[i] - a.ty[i]);
          if (displaced > 1.8 || (i % 24 === 0)) {
            const sz = displaced > 1.8 ? Math.max(2.2, a.size[i] * 0.72) : 2.1;
            ctx.globalAlpha = displaced > 1.8 ? 0.75 : 0.28 + 0.22 * Math.sin(tSec * 3.1 + i);
            ctx.fillStyle = displaced > 1.8 ? a.colorCss[i] : '#FDE68A';
            ctx.fillRect(a.x[i] - sz * 0.5, a.y[i] - sz * 0.5, sz, sz);
          }
        }
      }

      // Expanding Supernova Shockwave Ring + Flash
      if (explodedThisRun) {
        ctx.globalCompositeOperation = 'lighter';
        if (shockwaveA > 0.01) {
          shockwaveR += (Math.max(w, h) * 0.78 - shockwaveR) * Math.min(1, 0.1 * dt) + 8 * dt;
          shockwaveA -= 0.022 * dt;
          ctx.globalAlpha = Math.max(0, shockwaveA);
          ctx.strokeStyle = '#FDE047';
          ctx.lineWidth = Math.max(1.5, 10 * shockwaveA);
          ctx.beginPath();
          ctx.arc(cx, cy, shockwaveR, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = '#EC4899';
          ctx.lineWidth = Math.max(1, 5 * shockwaveA);
          ctx.beginPath();
          ctx.arc(cx, cy, shockwaveR * 0.86, 0, Math.PI * 2);
          ctx.stroke();
        }
        if (flashA > 0.01) {
          flashA -= 0.042 * dt;
          const flashSize = Math.max(w, h) * 0.95;
          ctx.globalAlpha = Math.max(0, flashA);
          ctx.drawImage(
            coreSprite,
            cx - flashSize * 0.5,
            cy - flashSize * 0.5,
            flashSize,
            flashSize
          );
        }
      }

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion, sampleParticles, onSupernova]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  return (
    <section
      ref={sectionRef}
      id="galaxy"
      className="relative z-20 mx-auto max-w-6xl scroll-mt-20 px-5 pt-6 pb-16 sm:px-8 sm:pt-10 sm:pb-20"
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
      >
        <div className="max-w-2xl">
          <p className="mb-2 text-xs font-semibold tracking-[0.22em] text-cyan-300 uppercase">
            Supernova Origin · 120 FPS Particle Engine
          </p>
          <h2 className="font-display text-[clamp(1.85rem,4.2vw,3.1rem)] leading-[1.06] font-extrabold tracking-tight text-white">
            A galaxy exploded and somehow made us.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
            Thousands of cosmic star particles detonate into the exact pixels of the original Crashers group photo. Move your cursor over the photo to scatter the stardust.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={triggerExplosion}
            disabled={!photoLoaded && !reducedMotion}
            className="shimmer-btn relative inline-flex min-h-11 cursor-pointer items-center gap-2 overflow-hidden rounded-full px-5 py-2.5 text-xs font-bold text-slate-950 transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97] disabled:opacity-50 whitespace-nowrap shrink-0"
            style={{
              background: 'linear-gradient(120deg, #FDE047 0%, #F97316 45%, #EC4899 100%)',
              boxShadow: '0 10px 30px -8px rgba(236,72,153,0.55)',
            }}
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>{phaseLabel === 'revealed' ? 'Explode Again' : 'Detonate Galaxy'}</span>
          </button>

          {!reducedMotion && (
            <button
              type="button"
              onClick={scatterToGalaxy}
              className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/12 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Galaxy</span>
            </button>
          )}
        </div>
      </motion.div>

      {/* Cosmic Canvas Stage */}
      <div
        className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#04020b] shadow-[0_32px_90px_-28px_rgba(139,92,246,0.55)] sm:aspect-[16/10]"
        style={{ contain: 'layout paint' }}
      >
        {reducedMotion ? (
          <img
            src={FULL_SQUAD_PHOTO}
            alt="The Crashers group photo"
            referrerPolicy="no-referrer"
            className="h-full w-full object-contain p-4"
          />
        ) : (
          <canvas
            ref={canvasRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={() => {
              pointerRef.current.active = false;
            }}
            onClick={triggerExplosion}
            aria-label="Interactive galaxy explosion forming the Crashers group photo"
            className="h-full w-full cursor-crosshair touch-none"
            style={{ willChange: 'transform', display: 'block' }}
          />
        )}

        {/* Subtle bottom-left status caption */}
        <div className="pointer-events-none absolute right-4 bottom-3 left-4 flex items-center justify-between text-[11px] font-mono text-slate-300/90">
          <span>
            {phaseLabel === 'galaxy' && 'Spiral galaxy armed — tap to detonate'}
            {phaseLabel === 'exploding' && 'Supernova detonation in progress'}
            {phaseLabel === 'forming' && 'Reassembling Crashers from stardust'}
            {phaseLabel === 'revealed' && 'Touch / hover to ripple stardust · click to replay'}
          </span>
          <span className="hidden text-amber-300/90 sm:inline">Original Group Photo</span>
        </div>
      </div>
    </section>
  );
}
