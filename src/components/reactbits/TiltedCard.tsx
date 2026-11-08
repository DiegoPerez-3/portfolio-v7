'use client';

// Adapted from React Bits TiltedCard, copyright (c) 2026 David Haz.
// Retains the upstream pointer normalization and damped spring integrator.
// Source and license: THIRD_PARTY_NOTICES.md and ./LICENSE.md.
import { useEffect, useRef, useSyncExternalStore, type CSSProperties, type HTMLAttributes } from 'react';
import { useMotionPreference } from './useMotionPreference';
import './TiltedCard.css';

export interface TiltedCardProps extends HTMLAttributes<HTMLDivElement> {
  disabled?: boolean;
  rotateAmplitude?: number;
  scaleOnHover?: number;
  perspective?: number;
  smoothness?: number;
  bodyClassName?: string;
  bodyStyle?: CSSProperties;
}

const fineQuery = '(hover: hover) and (pointer: fine)';
const subscribeFinePointer = (notify: () => void) => {
  const media = window.matchMedia(fineQuery);
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
};
const readFinePointer = () => window.matchMedia(fineQuery).matches;
const serverFinePointer = () => false;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

// Upstream TiltedCard's damped spring, with a finite settling threshold.
const step = (state: Record<string, number>, key: string, target: number, omega: number, zeta: number, dt: number) => {
  const velocity = `v${key}`;
  const steps = Math.max(1, Math.ceil(dt / (1 / 240)));
  const h = dt / steps;
  for (let index = 0; index < steps; index++) {
    state[velocity] += (omega * omega * (target - state[key]) - 2 * zeta * omega * state[velocity]) * h;
    state[key] += state[velocity] * h;
  }
  const settled = Math.abs(target - state[key]) < 0.001 && Math.abs(state[velocity]) < 0.01;
  if (settled) {
    state[key] = target;
    state[velocity] = 0;
  }
  return !settled;
};

