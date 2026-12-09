import type { CSSProperties, ReactNode } from "react";
import { useCurrentFrame } from "remotion";
import {
  EASE_OUT,
  fadeRiseStyle,
  popScoreStyle,
  progressAt,
  strokeDashOffset,
  wipeRevealStyle,
} from "../../zen/motion";
import { type BeatDurations, getBeatStartFrame } from "../../zen/types";

const DASH_LENGTH = 102;

export interface BeatSceneProps {
  readonly beatDurations: BeatDurations;
}

interface SvgRectBoxProps {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly color: string;
  readonly strokeWidth: number;
  readonly startFrame: number;
}

export function SvgRectBox({ x, y, w, h, color, strokeWidth, startFrame }: SvgRectBoxProps) {
  const frame = useCurrentFrame();
  const dashOffset = strokeDashOffset(frame, startFrame, 16, DASH_LENGTH);
  const opacity = progressAt(frame, startFrame, 3, EASE_OUT);

  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      strokeLinecap="round"
      pathLength={100}
      strokeDasharray={DASH_LENGTH}
      strokeDashoffset={dashOffset}
      opacity={opacity}
    />
  );
}

interface SvgArrowProps {
  readonly pathD: string;
  readonly headD: string;
  readonly color: string;
  readonly strokeWidth: number;
  readonly startFrame: number;
}

export function SvgArrow({ pathD, headD, color, strokeWidth, startFrame }: SvgArrowProps) {
  const frame = useCurrentFrame();
  const shaftOffset = strokeDashOffset(frame, startFrame, 16, DASH_LENGTH);
  const shaftOpacity = progressAt(frame, startFrame, 3, EASE_OUT);

  const headStart = startFrame + 10;
  const headProgress = progressAt(frame, headStart, 8, EASE_OUT);
  const headOffset = DASH_LENGTH * (1 - headProgress);
  const headOpacity = progressAt(frame, headStart, 3, EASE_OUT);

  return (
    <>
      <path
        d={pathD}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={100}
        strokeDasharray={DASH_LENGTH}
        strokeDashoffset={shaftOffset}
        opacity={shaftOpacity}
      />
      <path
        d={headD}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={100}
        strokeDasharray={DASH_LENGTH}
        strokeDashoffset={headOffset}
        opacity={headOpacity}
      />
    </>
  );
}

interface BeatMotionProps {
  readonly beatDurations: BeatDurations;
  readonly beat: number;
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly children: ReactNode;
}

export function BeatWipe({ beatDurations, beat, className, style, children }: BeatMotionProps) {
  const frame = useCurrentFrame();
  const startFrame = getBeatStartFrame(beatDurations, beat);
  return (
    <div className={className} style={{ ...style, ...wipeRevealStyle(frame, startFrame) }}>
      {children}
    </div>
  );
}

export function BeatFadeRise({ beatDurations, beat, className, style, children }: BeatMotionProps) {
  const frame = useCurrentFrame();
  const startFrame = getBeatStartFrame(beatDurations, beat);
  return (
    <div className={className} style={{ ...style, ...fadeRiseStyle(frame, startFrame) }}>
      {children}
    </div>
  );
}

interface BeatPopScoreProps extends BeatMotionProps {
  readonly staggerIndex?: number;
}

export function BeatPopScore({
  beatDurations,
  beat,
  staggerIndex = 0,
  className,
  style,
  children,
}: BeatPopScoreProps) {
  const frame = useCurrentFrame();
  const startFrame = getBeatStartFrame(beatDurations, beat);
  return (
    <div
      className={className}
      style={{ ...style, ...popScoreStyle(frame, startFrame, staggerIndex) }}
    >
      {children}
    </div>
  );
}

interface HtmlOrganicSnippetProps {
  readonly compact: boolean;
}

function IndentGuide({ compact }: HtmlOrganicSnippetProps) {
  return <span className={compact ? "indent-guide-sm" : "indent-guide"} />;
}

export function HtmlOrganicSnippet({ compact }: HtmlOrganicSnippetProps) {
  const sizeClass = compact ? "text-[11px] leading-[1.32]" : "text-[16.5px] leading-[1.48]";

  return (
    <div className={`font-code ${sizeClass} whitespace-nowrap`}>
      <div>
        <span className="tok-br">&lt;</span>
        <span className="tok-tag">div</span>
        <span className="tok-br">&gt;</span>
      </div>
      <div>
        <IndentGuide compact={compact} />
        <span className="tok-br">&lt;</span>
        <span className="tok-tag">div</span> <span className="tok-attr">class</span>
        <span className="tok-eq">=</span>
        <span className="tok-str">&quot;textbox&quot;</span>
        <span className="tok-br">&gt;</span>
      </div>
      <div>
        <IndentGuide compact={compact} />
        <IndentGuide compact={compact} />
        <span className="tok-br">&lt;</span>
        <span className="tok-tag">h1</span> <span className="tok-attr">id</span>
        <span className="tok-eq">=</span>
        <span className="tok-str">&quot;heading&quot;</span> <span className="tok-attr">class</span>
        <span className="tok-eq">=</span>
        <span className="tok-str">&quot;large&quot;</span>
        <span className="tok-br">&gt;</span>
        <span className="tok-txt">Organic Green Juice</span>
        <span className="tok-br">&lt;/</span>
        <span className="tok-tag">h1</span>
        <span className="tok-br">&gt;</span>
      </div>
      <div>
        <IndentGuide compact={compact} />
        <span className="tok-br">&lt;/</span>
        <span className="tok-tag">div</span>
        <span className="tok-br">&gt;</span>
      </div>
      <div>
        <span className="tok-br">&lt;/</span>
        <span className="tok-tag">div</span>
        <span className="tok-br">&gt;</span>
      </div>
    </div>
  );
}

export function MarkerWobbleFilter() {
  return (
    <filter
      id="marker-wobble"
      filterUnits="userSpaceOnUse"
      x={-20}
      y={-20}
      width={1320}
      height={760}
      colorInterpolationFilters="sRGB"
    >
      <feTurbulence
        type="fractalNoise"
        baseFrequency={0.022}
        numOctaves={1}
        result="noise"
        seed={7}
      />
      <feDisplacementMap
        in="SourceGraphic"
        in2="noise"
        scale={1.55}
        xChannelSelector="R"
        yChannelSelector="G"
      />
    </filter>
  );
}
