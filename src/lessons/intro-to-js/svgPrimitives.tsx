import type { ReactNode } from "react";
import { interpolate, useCurrentFrame } from "remotion";
import {
  EASE_OUT,
  EASE_POP,
  msToFrames,
  progressAt,
  strokeDashOffset,
  svgScaleAround,
} from "../../zen/motion";
import { ZEN_FONTS, ZEN_VIDEO } from "../../zen/tokens";

function secToFrames(seconds: number): number {
  return msToFrames(seconds * 1000, ZEN_VIDEO.fps);
}

interface AnimPopProps {
  readonly delaySec: number;
  readonly cx: number;
  readonly cy: number;
  readonly durationSec?: number;
  readonly children: ReactNode;
}

export function AnimPop({ delaySec, cx, cy, durationSec = 0.44, children }: AnimPopProps) {
  const frame = useCurrentFrame();
  const startFrame = secToFrames(delaySec);
  const durationFrames = secToFrames(durationSec);
  const popT = progressAt(frame, startFrame, durationFrames, EASE_POP);
  const opacity = progressAt(frame, startFrame, Math.max(1, durationFrames * 0.7), EASE_OUT);
  const scale = interpolate(popT, [0, 1], [0.92, 1]);
  const offsetY = interpolate(popT, [0, 1], [8, 0]);
  return (
    <g
      opacity={opacity}
      transform={`translate(0, ${offsetY.toFixed(2)}) ${svgScaleAround(cx, cy, scale)}`}
    >
      {children}
    </g>
  );
}

interface AnimRiseProps {
  readonly delaySec: number;
  readonly durationSec?: number;
  readonly offsetY?: number;
  readonly children: ReactNode;
}

export function AnimRise({ delaySec, durationSec = 0.38, offsetY = 14, children }: AnimRiseProps) {
  const frame = useCurrentFrame();
  const t = progressAt(frame, secToFrames(delaySec), secToFrames(durationSec), EASE_OUT);
  const y = interpolate(t, [0, 1], [offsetY, 0]);
  return (
    <g opacity={t} transform={`translate(0, ${y.toFixed(2)})`}>
      {children}
    </g>
  );
}

interface AnimFadeProps {
  readonly delaySec: number;
  readonly durationSec?: number;
  readonly children: ReactNode;
}

export function AnimFade({ delaySec, durationSec = 0.3, children }: AnimFadeProps) {
  const frame = useCurrentFrame();
  const opacity = progressAt(frame, secToFrames(delaySec), secToFrames(durationSec), EASE_OUT);
  return <g opacity={opacity}>{children}</g>;
}

export interface DrawStrokeProps {
  readonly strokeDasharray: number;
  readonly strokeDashoffset: number;
  readonly opacity: number;
}

export function drawStrokeProps(
  frame: number,
  delaySec: number,
  durationSec: number,
  length: number,
): DrawStrokeProps {
  const startFrame = secToFrames(delaySec);
  const durationFrames = secToFrames(durationSec);
  const dashOffset = strokeDashOffset(frame, startFrame, durationFrames, length);
  const opacity =
    frame < startFrame
      ? 0
      : interpolate(
          progressAt(frame, startFrame, Math.max(1, durationFrames * 0.1), EASE_OUT),
          [0, 1],
          [0.2, 1],
        );
  return {
    strokeDasharray: length,
    strokeDashoffset: dashOffset,
    opacity,
  };
}

interface AnimDrawPathProps {
  readonly d: string;
  readonly stroke: string;
  readonly strokeWidth: number;
  readonly length: number;
  readonly delaySec: number;
  readonly durationSec?: number;
  readonly strokeLinecap?: "butt" | "round" | "square";
  readonly strokeLinejoin?: "miter" | "round" | "bevel";
  readonly filter?: string;
}

export function AnimDrawPath({
  d,
  stroke,
  strokeWidth,
  length,
  delaySec,
  durationSec = 0.52,
  strokeLinecap,
  strokeLinejoin,
  filter,
}: AnimDrawPathProps) {
  const frame = useCurrentFrame();
  return (
    <path
      d={d}
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap={strokeLinecap}
      strokeLinejoin={strokeLinejoin}
      filter={filter}
      {...drawStrokeProps(frame, delaySec, durationSec, length)}
    />
  );
}

