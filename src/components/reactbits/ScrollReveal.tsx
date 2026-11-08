"use client";

// Adapted from React Bits ScrollReveal, copyright (c) 2026 David Haz.
// Keeps its sequential word-progress calculation; mobile uses one short entrance.
import {
  Children,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
  type RefObject,
} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionPreference } from "./useMotionPreference";
import "./ScrollReveal.css";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);
const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1);

export interface ScrollRevealProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  disabled?: boolean;
  tag?: "h1" | "h2" | "h3" | "p" | "div";
  scrollContainerRef?: RefObject<HTMLElement | null>;
  enableBlur?: boolean;
  baseOpacity?: number;
  baseRotation?: number;
  blurStrength?: number;
  baseOffset?: number;
  stagger?: number;
  smoothing?: number;
  mode?: "scrub" | "enter";
  duration?: number;
  containerClassName?: string;
  textClassName?: string;
  wordAnimationEnd?: string;
  style?: CSSProperties;
}

export default function ScrollReveal({
  children,
  disabled = false,
  tag: Tag = "h2",
  scrollContainerRef,
  enableBlur = false,
  baseOpacity = 0.22,
  baseRotation = 0,
  blurStrength = 4,
  baseOffset = 0,
  stagger = 0.05,
  smoothing = 0.25,
  mode = "scrub",
  duration = 0.8,
  containerClassName = "",
  textClassName = "",
  className = "",
  wordAnimationEnd = "bottom 45%",
  style,
  ...props
}: ScrollRevealProps) {
  const rootRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const mobileCompleted = useRef(false);
  const reduceMotion = useMotionPreference();
  const text = useMemo(() => {
    const parts = Children.toArray(children);
    return parts.every(
      (part) => typeof part === "string" || typeof part === "number",
    )
      ? parts.join("")
      : null;
  }, [children]);
  const words = useMemo(
    () =>
      text?.split(/(\s+)/).map((word, index) =>
        word.trim() === "" ? (
          word
        ) : (
          <span className="rb-scroll-reveal-word" key={index}>
            {word}
          </span>
        ),
      ),
    [text],
  );

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    const textElement = textRef.current;
    if (!root || !textElement || disabled || reduceMotion) return;
    if (scrollContainerRef && !scrollContainerRef.current) return;
    const scroller = scrollContainerRef?.current || undefined;
    const pieces = Array.from(
      root.querySelectorAll<HTMLElement>(".rb-scroll-reveal-word"),
    );
    const targets = pieces.length ? pieces : [textElement];
    const media = gsap.matchMedia();

    media.add(
      { small: "(max-width: 767px), (pointer: coarse)", all: "all" },
      (context) => {
        if (context.conditions?.small) {
          if (mobileCompleted.current) return;
          gsap.fromTo(
            textElement,
            { opacity: Math.max(0.45, clamp01(baseOpacity)), y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: Math.min(duration, 0.6),
              ease: "power2.out",
              scrollTrigger: {
                trigger: root,
                scroller,
                start: "clamp(top 90%)",
                once: true,
              },
              onComplete: () => {
                mobileCompleted.current = true;
                gsap.set(textElement, { clearProps: "opacity,transform" });
              },
            },
          );
          return;
        }

        // Original React Bits staggered progress engine, no permanent animation loop.
        const span = mode === "enter" ? Math.max(0.05, duration) : 0.5;
        const gap = Math.max(0, stagger);
        const total = span + Math.max(0, targets.length - 1) * gap;
        const state = { p: 0 };
        const last = targets.map(() => -1);
        const render = () => {
          const at = state.p * total;
          targets.forEach((piece, index) => {
            const progress = clamp01((at - index * gap) / span);
            if (progress === last[index]) return;
            last[index] = progress;
            piece.style.opacity =
              progress >= 1
                ? ""
                : String(baseOpacity + (1 - baseOpacity) * progress);
            piece.style.transform =
              baseOffset && progress < 1
                ? `translateY(${baseOffset * (1 - progress)}px)`
                : "";
            piece.style.filter =
              enableBlur && progress < 1
                ? `blur(${blurStrength * (1 - progress)}px)`
                : "";
          });
        };
        render();
        const end = wordAnimationEnd.startsWith("clamp(")
          ? wordAnimationEnd
          : `clamp(${wordAnimationEnd})`;
        gsap.to(state, {
          p: 1,
          duration: total,
          ease: "none",
          onUpdate: render,
          scrollTrigger: {
            trigger: root,
            scroller,
            start: "clamp(top 88%)",
            end,
            scrub:
              mode === "scrub" ? (smoothing > 0 ? smoothing : true) : false,
            once: mode === "enter",
            toggleActions: "play none none none",
          },
        });
        if (baseRotation)
          gsap.fromTo(
            root,
            { rotation: baseRotation, transformOrigin: "0% 50%" },
            {
              rotation: 0,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                scroller,
                start: "clamp(top 88%)",
                end,
                scrub: true,
              },
            },
          );
        return () =>
          targets.forEach((piece) => {
            piece.style.opacity = "";
            piece.style.transform = "";
            piece.style.filter = "";
          });
      },
      root,
    );

    return () => media.revert();
  }, [
    disabled,
    reduceMotion,
    scrollContainerRef,
    text,
    baseOpacity,
    baseRotation,
    baseOffset,
    enableBlur,
    blurStrength,
    stagger,
    smoothing,
    mode,
    duration,
    wordAnimationEnd,
  ]);

  return (
    <Tag
      ref={rootRef}
      className={`rb-scroll-reveal ${containerClassName} ${className}`.trim()}
      style={style}
      {...props}
    >
      {text !== null && (
        <span className="rb-scroll-reveal-accessible">{text}</span>
      )}
      <span
        ref={textRef}
        className={`rb-scroll-reveal-text ${textClassName}`.trim()}
        aria-hidden={text === null ? undefined : true}
      >
        {words ?? children}
      </span>
    </Tag>
  );
}