export default function TiltedCard({
  children, disabled = false, rotateAmplitude = 5, scaleOnHover = 1.02,
  perspective = 1000, smoothness = 0.35, className = '', bodyClassName = '',
  style, bodyStyle, ...props
}: TiltedCardProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const wakeRef = useRef<(() => void) | null>(null);
  const reduceMotion = useMotionPreference();
  const finePointer = useSyncExternalStore(subscribeFinePointer, readFinePointer, serverFinePointer);
  const settingsRef = useRef({ rotateAmplitude, scaleOnHover, smoothness });
  settingsRef.current = {
    rotateAmplitude: clamp(rotateAmplitude, 0, 12),
    scaleOnHover: clamp(scaleOnHover, 1, 1.08),
    smoothness: clamp(smoothness, 0, 1),
  };
  const enabled = !disabled && !reduceMotion && finePointer;

  useEffect(() => {
    const root = rootRef.current;
    const body = bodyRef.current;
    if (!root || !body || !enabled) return;

    const state: Record<string, number> = { rx: 0, vrx: 0, ry: 0, vry: 0, scale: 1, vscale: 0 };
    const pointer = { nx: 0, ny: 0, inside: false };
    let frameId = 0;
    let lastTime = 0;
    let visible = true;
    let keyboardFocus = false;
    const originalTransform = body.style.transform;
    const originalWillChange = body.style.willChange;

    const reset = () => {
      cancelAnimationFrame(frameId);
      frameId = 0;
      lastTime = 0;
      pointer.inside = false;
      state.rx = state.vrx = state.ry = state.vry = state.vscale = 0;
      state.scale = 1;
      body.style.transform = originalTransform;
      body.style.willChange = originalWillChange;
      root.removeAttribute('data-tilt-active');
    };
    const frame = (now: number) => {
      frameId = 0;
      if (!visible || document.hidden || keyboardFocus) {
        reset();
        return;
      }
      const settings = settingsRef.current;
      const dt = clamp((now - lastTime) / 1000 || 1 / 60, 0, 0.05);
      lastTime = now;
      const omega = 20 * Math.pow(0.2, settings.smoothness);
      const zeta = 1 - 0.3 * settings.smoothness;
      let busy = step(state, 'rx', pointer.inside ? -pointer.ny * settings.rotateAmplitude : 0, omega, zeta, dt);
      busy = step(state, 'ry', pointer.inside ? pointer.nx * settings.rotateAmplitude : 0, omega, zeta, dt) || busy;
      busy = step(state, 'scale', pointer.inside ? settings.scaleOnHover : 1, omega, Math.max(0.85, zeta), dt) || busy;
      if (!busy && !pointer.inside) {
        reset();
        return;
      }
      const tilt = `rotateX(${state.rx.toFixed(3)}deg) rotateY(${state.ry.toFixed(3)}deg) scale(${state.scale.toFixed(4)})`;
      body.style.transform = originalTransform ? `${originalTransform} ${tilt}` : tilt;
      body.style.willChange = busy ? 'transform' : originalWillChange;
      if (busy) frameId = requestAnimationFrame(frame);
      else lastTime = 0;
    };
    const wake = () => {
      if (frameId || !visible || document.hidden || keyboardFocus) return;
      lastTime = performance.now();
      root.setAttribute('data-tilt-active', '');
      frameId = requestAnimationFrame(frame);
    };
    wakeRef.current = wake;

    const track = (event: PointerEvent) => {
      if ((event.pointerType !== 'mouse' && event.pointerType !== 'pen') || keyboardFocus || !visible) return;
      const rect = root.getBoundingClientRect();
      pointer.nx = clamp((event.clientX - rect.left - rect.width / 2) / Math.max(1, rect.width / 2), -1, 1);
      pointer.ny = clamp((event.clientY - rect.top - rect.height / 2) / Math.max(1, rect.height / 2), -1, 1);
      pointer.inside = true;
      wake();
    };
    const leave = () => {
      if (!pointer.inside) return;
      pointer.inside = false;
      wake();
    };
    const onFocus = (event: FocusEvent) => {
      keyboardFocus = event.target instanceof Element && event.target.matches(':focus-visible');
      if (keyboardFocus) reset();
    };
    const onBlur = (event: FocusEvent) => {
      if (!(event.relatedTarget instanceof Node) || !root.contains(event.relatedTarget)) keyboardFocus = false;
    };
    const onVisibility = () => { if (document.hidden) reset(); };
    const observer = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
      if (!visible) reset();
    }) : null;
    observer?.observe(root);
    root.addEventListener('pointerenter', track);
    root.addEventListener('pointermove', track, { passive: true });
    root.addEventListener('pointerleave', leave);
    root.addEventListener('pointercancel', reset);
    root.addEventListener('focusin', onFocus);
    root.addEventListener('focusout', onBlur);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', reset);

    return () => {
      reset();
      wakeRef.current = null;
      observer?.disconnect();
      root.removeEventListener('pointerenter', track);
      root.removeEventListener('pointermove', track);
      root.removeEventListener('pointerleave', leave);
      root.removeEventListener('pointercancel', reset);
      root.removeEventListener('focusin', onFocus);
      root.removeEventListener('focusout', onBlur);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', reset);
    };
  }, [enabled]);

  useEffect(() => { wakeRef.current?.(); }, [rotateAmplitude, scaleOnHover, smoothness]);

  return <div ref={rootRef} className={`rb-tilted-card ${className}`.trim()}
    data-tilt-disabled={enabled ? undefined : 'true'}
    style={{ '--rb-tilt-perspective': `${clamp(perspective, 600, 1800)}px`, ...style } as CSSProperties} {...props}>
    <div ref={bodyRef} className={`rb-tilted-card__body ${bodyClassName}`.trim()} style={bodyStyle}>{children}</div>
  </div>;
}