interface AnimDrawLineProps {
  readonly x1: number;
  readonly y1: number;
  readonly x2: number;
  readonly y2: number;
  readonly stroke: string;
  readonly strokeWidth: number;
  readonly length: number;
  readonly delaySec: number;
  readonly durationSec?: number;
  readonly strokeLinecap?: "butt" | "round" | "square";
  readonly filter?: string;
}

export function AnimDrawLine({
  x1,
  y1,
  x2,
  y2,
  stroke,
  strokeWidth,
  length,
  delaySec,
  durationSec = 0.52,
  strokeLinecap,
  filter,
}: AnimDrawLineProps) {
  const frame = useCurrentFrame();
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap={strokeLinecap}
      filter={filter}
      {...drawStrokeProps(frame, delaySec, durationSec, length)}
    />
  );
}

interface BadgeProps {
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
}

export function Html5Badge({ x, y, scale = 1 }: BadgeProps) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <polygon
        points="-32,-38 32,-38 26,28 0,38 -26,28"
        fill="#DCD0FF"
        stroke="#6E44E6"
        strokeWidth={4.5}
        strokeLinejoin="round"
      />
      <path
        d="M-16,-20 L17,-20 L15,-8 L-4,-8 L-3,3 L14,3 L11,22 L0,26 L-12,22 L-13,13 L-3,13 L-2,16 L4,16 L5,11 L-14,11 Z"
        fill="#FFFFFF"
        stroke="#6E44E6"
        strokeWidth={3.2}
        strokeLinejoin="round"
      />
    </g>
  );
}

export function Css3Badge({ x, y, scale = 1 }: BadgeProps) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <polygon
        points="-32,-38 32,-38 26,28 0,38 -26,28"
        fill="#CDE7FF"
        stroke="#1E75CC"
        strokeWidth={4.5}
        strokeLinejoin="round"
      />
      <path
        d="M-16,-20 L17,-20 L15,-8 L-2,-8 L-2,1 L14,1 L11,22 L0,26 L-12,22 L-13,13 L-3,13 L-2,16 L4,16 L5,10 L-13,10 L-14,1 L4,1 L5,-8 L-15,-8 Z"
        fill="#FFFFFF"
        stroke="#1E75CC"
        strokeWidth={3.2}
        strokeLinejoin="round"
      />
    </g>
  );
}

export function JsBadge({ x, y, scale = 1 }: BadgeProps) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <rect
        x={-34}
        y={-34}
        width={68}
        height={68}
        rx={4}
        fill="#FFFFFF"
        stroke="#2D9E45"
        strokeWidth={4.5}
      />
      <text
        x={6}
        y={22}
        textAnchor="middle"
        fontFamily={ZEN_FONTS.ui}
        fontWeight={900}
        fontSize={36}
        fill="#66D97A"
        stroke="#2D9E45"
        strokeWidth={2.2}
      >
        JS
      </text>
    </g>
  );
}

interface MultiLineTextProps {
  readonly lines: readonly string[];
  readonly x: number;
  readonly y: number;
  readonly lineHeight: number;
  readonly className: string;
  readonly fill: string;
  readonly fontSize: number;
  readonly textAnchor?: "start" | "middle" | "end";
  readonly delaySec?: number;
}

export function MultiLineText({
  lines,
  x,
  y,
  lineHeight,
  className,
  fill,
  fontSize,
  textAnchor = "middle",
  delaySec,
}: MultiLineTextProps) {
  const nodes = lines.map((line, index) => (
    <text
      key={`${index}-${line}`}
      x={x}
      y={y + index * lineHeight}
      textAnchor={textAnchor}
      className={className}
      fill={fill}
      fontSize={fontSize}
    >
      {line}
    </text>
  ));
  if (delaySec === undefined) {
    return <>{nodes}</>;
  }
  return <AnimFade delaySec={delaySec}>{nodes}</AnimFade>;
}
