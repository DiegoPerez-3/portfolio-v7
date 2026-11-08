"use client";

// Adapted from React Bits GlareHover, copyright (c) 2026 David Haz.
// Upstream light profiles with a CSS-only sweep: no pointer tracking or RAF.
import { useMemo, type CSSProperties, type HTMLAttributes } from "react";
import { useMotionPreference } from "./useMotionPreference";
import "./GlareHover.css";

type Variant = "streak" | "twin" | "sheen";
export interface GlareHoverProps extends HTMLAttributes<HTMLDivElement> {
  disabled?: boolean;
  width?: string;
  height?: string;
  background?: string;
  borderRadius?: string;
  borderColor?: string;
  glareColor?: string;
  glareOpacity?: number;
  glareAngle?: number;
  glareSize?: number;
  softness?: number;
  variant?: Variant;
  blendMode?: CSSProperties["mixBlendMode"];
  transitionDuration?: number;
  containerClassName?: string;
}
const smootherstep = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
const bump = (t: number, center: number, half: number) => {
  const distance = Math.abs(t - center);
  return distance >= half ? 0 : smootherstep(1 - distance / half);
};
const profiles: Record<Variant, (t: number, softness: number) => number> = {
  streak: (t, softness) =>
    bump(t, 0.5, 0.06 + 0.16 * softness) + 0.32 * bump(t, 0.5, 0.5),
  twin: (t, softness) =>
    bump(t, 0.36, 0.08 + 0.18 * softness) +
    0.85 * bump(t, 0.7, 0.03 + 0.06 * softness) +
    0.26 * bump(t, 0.5, 0.5),
  sheen: (t, softness) =>
    0.55 * bump(t, 0.5, 0.25 + 0.25 * softness) + 0.3 * bump(t, 0.5, 0.5),
};

export default function GlareHover({
  children,
  disabled = false,
  width = "auto",
  height = "auto",
  background = "transparent",
  borderRadius = "0px",
  borderColor = "transparent",
  glareColor = "#ffffff",
  glareOpacity = 0.3,
  glareAngle = -35,
  glareSize = 35,
  softness = 0.6,
  variant = "streak",
  blendMode = "screen",
  transitionDuration = 750,
  className = "",
  containerClassName = "",
  style,
  ...props
}: GlareHoverProps) {
  const reduceMotion = useMotionPreference();
  const gradient = useMemo(() => {
    const profile = profiles[variant];
    const stops = Array.from({ length: 33 }, (_, index) => {
      const t = index / 32;
      const alpha =
        Math.round(
          Math.min(1, Math.max(0, profile(t, softness) * glareOpacity)) * 1000,
        ) / 10;
      return `color-mix(in srgb, ${glareColor} ${alpha}%, transparent) ${(t * 100).toFixed(1)}%`;
    });
    return `linear-gradient(90deg, ${stops.join(", ")})`;
  }, [glareColor, glareOpacity, variant, softness]);

  return (
    <div
      className={`rb-glare-hover ${containerClassName} ${className}`.trim()}
      data-glare-disabled={disabled || reduceMotion ? "true" : undefined}
      style={
        {
          "--rb-gh-width": width,
          "--rb-gh-height": height,
          "--rb-gh-bg": background,
          "--rb-gh-radius": borderRadius,
          "--rb-gh-border": borderColor,
          "--rb-gh-glare": gradient,
          "--rb-gh-angle": `${glareAngle}deg`,
          "--rb-gh-size": `${Math.max(10, Math.min(glareSize, 100))}%`,
          "--rb-gh-travel": `${30000 / Math.max(10, Math.min(glareSize, 100))}%`,
          "--rb-gh-duration": `${Math.max(150, transitionDuration)}ms`,
          "--rb-gh-blend": blendMode,
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      {children}
      <span className="rb-glare-hover__light" aria-hidden="true">
        <span className="rb-glare-hover__band" />
      </span>
    </div>
  );
}
