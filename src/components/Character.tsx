import { useId, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import './Character.css';

gsap.registerPlugin(useGSAP);

type CharacterProps = {
  className?: string;
  paused?: boolean;
  src?: string;
};

const PORTRAIT_WIDTH = 1122;
const PORTRAIT_HEIGHT = 1402;
const GAZE_ORIGIN = { x: 554.5, y: 479.5 };
const GAZE_HORIZONTAL_RANGE = 31;

// These openings follow the original illustration, including its relaxed lids.
const LEFT_EYE = 'M369.5 504 C398 491 433 481 466 482 C480 482 491 485 499 492 C499 514 488 531 469 539 C449 548 425 548 407 541 C389 534 378 520 369.5 504Z';
const RIGHT_EYE = 'M607 476 C625 456 653 447 683 442 C701 439 716 438 730 439 C730 461 724 481 709 492 C693 503 673 506 651 505 C629 504 616 496 607 476Z';
// A small lower-edge bleed covers the raster's antialiased sclera at full close.
// The upper boundary stays on the original lash, so its silhouette is retained.
const LEFT_BLINK_EYE = 'M367 503 C398 489 433 479 466 480 C482 480 494 483 503 490 C504 515 491 535 471 543 C449 553 423 552 403 545 C384 536 375 522 367 503Z';
const RIGHT_BLINK_EYE = 'M604 475 C624 454 653 445 683 440 C703 437 720 436 733 437 C734 463 727 484 711 497 C694 508 673 511 649 510 C625 509 612 498 604 475Z';

export default function Character({ className = '', paused = false, src = '/images/diego-character.png' }: CharacterProps) {
  const root = useRef<HTMLDivElement>(null);
  const artwork = useRef<HTMLDivElement>(null);
  const eyes = useRef<SVGSVGElement>(null);
  const leftIris = useRef<SVGGElement>(null);
  const rightIris = useRef<SVGGElement>(null);
  const blinkOverlay = useRef<SVGSVGElement>(null);
  const leftLid = useRef<SVGPathElement>(null);
  const rightLid = useRef<SVGPathElement>(null);
  const uid = `diego-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  useGSAP(() => {
    if (paused || !root.current || !artwork.current || !eyes.current || !leftIris.current || !rightIris.current) return;

    const element = root.current;
    const art = artwork.current;
    const overlay = eyes.current;
    const left = leftIris.current;
    const right = rightIris.current;
    const media = gsap.matchMedia();

    media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const options = { duration: 0.38, ease: 'power3.out' };
      const leftX = gsap.quickTo(left, 'x', options);
      const leftY = gsap.quickTo(left, 'y', options);
      const rightX = gsap.quickTo(right, 'x', options);
      const rightY = gsap.quickTo(right, 'y', options);
      const rotation = gsap.quickTo(art, 'rotation', { duration: 0.65, ease: 'power3.out' });
      const opacity = gsap.quickTo(overlay, 'opacity', {
        duration: 0.16,
        ease: 'power2.out',
        onComplete: () => {
          if (element.dataset.gaze !== 'tracking') art.style.removeProperty('will-change');
        },
      });
      const setters = [leftX, leftY, rightX, rightY, rotation, opacity];
      let frame = 0;
      let visible = false;
      let listening = false;
      let pointerX = 0;
      let pointerY = 0;

      const clamp = (value: number) => Math.max(-1, Math.min(1, value));

      const reset = (immediate = false) => {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        element.dataset.gaze = 'idle';
        setters.forEach(setter => {
          setter(0);
          if (immediate) setter.tween.progress(1).pause();
        });
        if (immediate) art.style.removeProperty('will-change');
      };

      const update = () => {
        frame = 0;
        if (!listening) return;
        const bounds = element.getBoundingClientRect();
        if (!bounds.width || !bounds.height) return;

        // Match the image's object-fit and SVG's preserveAspectRatio exactly.
        const scale = Math.min(bounds.width / PORTRAIT_WIDTH, bounds.height / PORTRAIT_HEIGHT);
        const originX = bounds.left + (bounds.width - PORTRAIT_WIDTH * scale) / 2;
        const originY = bounds.top + (bounds.height - PORTRAIT_HEIGHT * scale) / 2;
        const localX = (pointerX - originX) / scale;
        const localY = (pointerY - originY) / scale;

        // The original irises already look right. Recenter their animated pose
        // inside each opening before applying a shared direction to both eyes.
        // A common gaze origin prevents the eyes crossing near the nose.
        const horizontal = clamp((localX - GAZE_ORIGIN.x) / 360);
        const vertical = clamp((localY - GAZE_ORIGIN.y) / 420);
        const gazeX = horizontal * GAZE_HORIZONTAL_RANGE;
        // Follow the slight diagonal of the face while retaining the lazy lids.
        const gazeY = 4.5 - horizontal * 4 + vertical * 7;

        leftX(-26 + gazeX);
        rightX(-24 + gazeX);
        leftY(gazeY);
        rightY(gazeY);
        rotation(clamp((localX - PORTRAIT_WIDTH / 2) / PORTRAIT_WIDTH) * 0.65);

        if (element.dataset.gaze !== 'tracking') {
          element.dataset.gaze = 'tracking';
          art.style.willChange = 'transform';
          opacity(1);
        }
      };

      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (!frame) frame = requestAnimationFrame(update);
      };
      const onPointerLeave = () => reset();
      const onBlur = () => reset(true);

      const stop = () => {
        if (listening) {
          window.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('blur', onBlur);
          document.documentElement.removeEventListener('pointerleave', onPointerLeave);
          listening = false;
        }
        reset(true);
      };

      const sync = () => {
        if (!visible || document.hidden) {
          stop();
          return;
        }
        if (listening) return;
        listening = true;
        window.addEventListener('pointermove', onPointerMove, { passive: true });
        window.addEventListener('blur', onBlur);
        document.documentElement.addEventListener('pointerleave', onPointerLeave);
      };

      const observer = new IntersectionObserver(entries => {
        visible = entries.some(entry => entry.isIntersecting && entry.intersectionRatio > 0.02);
        sync();
      }, { threshold: [0, 0.02] });

      observer.observe(element);
      document.addEventListener('visibilitychange', sync);

      return () => {
        observer.disconnect();
        document.removeEventListener('visibilitychange', sync);
        stop();
      };
    });

    return () => media.revert();
  }, { scope: root, dependencies: [paused], revertOnUpdate: true });

  useGSAP(() => {
    if (paused || !root.current || !blinkOverlay.current || !leftLid.current || !rightLid.current) return;

    const element = root.current;
    const overlay = blinkOverlay.current;
    const left = leftLid.current;
    const right = rightLid.current;
    const media = gsap.matchMedia();

    // Blinking is independent of pointer tracking, so touch devices can blink
    // without attaching pointer listeners or keeping a requestAnimationFrame loop.
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const state = { amount: 0 };
      let timer: ReturnType<typeof setTimeout> | undefined;
      let visible = false;
      let running = false;

      const render = () => {
        const p = state.amount;
        const between = (open: number, closed: number) => open + (closed - open) * p;
        // The lower lids meet the existing upper lashes. Their curves are
        // clipped to the original openings, keeping the illustrated outline.
        left.setAttribute('d', `M367 503 C398 ${between(560, 489)} 433 ${between(575, 479)} 466 ${between(560, 480)} C482 ${between(550, 480)} 494 ${between(525, 483)} 503 490 L510 580H359Z`);
        right.setAttribute('d', `M604 475 C624 ${between(525, 454)} 653 ${between(535, 445)} 683 ${between(525, 440)} C703 ${between(515, 437)} 720 ${between(495, 436)} 733 437 L742 548H596Z`);
        overlay.style.opacity = p > 0 ? '1' : '0';
        element.dataset.blink = p > 0 ? 'blinking' : 'open';
        element.dataset.blinkProgress = p.toFixed(3);
      };

      const schedule = () => {
        if (timer !== undefined) clearTimeout(timer);
        timer = undefined;
        if (!running) return;
        timer = setTimeout(() => {
          timer = undefined;
          if (running) blink.restart();
        }, 4000 + Math.random() * 3000);
      };

      const blink = gsap.timeline({ paused: true, onComplete: schedule })
        .to(state, { amount: 1, duration: 0.09, ease: 'power2.in', onUpdate: render })
        .to(state, { amount: 1, duration: 0.035 })
        .to(state, { amount: 0, duration: 0.15, ease: 'power2.out', onUpdate: render });

      const reset = () => {
        if (timer !== undefined) clearTimeout(timer);
        timer = undefined;
        blink.pause(0);
        state.amount = 0;
        render();
      };

      const sync = () => {
        const next = visible && !document.hidden;
        if (next === running) return;
        running = next;
        if (running) schedule();
        else reset();
      };

      const observer = new IntersectionObserver(entries => {
        visible = entries.some(entry => entry.isIntersecting && entry.intersectionRatio > 0.02);
        sync();
      }, { threshold: [0, 0.02] });

      observer.observe(element);
      document.addEventListener('visibilitychange', sync);

      return () => {
        running = false;
        observer.disconnect();
        document.removeEventListener('visibilitychange', sync);
        reset();
      };
    });

    return () => media.revert();
  }, { scope: root, dependencies: [paused], revertOnUpdate: true });

  return (
    <div ref={root} className={`character ${className}`.trim()} data-gaze="idle" data-blink="open" data-blink-progress="0">
      <div ref={artwork} className="character__art">
        <img
          className="character__image"
          src={src}
          width={PORTRAIT_WIDTH}
          height={PORTRAIT_HEIGHT}
          alt="Diego Pérez, ilustrado con cabello oscuro, ojos ámbar y una remera a rayas."
          draggable={false}
          fetchPriority="high"
        />
        <svg
          ref={eyes}
          className="character__eyes"
          viewBox={`0 0 ${PORTRAIT_WIDTH} ${PORTRAIT_HEIGHT}`}
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <clipPath id={`${uid}-left`}><path d={LEFT_EYE} /></clipPath>
            <clipPath id={`${uid}-right`}><path d={RIGHT_EYE} /></clipPath>
            <linearGradient id={`${uid}-white`} x1="0" y1="0" x2="0.35" y2="1">
              <stop offset="0" stopColor="#dcb69f" />
              <stop offset="0.32" stopColor="#f5d5b7" />
              <stop offset="1" stopColor="#ffe3bf" />
            </linearGradient>
            <linearGradient id={`${uid}-amber`} x1="0" y1="0" x2="0.25" y2="1">
              <stop offset="0" stopColor="#e87900" />
              <stop offset="0.4" stopColor="#ff9500" />
              <stop offset="1" stopColor="#ffad06" />
            </linearGradient>
            <linearGradient id={`${uid}-pupil`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#241719" />
              <stop offset="1" stopColor="#301b1c" />
            </linearGradient>
          </defs>
          <g clipPath={`url(#${uid}-left)`}>
            <path d={LEFT_EYE} fill={`url(#${uid}-white)`} />
            <path d="M367 520 Q420 495 503 501 L505 554H367Z" fill="#ffe2bf" opacity="0.55" />
            <g ref={leftIris}>
              <ellipse cx="464.5" cy="495.5" rx="36.5" ry="40.5" fill={`url(#${uid}-amber)`} />
              <ellipse cx="467.5" cy="485" rx="23" ry="23.5" fill={`url(#${uid}-pupil)`} />
              <path d="M429 496 Q427 503 432 508" fill="none" stroke="#fff3db" strokeWidth="2.8" strokeLinecap="round" opacity="0.85" />
            </g>
          </g>
          <g clipPath={`url(#${uid}-right)`}>
            <path d={RIGHT_EYE} fill={`url(#${uid}-white)`} />
            <path d="M603 484 Q657 452 737 459 L737 514H603Z" fill="#ffe2bf" opacity="0.55" />
            <g ref={rightIris}>
              <ellipse cx="694.5" cy="454.5" rx="36" ry="40" fill={`url(#${uid}-amber)`} />
              <ellipse cx="697" cy="442" rx="22.5" ry="24" fill={`url(#${uid}-pupil)`} />
              <path d="M659 462 Q657 468 662 472" fill="none" stroke="#fff3db" strokeWidth="2.8" strokeLinecap="round" opacity="0.85" />
            </g>
          </g>
        </svg>
        <svg
          ref={blinkOverlay}
          className="character__blink"
          viewBox={`0 0 ${PORTRAIT_WIDTH} ${PORTRAIT_HEIGHT}`}
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <clipPath id={`${uid}-blink-left`}><path d={LEFT_BLINK_EYE} /></clipPath>
            <clipPath id={`${uid}-blink-right`}><path d={RIGHT_BLINK_EYE} /></clipPath>
            <linearGradient id={`${uid}-lid-left`} gradientUnits="userSpaceOnUse" x1="425" y1="477" x2="447" y2="549">
              <stop stopColor="#f6a888" />
              <stop offset="1" stopColor="#ffbb95" />
            </linearGradient>
            <linearGradient id={`${uid}-lid-right`} gradientUnits="userSpaceOnUse" x1="665" y1="442" x2="678" y2="507">
              <stop stopColor="#f7ac89" />
              <stop offset="1" stopColor="#ffbd97" />
            </linearGradient>
          </defs>
          <g clipPath={`url(#${uid}-blink-left)`}><path ref={leftLid} fill={`url(#${uid}-lid-left)`} /></g>
          <g clipPath={`url(#${uid}-blink-right)`}><path ref={rightLid} fill={`url(#${uid}-lid-right)`} /></g>
        </svg>
      </div>
    </div>
  );
}
