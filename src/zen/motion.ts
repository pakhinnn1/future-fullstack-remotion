import type { CSSProperties } from "react";
import { Easing, interpolate } from "remotion";

export const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);
export const EASE_IN_OUT = Easing.bezier(0.77, 0, 0.175, 1);
export const EASE_DRAW = Easing.bezier(0.645, 0.045, 0.355, 1);
export const EASE_POP = Easing.bezier(0.34, 1.56, 0.64, 1);

const CLAMP = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

const POP_STAGGER_FRAMES = [0, 2, 3, 4] as const;

export function progressAt(
  frame: number,
  startFrame: number,
  durationFrames: number,
  easing: (input: number) => number = EASE_OUT,
): number {
  if (durationFrames <= 0) {
    return frame >= startFrame ? 1 : 0;
  }
  return interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    ...CLAMP,
    easing,
  });
}

export function wipeRevealStyle(
  frame: number,
  startFrame: number,
  durationFrames = 16,
): CSSProperties {
  const clipT = progressAt(frame, startFrame, durationFrames, EASE_IN_OUT);
  const opacity = progressAt(frame, startFrame, 6, EASE_OUT);
  const rightInset = interpolate(clipT, [0, 1], [100, -4]);
  return {
    clipPath: `inset(-8% ${rightInset.toFixed(2)}% -8% -4%)`,
    opacity,
  };
}

export function fadeRiseStyle(
  frame: number,
  startFrame: number,
  durationFrames = 8,
  offsetY = 8,
  startScale = 0.97,
): CSSProperties {
  const t = progressAt(frame, startFrame, durationFrames, EASE_OUT);
  const y = interpolate(t, [0, 1], [offsetY, 0]);
  const scale = interpolate(t, [0, 1], [startScale, 1]);
  return {
    opacity: t,
    transform: `translateY(${y.toFixed(2)}px) scale(${scale.toFixed(4)})`,
  };
}

export function popScoreStyle(frame: number, startFrame: number, staggerIndex = 0): CSSProperties {
  const delay = POP_STAGGER_FRAMES[staggerIndex] ?? 4;
  const t = progressAt(frame, startFrame + delay, 7, EASE_OUT);
  const scale = interpolate(t, [0, 1], [0.95, 1]);
  const yPct = interpolate(t, [0, 1], [10, 0]);
  return {
    opacity: t,
    transform: `scale(${scale.toFixed(4)}) translateY(${yPct.toFixed(2)}%)`,
  };
}

export function strokeDashOffset(
  frame: number,
  startFrame: number,
  durationFrames = 16,
  pathLength = 100,
): number {
  const t = progressAt(frame, startFrame, durationFrames, EASE_DRAW);
  return pathLength * (1 - t);
}

export function svgScaleAround(cx: number, cy: number, scale: number): string {
  const s = scale.toFixed(4);
  return `translate(${cx}, ${cy}) scale(${s}) translate(${-cx}, ${-cy})`;
}

export function msToFrames(ms: number, fps = 30): number {
  return Math.round((ms / 1000) * fps);
}
