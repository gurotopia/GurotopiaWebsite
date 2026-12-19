import { createElement, useRef, type ComponentPropsWithoutRef, type CSSProperties, type ElementType } from "react";
import { useSmoothCorners, type SmoothCornerOptions } from "@lisse/react";

// @note shared corner presets for lisse smooth corners
export const SMOOTH_LG = 26;
export const SMOOTH_MD = 20;
export const SMOOTH_SM = 16;
// @note superellipse ("squircle") is what makes the continuous corner actually visible:
// Figma-style point smoothing keeps the same silhouette as a plain circle at UI radii
export const SMOOTH_CURVE = "superellipse" as const;
export const SMOOTH_EXPONENT = 4;
export const SMOOTH_SMOOTHING = 0.65; // @note only used if the curve is overridden to "squircle"

// @note shared by <Smooth> and direct useSmoothCorners consumers (e.g. MDX code blocks)
export function smoothCornerOptions(radius: number): SmoothCornerOptions {
  return {
    radius,
    curve: SMOOTH_CURVE,
    exponent: SMOOTH_EXPONENT,
    smoothing: SMOOTH_SMOOTHING,
  };
}

const ROUNDED_RADIUS: Record<string, number> = {
  "rounded-sm": SMOOTH_SM,
  "rounded-md": SMOOTH_MD,
  "rounded-lg": SMOOTH_LG,
  "rounded-xl": SMOOTH_LG,
  "rounded-2xl": SMOOTH_LG,
  "rounded-3xl": SMOOTH_LG,
  "rounded-4xl": SMOOTH_LG,
};

// @note lets <Smooth className="rounded-md"> pick the matching radius automatically
function radiusFromClassName(className?: string): number | undefined {
  if (!className) return undefined;
  for (const token of className.split(/\s+/)) {
    if (token in ROUNDED_RADIUS) return ROUNDED_RADIUS[token];
  }
  return undefined;
}

type SmoothOwnProps = {
  cornerRadius?: number;
  style?: CSSProperties;
};

type SmoothProps<T extends ElementType> = SmoothOwnProps & {
  as?: T;
} & Omit<ComponentPropsWithoutRef<T>, keyof SmoothOwnProps | "as">;

// @note applies lisse smooth (squircle) corners to any element via clip-path
export function Smooth<T extends ElementType = "div">({
  as,
  cornerRadius,
  style,
  className,
  ...rest
}: SmoothProps<T>) {
  const ref = useRef<HTMLElement>(null);
  const radius = cornerRadius ?? radiusFromClassName(className) ?? SMOOTH_LG;
  const fallbackRadius = `${radius}px`;

  useSmoothCorners(ref, smoothCornerOptions(radius), {
    fallbackBorderRadius: fallbackRadius,
  });

  return createElement(as ?? "div", {
    ref,
    className,
    style: { borderRadius: fallbackRadius, ...style },
    ...rest,
  });
}
