import { HJW_DEF_IDS } from "./defs";
import { HJW_COLORS, HJW_TEXT_STYLES } from "./tokens";

export type WorldleCardVariant = "goal" | "pipeline" | "summary";

export type WorldleDirectionIndicator = "boxed-arrow" | "plain-arrow" | "none";

interface WorldleColumnSpec {
  readonly x: number;
  readonly width: number;
  readonly textX: number;
}

interface WorldleCardLayout {
  readonly width: number;
  readonly height: number;
  readonly rx: number;
  readonly strokeWidth: number;
  readonly chromeScaleX?: number;
  readonly angolaTransform: string;
  readonly inputY: number;
  readonly inputWidth: number;
  readonly inputStrokeWidth: number;
  readonly placeholderY: number;
  readonly buttonX: number;
  readonly buttonTextX: {
    readonly withGlobe: number;
    readonly withoutGlobe: number;
  };
  readonly buttonTextY: number;
  readonly buttonFontSize: number;
  readonly guessGlobeCx: number;
  readonly guessGlobeCy: number;
  readonly showGuessGlobe: boolean;
  readonly rowStrokeWidth: number;
  readonly guessRowY: number;
  readonly guessRowHeight: number;
  readonly guessTextY: number;
  readonly countryCol: WorldleColumnSpec;
  readonly distanceCol: WorldleColumnSpec;
  readonly directionColX: number;
  readonly directionColWidth: number;
  readonly directionCenterX: number;
  readonly directionIndicator: WorldleDirectionIndicator;
  readonly percentCol: WorldleColumnSpec;
  readonly fullRowWidth: number;
  readonly countRowY: number;
  readonly countRowHeight: number;
  readonly countTextX: number;
  readonly countTextY: number;
  readonly emptyRowHeight: number;
  readonly emptyRowYs: readonly [number, number, number, number];
}

const CARD_LAYOUTS: Readonly<Record<WorldleCardVariant, WorldleCardLayout>> = {
  goal: {
    width: 368,
    height: 360,
    rx: 6,
    strokeWidth: 3.5,
    chromeScaleX: 1.0222,
    angolaTransform: "translate(184, 130) scale(0.84)",
    inputY: 203,
    inputWidth: 250,
    inputStrokeWidth: 2,
    placeholderY: 218,
    buttonX: 270,
    buttonTextX: { withGlobe: 295, withoutGlobe: 289 },
    buttonTextY: 218.5,
    buttonFontSize: 13.5,
    guessGlobeCx: 284,
    guessGlobeCy: 214,
    showGuessGlobe: true,
    rowStrokeWidth: 1.8,
    guessRowY: 230,
    guessRowHeight: 19,
    guessTextY: 244,
    countryCol: { x: 14, width: 144, textX: 86 },
    distanceCol: { x: 163, width: 96, textX: 211 },
    directionColX: 264,
    directionColWidth: 43,
    directionCenterX: 285.5,
    directionIndicator: "boxed-arrow",
    percentCol: { x: 312, width: 42, textX: 333 },
    fullRowWidth: 340,
    countRowY: 254,
    countRowHeight: 17,
    countTextX: 184,
    countTextY: 267,
    emptyRowHeight: 16,
    emptyRowYs: [276, 296, 316, 336],
  },
  pipeline: {
    width: 360,
    height: 348,
    rx: 6,
    strokeWidth: 4,
    angolaTransform: "translate(180, 125) scale(0.82)",
    inputY: 196,
    inputWidth: 242,
    inputStrokeWidth: 2.2,
    placeholderY: 212,
    buttonX: 262,
    buttonTextX: { withGlobe: 287, withoutGlobe: 281 },
    buttonTextY: 211.5,
    buttonFontSize: 13.5,
    guessGlobeCx: 276,
    guessGlobeCy: 207,
    showGuessGlobe: true,
    rowStrokeWidth: 2,
    guessRowY: 223,
    guessRowHeight: 18,
    guessTextY: 236,
    countryCol: { x: 14, width: 140, textX: 84 },
    distanceCol: { x: 158, width: 96, textX: 206 },
    directionColX: 258,
    directionColWidth: 42,
    directionCenterX: 279,
    directionIndicator: "plain-arrow",
    percentCol: { x: 304, width: 42, textX: 325 },
    fullRowWidth: 332,
    countRowY: 246,
    countRowHeight: 16,
    countTextX: 180,
    countTextY: 259,
    emptyRowHeight: 15,
    emptyRowYs: [267, 286, 305, 324],
  },
  summary: {
    width: 360,
    height: 348,
    rx: 7,
    strokeWidth: 5,
    angolaTransform: "translate(180, 125) scale(0.84)",
    inputY: 196,
    inputWidth: 242,
    inputStrokeWidth: 2.5,
    placeholderY: 212,
    buttonX: 262,
    buttonTextX: { withGlobe: 287, withoutGlobe: 281 },
    buttonTextY: 211.5,
    buttonFontSize: 14,
    guessGlobeCx: 276,
    guessGlobeCy: 207,
    showGuessGlobe: false,
    rowStrokeWidth: 2.2,
    guessRowY: 223,
    guessRowHeight: 18,
    guessTextY: 236,
    countryCol: { x: 14, width: 140, textX: 84 },
    distanceCol: { x: 158, width: 96, textX: 206 },
    directionColX: 258,
    directionColWidth: 42,
    directionCenterX: 279,
    directionIndicator: "none",
    percentCol: { x: 304, width: 42, textX: 325 },
    fullRowWidth: 332,
    countRowY: 246,
    countRowHeight: 16,
    countTextX: 180,
    countTextY: 259,
    emptyRowHeight: 15,
    emptyRowYs: [267, 286, 305, 324],
  },
};

