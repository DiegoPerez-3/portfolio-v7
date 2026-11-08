import { useEffect, useRef } from 'react';
import './HeroOrbitBand.css';

export default function HeroOrbitBand({ paused = false }: { paused?: boolean }) {
  const surfaceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const surface = surfaceRef.current;
    const hero = surface?.closest<HTMLElement>('.o-hero');
    if (paused || !surface || !hero) return;

    const ring = hero.querySelector<HTMLElement>('.o-planet-ring');
    const originalRingTranslate = ring?.style.translate ?? '';
    const motion = window.matchMedia(
      '(min-width: 1025px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    );
    let visible = false;
    let listening = false;
    let frame = 0;
    let x = 0;
    let y = 0;

    const paint = () => {
      frame = 0;
      surface.style.translate = `${(x * 8).toFixed(2)}px ${(y * 2.5).toFixed(2)}px`;
      // Individual translate composes with the ring's existing scroll rotation.
      if (ring) ring.style.translate = `${(-x * 3).toFixed(2)}px ${(-y).toFixed(2)}px`;
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      x = Math.max(-1, Math.min(1, (event.clientX / window.innerWidth) * 2 - 1));
      y = Math.max(-1, Math.min(1, (event.clientY / window.innerHeight) * 2 - 1));
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const center = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      surface.style.removeProperty('translate');
      if (ring) ring.style.translate = originalRingTranslate;
    };

    const removeListeners = () => {
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', center);
      window.removeEventListener('blur', center);
      listening = false;
      center();
    };

    const sync = () => {
      if (!motion.matches || !visible || document.hidden) {
        if (listening) removeListeners();
        return;
      }
      if (listening) return;
      hero.addEventListener('pointermove', move, { passive: true });
      hero.addEventListener('pointerleave', center);
      window.addEventListener('blur', center);
      listening = true;
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(hero);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);

    return () => {
      observer.disconnect();
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      removeListeners();
    };
  }, [paused]);

  return (
    <div className="o-hero-orbit-band" aria-hidden="true">
      <div className="o-hero-orbit-surface" ref={surfaceRef}>
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none" focusable="false">
          <path
            className="o-hero-orbit-sweep"
            d="M-40 116C173 128 329 39 525 31C678 24 806 65 986 83C1164 101 1325 105 1480 84V170H-40Z"
          />
          <path
            className="o-hero-orbit-stripe"
            d="M-40 126C173 139 331 50 525 43C682 36 811 76 987 94C1163 112 1325 116 1480 94V97C1324 120 1161 120 985 102C807 84 680 43 525 49C331 56 174 141-40 129Z"
          />
        </svg>
      </div>
    </div>
  );
}
