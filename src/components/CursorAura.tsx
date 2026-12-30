import { useEffect, useRef } from 'react';

interface CursorAuraProps {
  disabled: boolean;
}

export function CursorAura({ disabled }: CursorAuraProps) {
  const orbRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (disabled) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { x: target.x, y: target.y };
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      target.x = e.clientX;
      target.y = e.clientY;
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.14;
      current.y += (target.y - current.y) * 0.14;
      if (orbRef.current) {
        orbRef.current.style.transform = `translate3d(${current.x - 180}px, ${current.y - 180}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, [disabled]);

  if (disabled) return null;

  return (
    <div
      ref={orbRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[5] hidden h-[480px] w-[480px] rounded-full opacity-22 md:block"
      style={{
        willChange: 'transform',
        background:
          'radial-gradient(circle, rgba(236,72,153,0.72) 0%, rgba(139,92,246,0.42) 32%, rgba(59,130,246,0.14) 56%, transparent 72%)',
        transform: 'translate3d(-999px, -999px, 0)',
      }}
    />
  );
}
