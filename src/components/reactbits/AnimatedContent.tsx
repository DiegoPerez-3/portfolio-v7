"use client";

// Adapted from React Bits AnimatedContent, copyright (c) 2026 David Haz.
// Source and full license: THIRD_PARTY_NOTICES.md and ./LICENSE.md.
import { useEffect, useLayoutEffect, useRef, type HTMLAttributes } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionPreference } from "./useMotionPreference";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);
const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface AnimatedContentProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "onAnimationStart"
> {
  container?: Element | string | null;
  containerClassName?: string;
  disabled?: boolean;
  distance?: number;
  mobileDistance?: number;
  direction?: "vertical" | "horizontal";
  reverse?: boolean;
  duration?: number;
  ease?: string;
  initialOpacity?: number;
  animateOpacity?: boolean;
  scale?: number;
  threshold?: number;
  delay?: number;
  stagger?: number;
  staggerFrom?: "start" | "end" | "center" | "edges" | "random";
  trigger?: "scroll" | "mount";
  once?: boolean;
  onStart?: () => void;
  onComplete?: () => void;
}

export default function AnimatedContent({
  children,
  container,
  containerClassName = "",
  disabled = false,
  distance = 56,
  mobileDistance = 18,
  direction = "vertical",
  reverse = false,
  duration = 0.8,
  ease = "power3.out",
  initialOpacity = 0,
  animateOpacity = true,
  scale = 1,
  threshold = 0.12,
  delay = 0,
  stagger = 0,
  staggerFrom = "start",
  trigger = "scroll",
  once = true,
  onStart,
  onComplete,
  className = "",
  style,
  ...props
}: AnimatedContentProps) {
  const ref = useRef<HTMLDivElement>(null);
  const completed = useRef(false);
  const callbacks = useRef({ onStart, onComplete });
  callbacks.current = { onStart, onComplete };
  const reduceMotion = useMotionPreference();

  useIsoLayoutEffect(() => {
    const element = ref.current;
    if (!element || disabled || reduceMotion || (once && completed.current))
      return;
    const scroller =
      typeof container === "string"
        ? document.querySelector(container)
        : container;
    const media = gsap.matchMedia();

    media.add(
      { small: "(max-width: 767px), (pointer: coarse)", all: "all" },
      (context) => {
        if (once && completed.current) return;
        const small = Boolean(context.conditions?.small);
        const targets =
          stagger > 0 && element.children.length
            ? Array.from(element.children)
            : [element];
        const axis = small ? "y" : direction === "horizontal" ? "x" : "y";
        const amount = small
          ? Math.min(Math.abs(distance), Math.abs(mobileDistance))
          : distance;
        const from = {
          [axis]: amount * (reverse ? -1 : 1),
          scale: small ? 1 : scale,
          opacity: animateOpacity ? initialOpacity : 1,
        };
        const to: gsap.TweenVars = {
          [axis]: 0,
          scale: 1,
          opacity: 1,
          duration: small ? Math.min(duration, 0.6) : duration,
          delay: small ? Math.min(delay, 0.12) : delay,
          ease,
          stagger:
            stagger > 0
              ? {
                  each: small ? Math.min(stagger, 0.06) : stagger,
                  from: staggerFrom,
                }
              : undefined,
          onStart: () => callbacks.current.onStart?.(),
          onComplete: () => {
            completed.current = true;
            gsap.set(targets, { clearProps: "transform,opacity" });
            callbacks.current.onComplete?.();
          },
        };
        if (trigger === "scroll") {
          to.scrollTrigger = {
            trigger: element,
            scroller: scroller || undefined,
            start: `clamp(top ${(1 - Math.max(0, Math.min(threshold, 0.9))) * 100}%)`,
            once,
            toggleActions: once
              ? "play none none none"
              : "play none none reverse",
          };
        }
        const entrance = gsap.fromTo(targets, from, to);
        // Keyboard navigation must never wait for a decorative entrance.
        const finishOnFocus = () => entrance.progress(1);
        element.addEventListener("focusin", finishOnFocus);
        return () => element.removeEventListener("focusin", finishOnFocus);
      },
      element,
    );

    return () => media.revert();
  }, [
    container,
    disabled,
    reduceMotion,
    distance,
    mobileDistance,
    direction,
    reverse,
    duration,
    ease,
    initialOpacity,
    animateOpacity,
    scale,
    threshold,
    delay,
    stagger,
    staggerFrom,
    trigger,
    once,
  ]);

  // The initial HTML deliberately has no hidden state: it works without hydration.
  return (
    <div
      ref={ref}
      className={`${className} ${containerClassName}`.trim()}
      style={style}
      {...props}
    >
      {children}
    </div>
  );
}
