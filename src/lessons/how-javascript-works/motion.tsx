import type { ReactNode } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { EASE_IN_OUT, EASE_OUT, msToFrames, progressAt, svgScaleAround } from "../../zen/motion";
import type { DrawCueSpec, HjwCueSpec, PopCenter, PopCueSpec, WipeCueSpec } from "./data";

const DRAW_PATH_LENGTH = 1000;

interface HjwWipeProps {
  readonly cue: WipeCueSpec;
  readonly children: ReactNode;
}

interface HjwDrawBaseProps {
  readonly cue: DrawCueSpec;
  readonly stroke: string;
  readonly strokeWidth: number;
  readonly strokeLinecap?: "butt" | "round" | "square";
  readonly strokeLinejoin?: "miter" | "round" | "bevel";
  readonly fill?: string;
  readonly filter?: string;
}

interface HjwDrawPathProps extends HjwDrawBaseProps {
  readonly d: string;
}

interface HjwDrawRectProps extends HjwDrawBaseProps {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly rx?: number;
}

interface HjwPopProps {
  readonly cue: PopCueSpec;
  readonly center: PopCenter;
  readonly baseTransform?: string;
  readonly children: ReactNode;
}

function useCueState(cue: HjwCueSpec, easing: (input: number) => number) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startFrame = msToFrames(cue.startMs, fps);
  const durationFrames = msToFrames(cue.durationMs, fps);
  const isHidden = durationFrames <= 0 ? frame < startFrame : frame <= startFrame;
  const isDone = frame >= startFrame + durationFrames;
  const eased = progressAt(frame, startFrame, durationFrames, easing);
  return { eased, isHidden, isDone };
}

function useDrawStroke(cue: DrawCueSpec) {
  const { eased, isHidden } = useCueState(cue, EASE_IN_OUT);
  return {
    pathLength: DRAW_PATH_LENGTH,
    opacity: isHidden ? 0 : 1,
    strokeDasharray: DRAW_PATH_LENGTH,
    strokeDashoffset: Number(((1 - eased) * DRAW_PATH_LENGTH).toFixed(1)),
  };
}

export function HjwWipe({ cue, children }: HjwWipeProps) {
  const { eased, isHidden, isDone } = useCueState(cue, EASE_OUT);
  const opacity = isHidden ? 0 : 1;
  const clipPath = isDone ? "none" : `inset(-12% ${((1 - eased) * 100).toFixed(2)}% -18% -4%)`;
  return <g style={{ opacity, clipPath }}>{children}</g>;
}

export function HjwDrawPath({
  cue,
  d,
  stroke,
  strokeWidth,
  strokeLinecap,
  strokeLinejoin,
  fill = "none",
  filter,
}: HjwDrawPathProps) {
  const strokeState = useDrawStroke(cue);
  return (
    <path
      d={d}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap={strokeLinecap}
      strokeLinejoin={strokeLinejoin}
      filter={filter}
      {...strokeState}
    />
  );
}

export function HjwDrawRect({
  cue,
  x,
  y,
  width,
  height,
  rx,
  stroke,
  strokeWidth,
  strokeLinecap,
  strokeLinejoin,
  fill = "none",
  filter,
}: HjwDrawRectProps) {
  const strokeState = useDrawStroke(cue);
  return (
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={rx}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap={strokeLinecap}
      strokeLinejoin={strokeLinejoin}
      filter={filter}
      {...strokeState}
    />
  );
}

export function HjwPop({ cue, center, baseTransform, children }: HjwPopProps) {
  const { eased, isHidden, isDone } = useCueState(cue, EASE_OUT);
  const opacity = Number(eased.toFixed(3));
  let transform = baseTransform;
  if (!isHidden && !isDone) {
    const dy = ((1 - eased) * 8).toFixed(2);
    const scale = 0.96 + 0.04 * eased;
    const motionTransform = `translate(0, ${dy}) ${svgScaleAround(center.cx, center.cy, scale)}`;
    transform = baseTransform ? `${baseTransform} ${motionTransform}` : motionTransform;
  }
  return (
    <g opacity={opacity} transform={transform}>
      {children}
    </g>
  );
}
