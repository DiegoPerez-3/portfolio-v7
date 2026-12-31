import { useEffect, useRef, type ReactNode } from 'react';
import '../styles/trace.css';

type Stop = { key: string; symbol: ReactNode; content: ReactNode };
const clamp = (value: number) => Math.min(1, Math.max(0, value));

export default function Trace({ items, paused }: { items: Stop[]; paused: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (paused) return;
    const route = root.current!;
    const stops = Array.from(route.querySelectorAll<HTMLElement>('.tl-stop'));
    let frame = 0;
    function draw() {
      frame = 0;
      const bounds = stops.map((el) => el.getBoundingClientRect());
      const centers = bounds.map((b) => b.top + b.height / 2);
      stops.forEach((el, i) => {
        const span = i + 1 < stops.length ? centers[i + 1] - centers[i] : bounds[i].height;
        const progress = (innerHeight * 0.8 - centers[i]) / span;
        el.style.setProperty('--span', span + 'px');
        el.style.setProperty('--line-progress', String(clamp(progress)));
        el.style.setProperty('--draw', String(clamp(1 + progress * 2.6)));
        el.style.setProperty('--reveal', String(clamp(1 + progress * 2)));
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    const resize = new ResizeObserver(schedule);
    resize.observe(route);
    const visible = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.addEventListener('scroll', schedule, { passive: true });
          schedule();
        } else window.removeEventListener('scroll', schedule);
      },
      { rootMargin: '100px' },
    );
    visible.observe(route);
    window.addEventListener('resize', schedule);
    draw();
    return () => {
      visible.disconnect();
      resize.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
      for (const el of stops) el.removeAttribute('style');
    };
  }, [paused, items.length]);
  return (
    <div ref={root} className="tl-route">
      {items.map((item, i) => (
        <article key={item.key} className="tl-stop">
          {i < items.length - 1 && (
            <svg
              className="tl-thread"
              preserveAspectRatio="none"
              viewBox="0 0 600 400"
              fill="none"
              aria-hidden="true"
            >
              <path
                className="tl-thread-desktop"
                pathLength="1"
                d={
                  i % 2 === 0
                    ? 'M0 0 C0 220 205 190 296 200 C401 212 357 115 301 184 C222 280 618 124 600 400'
                    : 'M0 0 C-6 222 122 252 300 200 S628 160 600 400'
                }
              />
              <path
                className="tl-thread-mobile"
                pathLength="1"
                d="M300 0 C-190 245 730 120 300 400"
              />
            </svg>
          )}

          <div className="tl-art" aria-hidden="true">
            <div className="o-symbol">{item.symbol}</div>
          </div>
          <div className="tl-chapter">{item.content}</div>
        </article>
      ))}
    </div>
  );
}