export interface WorldleOutcomeCardProps {
  readonly variant: WorldleCardVariant;
  readonly placeholder?: string;
  readonly buttonLabel?: string;
  readonly country?: string;
  readonly distance?: string;
  readonly percent?: string;
  readonly guessCount?: string;
  readonly showGuessGlobe?: boolean;
  readonly directionIndicator?: WorldleDirectionIndicator;
}

function renderDirectionIndicator(
  indicator: WorldleDirectionIndicator,
  centerX: number,
  guessRowY: number,
) {
  switch (indicator) {
    case "boxed-arrow": {
      const leftTipX = Number((centerX - 2.7).toFixed(1));
      return (
        <>
          <rect
            x={centerX - 6.5}
            y={guessRowY + 3}
            width={13}
            height={13}
            rx={2}
            fill="#cbb5fb"
            stroke={HJW_COLORS.indigoStroke}
            strokeWidth={1.4}
          />
          <path
            d={`M ${centerX} ${guessRowY + 5.5} v 7 M ${leftTipX} ${guessRowY + 10} l 2.7 2.8 l 2.7 -2.8`}
            fill="none"
            stroke={HJW_COLORS.indigoInk}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );
    }
    case "plain-arrow":
      return (
        <path
          d={`M ${centerX} ${guessRowY + 4} v 9 M ${centerX - 3} ${guessRowY + 10} l 3 3 l 3 -3`}
          fill="none"
          stroke={HJW_COLORS.indigoInk}
          strokeWidth={1.8}
          strokeLinecap="round"
        />
      );
    case "none":
      return null;
    default: {
      const _exhaustive: never = indicator;
      return _exhaustive;
    }
  }
}

export function WorldleOutcomeCard({
  variant,
  placeholder = "COUNTRY, TERRITORY...",
  buttonLabel = "GUESS",
  country = "EGYPT",
  distance = "4,457km",
  percent = "77%",
  guessCount = "GUESS 2/6",
  showGuessGlobe,
  directionIndicator,
}: WorldleOutcomeCardProps) {
  const layout = CARD_LAYOUTS[variant];
  const hasGuessGlobe = showGuessGlobe ?? layout.showGuessGlobe;
  const resolvedDirection = directionIndicator ?? layout.directionIndicator;
  const buttonTextX = hasGuessGlobe
    ? layout.buttonTextX.withGlobe
    : layout.buttonTextX.withoutGlobe;

  return (
    <>
      <rect
        x={0}
        y={0}
        width={layout.width}
        height={layout.height}
        rx={layout.rx}
        fill={HJW_COLORS.lavender}
        stroke={HJW_COLORS.indigoStroke}
        strokeWidth={layout.strokeWidth}
      />
      {layout.chromeScaleX === undefined ? (
        <use href={`#${HJW_DEF_IDS.worldleChrome}`} />
      ) : (
        <g transform={`scale(${layout.chromeScaleX}, 1)`}>
          <use href={`#${HJW_DEF_IDS.worldleChrome}`} />
        </g>
      )}
      <g transform={layout.angolaTransform}>
        <use href={`#${HJW_DEF_IDS.angola}`} />
      </g>

      <rect
        x={14}
        y={layout.inputY}
        width={layout.inputWidth}
        height={22}
        rx={3}
        fill="#e6dbff"
        stroke={HJW_COLORS.indigoStroke}
        strokeWidth={layout.inputStrokeWidth}
      />
      <text
        x={22}
        y={layout.placeholderY}
        fontSize={12.5}
        fill={HJW_COLORS.indigoInk}
        {...HJW_TEXT_STYLES.hand}
      >
        {placeholder}
      </text>
      <rect
        x={layout.buttonX}
        y={layout.inputY}
        width={84}
        height={22}
        rx={3}
        fill="#ece3ff"
        stroke={HJW_COLORS.indigoStroke}
        strokeWidth={layout.inputStrokeWidth}
      />
      {hasGuessGlobe ? (
        <circle
          cx={layout.guessGlobeCx}
          cy={layout.guessGlobeCy}
          r={5.5}
          fill="none"
          stroke={HJW_COLORS.indigoStroke}
          strokeWidth={1.5}
        />
      ) : null}
      <text
        x={buttonTextX}
        y={layout.buttonTextY}
        fontSize={layout.buttonFontSize}
        fill={HJW_COLORS.indigoInk}
        {...HJW_TEXT_STYLES.hand}
      >
        {buttonLabel}
      </text>

      <rect
        x={layout.countryCol.x}
        y={layout.guessRowY}
        width={layout.countryCol.width}
        height={layout.guessRowHeight}
        rx={2.5}
        fill="#e6dbff"
        stroke={HJW_COLORS.indigoStroke}
        strokeWidth={layout.rowStrokeWidth}
      />
      <text
        x={layout.countryCol.textX}
        y={layout.guessTextY}
        textAnchor="middle"
        fontSize={13}
        fill={HJW_COLORS.indigoInk}
        {...HJW_TEXT_STYLES.hand}
      >
        {country}
      </text>

      <rect
        x={layout.distanceCol.x}
        y={layout.guessRowY}
        width={layout.distanceCol.width}
        height={layout.guessRowHeight}
        rx={2.5}
        fill="#e6dbff"
        stroke={HJW_COLORS.indigoStroke}
        strokeWidth={layout.rowStrokeWidth}
      />
      <text
        x={layout.distanceCol.textX}
        y={layout.guessTextY}
        textAnchor="middle"
        fontSize={13}
        fill={HJW_COLORS.indigoInk}
        {...HJW_TEXT_STYLES.hand}
        {...HJW_TEXT_STYLES.tabularReadout}
      >
        {distance}
      </text>

      <rect
        x={layout.directionColX}
        y={layout.guessRowY}
        width={layout.directionColWidth}
        height={layout.guessRowHeight}
        rx={2.5}
        fill="#e6dbff"
        stroke={HJW_COLORS.indigoStroke}
        strokeWidth={layout.rowStrokeWidth}
      />
      {renderDirectionIndicator(resolvedDirection, layout.directionCenterX, layout.guessRowY)}

      <rect
        x={layout.percentCol.x}
        y={layout.guessRowY}
        width={layout.percentCol.width}
        height={layout.guessRowHeight}
        rx={2.5}
        fill="#e6dbff"
        stroke={HJW_COLORS.indigoStroke}
        strokeWidth={layout.rowStrokeWidth}
      />
      <text
        x={layout.percentCol.textX}
        y={layout.guessTextY}
        textAnchor="middle"
        fontSize={13}
        fill={HJW_COLORS.indigoInk}
        {...HJW_TEXT_STYLES.hand}
        {...HJW_TEXT_STYLES.tabularReadout}
      >
        {percent}
      </text>

      <rect
        x={14}
        y={layout.countRowY}
        width={layout.fullRowWidth}
        height={layout.countRowHeight}
        rx={2.5}
        fill="#d3c2fc"
        stroke={HJW_COLORS.indigoStroke}
        strokeWidth={layout.rowStrokeWidth}
      />
      <text
        x={layout.countTextX}
        y={layout.countTextY}
        textAnchor="middle"
        fontSize={13}
        fill={HJW_COLORS.indigoInk}
        {...HJW_TEXT_STYLES.hand}
        {...HJW_TEXT_STYLES.tabularReadout}
      >
        {guessCount}
      </text>

      {layout.emptyRowYs.map((y) => (
        <rect
          key={y}
          x={14}
          y={y}
          width={layout.fullRowWidth}
          height={layout.emptyRowHeight}
          rx={2.5}
          fill="#e6dbff"
          stroke={HJW_COLORS.indigoStroke}
          strokeWidth={layout.rowStrokeWidth}
        />
      ))}
    </>
  );
}
