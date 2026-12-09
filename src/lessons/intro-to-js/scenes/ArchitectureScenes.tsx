import { memo } from "react";
import { Sequence, interpolate, useCurrentFrame } from "remotion";
import { EASE_OUT, progressAt } from "../../../zen/motion";
import { ZEN_FONTS } from "../../../zen/tokens";
import {
  CODE_BAR_ROWS,
  DATABASE_TIERS,
  DEMO_CART_ITEMS,
  DEMO_CLIP_ITEM,
  ERAS,
  PACKET_LEGS,
  SUMMARY_DECADES,
  SUMMARY_JS_TICKS,
} from "../data";
import type { DemoCartItem, EraSpec, PacketLeg, ReloadType } from "../data";
import {
  AnimDrawLine,
  AnimDrawPath,
  AnimFade,
  AnimPop,
  AnimRise,
  MultiLineText,
  drawStrokeProps,
} from "../svgPrimitives";

const FULLSTACK_CYCLE_FRAMES = 71;
const PACKET_LEAD_FRAMES = 4;
const PACKET_LEG_FRAMES = 12;
const PACKET_LEG_STRIDE = 14;
const PACKET_FEEDBACK_START =
  PACKET_LEAD_FRAMES + (PACKET_LEGS.length - 1) * PACKET_LEG_STRIDE + PACKET_LEG_FRAMES + 1;
const PACKET_FEEDBACK_FRAMES = FULLSTACK_CYCLE_FRAMES - PACKET_FEEDBACK_START;

const CLAMP = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

const SPA_QTY_BUMP_FRAME = 105;
const SPA_CLIPS_ADDED_FRAME = 170;

const GBP_FORMATTER = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function clipText(value: string, maxLength: number): string {
  return value.length > maxLength ? `${value.slice(0, maxLength - 1)}…` : value;
}

interface EraWindow {
  readonly era: EraSpec;
  readonly startFrame: number;
}

function getEraWindowAtFrame(frame: number): EraWindow {
  if (frame < FULLSTACK_CYCLE_FRAMES) {
    return { era: ERAS.html, startFrame: 0 };
  }
  if (frame < FULLSTACK_CYCLE_FRAMES * 2) {
    return { era: ERAS.css, startFrame: FULLSTACK_CYCLE_FRAMES };
  }
  if (frame < FULLSTACK_CYCLE_FRAMES * 3) {
    return { era: ERAS.async, startFrame: FULLSTACK_CYCLE_FRAMES * 2 };
  }
  return { era: ERAS.spa, startFrame: FULLSTACK_CYCLE_FRAMES * 3 };
}

type PacketCycleState =
  | { readonly kind: "idle" }
  | {
      readonly kind: "traveling";
      readonly cx: number;
      readonly cy: number;
      readonly color: string;
    }
  | { readonly kind: "fullFlash"; readonly opacity: number }
  | {
      readonly kind: "partialOutline";
      readonly stroke: string;
      readonly opacity: number;
    };

function interpolateLeg(leg: PacketLeg, progress: number): PacketCycleState {
  const eased = 1 - Math.pow(1 - progress, 3);
  return {
    kind: "traveling",
    cx: leg.x1 + (leg.x2 - leg.x1) * eased,
    cy: leg.y1 + (leg.y2 - leg.y1) * eased,
    color: leg.color,
  };
}

function computePacketCycleState(cycleFrame: number, reloadType: ReloadType): PacketCycleState {
  if (cycleFrame < PACKET_LEAD_FRAMES) {
    return { kind: "idle" };
  }

  for (let index = 0; index < PACKET_LEGS.length; index += 1) {
    const leg = PACKET_LEGS[index];
    if (!leg) {
      continue;
    }
    const legStart = PACKET_LEAD_FRAMES + index * PACKET_LEG_STRIDE;
    const legElapsed = cycleFrame - legStart;
    if (legElapsed >= 0 && legElapsed <= PACKET_LEG_FRAMES) {
      return interpolateLeg(leg, legElapsed / PACKET_LEG_FRAMES);
    }
  }

  if (cycleFrame < PACKET_FEEDBACK_START) {
    return { kind: "idle" };
  }

  const feedbackProgress = (cycleFrame - PACKET_FEEDBACK_START) / PACKET_FEEDBACK_FRAMES;

  switch (reloadType) {
    case "full": {
      const opacity =
        feedbackProgress < 0.2
          ? interpolate(feedbackProgress, [0, 0.2], [0, 0.85], CLAMP)
          : interpolate(feedbackProgress, [0.2, 1], [0.85, 0], CLAMP);
      return { kind: "fullFlash", opacity };
    }
    case "partial":
    case "component": {
      const opacity =
        feedbackProgress < 0.18
          ? interpolate(feedbackProgress, [0, 0.18], [0, 1], CLAMP)
          : feedbackProgress > 0.8
            ? interpolate(feedbackProgress, [0.8, 1], [1, 0], CLAMP)
            : 1;
      return {
        kind: "partialOutline",
        stroke: reloadType === "component" ? "#4AA8F8" : "#66D97A",
        opacity,
      };
    }
    default: {
      const _exhaustive: never = reloadType;
      return _exhaustive;
    }
  }
}

type FullstackArrowSlot = "req1" | "req2" | "res2" | "res1";

function getFullstackEraFrameState(frame: number) {
  const { era, startFrame } = getEraWindowAtFrame(frame);
  const eraLocalFrame = frame - startFrame;
  const eraOpacity = progressAt(eraLocalFrame, 0, 8, EASE_OUT);
  return {
    era,
    eraLocalFrame,
    isFirstEra: startFrame === 0,
    eraOpacity,
  };
}

function FullstackEraTitle() {
  const frame = useCurrentFrame();
  const { era, eraOpacity } = getFullstackEraFrameState(frame);
  const eraOffsetY = interpolate(eraOpacity, [0, 1], [8, 0]);
  return (
    <g opacity={eraOpacity} transform={`translate(0, ${eraOffsetY.toFixed(2)})`}>
      <text x={640} y={92} textAnchor="middle" className="hand-title" fontSize={52}>
        {era.title}
      </text>
    </g>
  );
}

function FullstackBrowserPacketOverlay() {
  const frame = useCurrentFrame();
  const { era, eraLocalFrame } = getFullstackEraFrameState(frame);
  const packetState = computePacketCycleState(eraLocalFrame, era.reloadType);

  if (packetState.kind === "fullFlash") {
    return (
      <rect
        x={172}
        y={270}
        width={208}
        height={192}
        rx={6}
        fill="#F89428"
        opacity={packetState.opacity}
      />
    );
  }
  if (packetState.kind === "partialOutline") {
    return (
      <rect
        x={278}
        y={390}
        width={90}
        height={42}
        rx={6}
        fill="none"
        stroke={packetState.stroke}
        strokeWidth={4}
        opacity={packetState.opacity}
      />
    );
  }
  return null;
}

interface FullstackStackLabelsProps {
  readonly side: "front" | "back";
}

function FullstackStackLabels({ side }: FullstackStackLabelsProps) {
  const frame = useCurrentFrame();
  const { era, eraOpacity } = getFullstackEraFrameState(frame);
  const labels = side === "front" ? era.frontStack : era.backStack;
  const x = side === "front" ? 275 : 665;
  return (
    <g opacity={eraOpacity}>
      {labels.map((label, index) => (
        <text
          key={label}
          x={x}
          y={498 + index * 24}
          textAnchor="middle"
          className="hand-label"
          fill="#D47CF8"
          fontSize={19}
        >
          {label}
        </text>
      ))}
    </g>
  );
}

interface FullstackArrowLabelProps {
  readonly slot: FullstackArrowSlot;
  readonly labelX: number;
  readonly labelY: number;
  readonly lineHeight: number;
  readonly firstEraDelaySec: number;
}

function FullstackArrowLabel({
  slot,
  labelX,
  labelY,
  lineHeight,
  firstEraDelaySec,
}: FullstackArrowLabelProps) {
  const frame = useCurrentFrame();
  const { era, isFirstEra, eraOpacity } = getFullstackEraFrameState(frame);
  return (
    <g opacity={eraOpacity}>
      <MultiLineText
        lines={era[slot]}
        x={labelX}
        y={labelY}
        lineHeight={lineHeight}
        className="hand-label"
        fill="#F45454"
        fontSize={16}
        delaySec={isFirstEra ? firstEraDelaySec : undefined}
      />
    </g>
  );
}

function FullstackTravelingPacket() {
  const frame = useCurrentFrame();
  const { era, eraLocalFrame } = getFullstackEraFrameState(frame);
  const packetState = computePacketCycleState(eraLocalFrame, era.reloadType);
  if (packetState.kind !== "traveling") {
    return null;
  }
  return (
    <circle
      cx={packetState.cx}
      cy={packetState.cy}
      r={8}
      fill={packetState.color}
      filter="url(#packetGlow)"
    />
  );
}

function FullstackEraBanner() {
  const frame = useCurrentFrame();
  const { era, eraOpacity } = getFullstackEraFrameState(frame);
  const eraOffsetY = interpolate(eraOpacity, [0, 1], [8, 0]);
  return (
    <g opacity={eraOpacity} transform={`translate(0, ${eraOffsetY.toFixed(2)})`}>
      {era.subCallout ? (
        <text
          x={640}
          y={575}
          textAnchor="middle"
          className="hand-label"
          fill="#F45454"
          fontSize={18}
        >
          {`↳ ${era.subCallout}`}
        </text>
      ) : null}
      <text x={640} y={616} textAnchor="middle" className="hand-sub" fontSize={22}>
        {era.banner}
      </text>
    </g>
  );
}

function FullstackFrontendColumn() {
  return (
    <>
      <AnimRise delaySec={0.05}>
        <text
          x={275}
          y={198}
          textAnchor="middle"
          className="hand-label"
          fill="#9A72F8"
          fontSize={25}
        >
          FRONT-END
        </text>
        <text
          x={275}
          y={228}
          textAnchor="middle"
          className="hand-label"
          fill="#858E96"
          fontSize={16}
        >
          DISPLAYS CONTENT &amp;
        </text>
        <text
          x={275}
          y={248}
          textAnchor="middle"
          className="hand-label"
          fill="#858E96"
          fontSize={16}
        >
          HANDLES USER ACTIONS
        </text>
      </AnimRise>

      <AnimPop delaySec={0.1} cx={276} cy={366}>
        <rect
          x={170}
          y={268}
          width={212}
          height={196}
          rx={8}
          fill="#F3F0FF"
          stroke="#8A63F2"
          strokeWidth={5.5}
        />
        <line x1={170} y1={306} x2={382} y2={306} stroke="#8A63F2" strokeWidth={5} />
        <rect x={190} y={282} width={76} height={10} rx={5} fill="#8A63F2" />
        <circle cx={310} cy={287} r={4.5} fill="#8A63F2" />
        <circle cx={332} cy={287} r={4.5} fill="#8A63F2" />
        <circle cx={354} cy={287} r={4.5} fill="#8A63F2" />

        <rect
          x={188}
          y={344}
          width={14}
          height={18}
          rx={3}
          fill="none"
          stroke="#8A63F2"
          strokeWidth={3}
        />
        <rect
          x={214}
          y={330}
          width={52}
          height={44}
          rx={4}
          fill="none"
          stroke="#8A63F2"
          strokeWidth={3.5}
        />
        <polyline
          points="218,368 232,348 244,362 254,352 262,368"
          fill="none"
          stroke="#8A63F2"
          strokeWidth={3}
        />
        <rect x={282} y={334} width={84} height={9} rx={4} fill="#8A63F2" />
        <rect x={282} y={352} width={60} height={9} rx={4} fill="#8A63F2" />

        <rect
          x={188}
          y={406}
          width={14}
          height={18}
          rx={3}
          fill="none"
          stroke="#8A63F2"
          strokeWidth={3}
        />
        <rect
          x={214}
          y={392}
          width={52}
          height={44}
          rx={4}
          fill="none"
          stroke="#8A63F2"
          strokeWidth={3.5}
        />
        <polyline
          points="218,430 232,410 244,424 254,414 262,430"
          fill="none"
          stroke="#8A63F2"
          strokeWidth={3}
        />
        <rect x={282} y={396} width={78} height={9} rx={4} fill="#8A63F2" />
        <rect x={282} y={414} width={52} height={9} rx={4} fill="#8A63F2" />

        <FullstackBrowserPacketOverlay />
      </AnimPop>

      <FullstackStackLabels side="front" />
    </>
  );
}

function FullstackBackendColumn() {
  return (
    <>
      <AnimRise delaySec={0.12}>
        <text
          x={665}
          y={198}
          textAnchor="middle"
          className="hand-label"
          fill="#9A72F8"
          fontSize={25}
        >
          BACK-END
        </text>
        <text
          x={665}
          y={228}
          textAnchor="middle"
          className="hand-label"
          fill="#858E96"
          fontSize={16}
        >
          TAKES USER REQUESTS TO
        </text>
        <text
          x={665}
          y={248}
          textAnchor="middle"
          className="hand-label"
          fill="#858E96"
          fontSize={16}
        >
          PROVIDE A RESPONSE
        </text>
      </AnimRise>

      <AnimPop delaySec={0.18} cx={665} cy={366}>
        <rect
          x={575}
          y={268}
          width={180}
          height={196}
          rx={4}
          fill="#D4C2FC"
          stroke="#7B52E8"
          strokeWidth={4.5}
        />
        {CODE_BAR_ROWS.map((row, index) => {
          const y = 282 + index * 18;
          return (
            <g key={y}>
              <rect x={588} y={y} width={8} height={8} rx={1.5} fill="#7B52E8" opacity={0.7} />
              <rect
                x={604}
                y={y}
                width={row.w1}
                height={8}
                rx={2}
                fill={index % 3 === 0 ? "#7B52E8" : "#9A72F8"}
              />
              <rect
                x={612 + row.w1}
                y={y}
                width={row.w2}
                height={8}
                rx={2}
                fill="#FFFFFF"
                stroke="#7B52E8"
                strokeWidth={1.5}
              />
            </g>
          );
        })}
      </AnimPop>

      <FullstackStackLabels side="back" />
    </>
  );
}

function FullstackDatabaseColumn() {
  return (
    <>
      <AnimRise delaySec={0.2}>
        <text
          x={1032}
          y={198}
          textAnchor="middle"
          className="hand-label"
          fill="#9A72F8"
          fontSize={25}
        >
          DATABASE
        </text>
        <text
          x={1032}
          y={228}
          textAnchor="middle"
          className="hand-label"
          fill="#858E96"
          fontSize={16}
        >
          STORES AND MANAGES DATA
        </text>
        <text
          x={1032}
          y={248}
          textAnchor="middle"
          className="hand-label"
          fill="#858E96"
          fontSize={16}
        >
          THAT USERS NEED
        </text>
      </AnimRise>

      <AnimPop delaySec={0.26} cx={1032} cy={372}>
        {DATABASE_TIERS.map((tier) => {
          const cy = 292 + tier * 42;
          return (
            <g key={tier}>
              <path
                d={`M944,${cy} L944,${cy + 34} A88,20 0 0,0 1120,${cy + 34} L1120,${cy} Z`}
                fill="#C4AEFA"
                stroke="#7B52E8"
                strokeWidth={4.5}
              />
              <ellipse
                cx={1032}
                cy={cy}
                rx={88}
                ry={20}
                fill={tier === 0 ? "#EFEAFF" : "#D8CAFC"}
                stroke="#7B52E8"
                strokeWidth={4.5}
              />
              <circle cx={964} cy={cy + 20} r={3.5} fill="#7B52E8" />
              <circle cx={984} cy={cy + 25} r={3.5} fill="#7B52E8" />
              <circle cx={1012} cy={cy + 28} r={3.5} fill="#7B52E8" />
              <line
                x1={1064}
                y1={cy + 27}
                x2={1096}
                y2={cy + 22}
                stroke="#7B52E8"
                strokeWidth={3.5}
                strokeLinecap="round"
              />
            </g>
          );
        })}
      </AnimPop>
      <AnimFade delaySec={0.34}>
        <text
          x={1032}
          y={498}
          textAnchor="middle"
          className="hand-label"
          fill="#D47CF8"
          fontSize={19}
        >
          SQL
        </text>
      </AnimFade>
    </>
  );
}

interface FullstackFlowArrowProps {
  readonly labelPosition: "above" | "below";
  readonly slot: FullstackArrowSlot;
  readonly labelX: number;
  readonly labelY: number;
  readonly lineHeight: number;
  readonly firstEraDelaySec: number;
  readonly x1: number;
  readonly x2: number;
  readonly y: number;
  readonly lineDelaySec: number;
  readonly headPath: string;
  readonly headDelaySec: number;
}

function FullstackFlowArrow({
  labelPosition,
  slot,
  labelX,
  labelY,
  lineHeight,
  firstEraDelaySec,
  x1,
  x2,
  y,
  lineDelaySec,
  headPath,
  headDelaySec,
}: FullstackFlowArrowProps) {
  const label = (
    <FullstackArrowLabel
      slot={slot}
      labelX={labelX}
      labelY={labelY}
      lineHeight={lineHeight}
      firstEraDelaySec={firstEraDelaySec}
    />
  );

  return (
    <g>
      {labelPosition === "above" ? label : null}
      <AnimDrawLine
        x1={x1}
        y1={y}
        x2={x2}
        y2={y}
        stroke="#F45454"
        strokeWidth={4.5}
        strokeLinecap="round"
        filter="url(#sketch)"
        length={140}
        delaySec={lineDelaySec}
        durationSec={0.35}
      />
      <AnimFade delaySec={headDelaySec}>
        <path
          d={headPath}
          fill="none"
          stroke="#F45454"
          strokeWidth={4.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </AnimFade>
      {labelPosition === "below" ? label : null}
    </g>
  );
}

export function FullstackScene() {
  return (
    <g>
      <FullstackEraTitle />

      <AnimPop delaySec={0.08} cx={118} cy={140}>
        <text
          x={118}
          y={148}
          textAnchor="middle"
          className="hand-label"
          fill="#F45454"
          fontSize={22}
        >
          CLIENT
        </text>
      </AnimPop>
      <AnimDrawPath
        d="M126,162 Q152,188 192,190"
        stroke="#F45454"
        strokeWidth={4.5}
        strokeLinecap="round"
        filter="url(#sketch)"
        length={110}
        delaySec={0.12}
        durationSec={0.35}
      />
      <AnimFade delaySec={0.38}>
        <path
          d="M182,182 L195,190 L183,198"
          fill="none"
          stroke="#F45454"
          strokeWidth={4}
          strokeLinecap="round"
        />
      </AnimFade>

      <AnimPop delaySec={0.14} cx={530} cy={140}>
        <text
          x={530}
          y={148}
          textAnchor="middle"
          className="hand-label"
          fill="#F45454"
          fontSize={22}
        >
          SERVER
        </text>
      </AnimPop>
      <AnimDrawPath
        d="M538,162 Q564,186 600,188"
        stroke="#F45454"
        strokeWidth={4.5}
        strokeLinecap="round"
        filter="url(#sketch)"
        length={110}
        delaySec={0.18}
        durationSec={0.35}
      />
      <AnimFade delaySec={0.44}>
        <path
          d="M590,180 L603,188 L591,196"
          fill="none"
          stroke="#F45454"
          strokeWidth={4}
          strokeLinecap="round"
        />
      </AnimFade>

      <FullstackFrontendColumn />
      <FullstackBackendColumn />
      <FullstackDatabaseColumn />

      <FullstackFlowArrow
        labelPosition="above"
        slot="req1"
        labelX={478}
        labelY={306}
        lineHeight={20}
        firstEraDelaySec={0.13}
        x1={414}
        x2={538}
        y={352}
        lineDelaySec={0.13}
        headPath="M527,342 L542,352 L527,362"
        headDelaySec={0.42}
      />
      <FullstackFlowArrow
        labelPosition="above"
        slot="req2"
        labelX={848}
        labelY={306}
        lineHeight={20}
        firstEraDelaySec={0.53}
        x1={784}
        x2={908}
        y={352}
        lineDelaySec={0.55}
        headPath="M897,342 L912,352 L897,362"
        headDelaySec={0.85}
      />
      <FullstackFlowArrow
        labelPosition="below"
        slot="res2"
        labelX={848}
        labelY={424}
        lineHeight={19}
        firstEraDelaySec={1.0}
        x1={908}
        x2={784}
        y={388}
        lineDelaySec={0.98}
        headPath="M795,378 L780,388 L795,398"
        headDelaySec={1.28}
      />
      <FullstackFlowArrow
        labelPosition="below"
        slot="res1"
        labelX={478}
        labelY={424}
        lineHeight={19}
        firstEraDelaySec={1.44}
        x1={538}
        x2={414}
        y={388}
        lineDelaySec={1.42}
        headPath="M425,378 L410,388 L425,398"
        headDelaySec={1.72}
      />

      <FullstackTravelingPacket />

      <FullstackEraBanner />
    </g>
  );
}

function AddedClipProductCard() {
  return (
    <AnimPop delaySec={0} cx={537} cy={502}>
      <rect
        x={300}
        y={454}
        width={474}
        height={96}
        rx={8}
        fill="#ECFDF5"
        stroke="#66D97A"
        strokeWidth={3}
      />
      <rect
        x={316}
        y={468}
        width={74}
        height={68}
        rx={8}
        fill="#D1FAE5"
        stroke="#34D399"
        strokeWidth={2}
      />
      <line
        x1={336}
        y1={484}
        x2={370}
        y2={518}
        stroke="#059669"
        strokeWidth={6}
        strokeLinecap="round"
      />
      <circle cx={370} cy={518} r={7} fill="#059669" />
      <text x={406} y={486} fontFamily={ZEN_FONTS.ui} fontSize={14} fontWeight={800} fill="#065F46">
        {clipText(DEMO_CLIP_ITEM.name, 34)}
      </text>
      <text x={406} y={506} fontFamily={ZEN_FONTS.ui} fontSize={12} fill="#047857" fontWeight={600}>
        Rendered via JS Component — Zero Page Reload
      </text>
      <text x={406} y={530} fontFamily={ZEN_FONTS.ui} fontSize={12} fontWeight={700} fill="#065F46">
        Qty: 1
      </text>
      <text
        x={758}
        y={486}
        textAnchor="end"
        fontFamily={ZEN_FONTS.ui}
        fontSize={14}
        fontWeight={800}
        fill="#065F46"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {GBP_FORMATTER.format(DEMO_CLIP_ITEM.price)}
      </text>
    </AnimPop>
  );
}

function AddedClipCallout() {
  return (
    <g>
      <AnimPop delaySec={0.05} cx={135} cy={438}>
        <text
          x={135}
          y={445}
          textAnchor="middle"
          className="hand-label"
          fill="#66D97A"
          fontSize={19}
        >
          PRODUCT
        </text>
      </AnimPop>
      <AnimPop delaySec={0.08} cx={135} cy={461}>
        <text
          x={135}
          y={468}
          textAnchor="middle"
          className="hand-label"
          fill="#66D97A"
          fontSize={19}
        >
          COMPONENT
        </text>
      </AnimPop>
      <AnimPop delaySec={0.11} cx={135} cy={484}>
        <text
          x={135}
          y={491}
          textAnchor="middle"
          className="hand-label"
          fill="#66D97A"
          fontSize={19}
        >
          ADDED
        </text>
      </AnimPop>
      <AnimDrawPath
        d="M208,480 Q245,500 294,500"
        stroke="#66D97A"
        strokeWidth={4.5}
        strokeLinecap="round"
        filter="url(#sketch)"
        length={120}
        delaySec={0.12}
        durationSec={0.35}
      />
      <AnimFade delaySec={0.42}>
        <path
          d="M284,491 L297,500 L284,509"
          fill="none"
          stroke="#66D97A"
          strokeWidth={4}
          strokeLinecap="round"
        />
      </AnimFade>
    </g>
  );
}

interface SpaBasketItemsProps {
  readonly dummies: DemoCartItem;
  readonly coffee: DemoCartItem;
  readonly qty: number;
  readonly hasClips: boolean;
}

const SpaBasketItems = memo(function SpaBasketItems({
  dummies,
  coffee,
  qty,
  hasClips,
}: SpaBasketItemsProps) {
  return (
    <>
      <rect
        x={275}
        y={168}
        width={730}
        height={440}
        rx={10}
        fill="#FFFFFF"
        stroke="#2D2D35"
        strokeWidth={3}
      />
      <text x={302} y={206} fontFamily={ZEN_FONTS.ui} fontSize={20} fontWeight={800} fill="#111827">
        Shopping Basket
      </text>
      <line x1={298} y1={220} x2={778} y2={220} stroke="#E5E7EB" strokeWidth={1.5} />

      <rect
        x={300}
        y={232}
        width={474}
        height={106}
        rx={8}
        fill="#F9FAFB"
        stroke={qty > 1 ? "#F45454" : "#E5E7EB"}
        strokeWidth={qty > 1 ? 2.5 : 1.5}
      />
      <rect
        x={316}
        y={248}
        width={74}
        height={74}
        rx={8}
        fill={dummies.accent}
        stroke={dummies.stroke}
        strokeWidth={2}
      />
      <circle cx={340} cy={278} r={11} fill="#F45454" opacity={0.8} />
      <circle cx={366} cy={292} r={11} fill="#F89428" opacity={0.8} />
      <text x={406} y={264} fontFamily={ZEN_FONTS.ui} fontSize={14} fontWeight={700} fill="#111827">
        {clipText(dummies.name, 34)}
      </text>
      <text x={406} y={284} fontFamily={ZEN_FONTS.ui} fontSize={12} fill="#059669" fontWeight={600}>
        {clipText(dummies.sub, 42)}
      </text>
      <text
        x={758}
        y={264}
        textAnchor="end"
        fontFamily={ZEN_FONTS.ui}
        fontSize={14}
        fontWeight={800}
        fill="#111827"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {GBP_FORMATTER.format(dummies.price)}
      </text>
      <rect
        x={406}
        y={296}
        width={128}
        height={28}
        rx={6}
        fill="#FFFFFF"
        stroke="#F45454"
        strokeWidth={2.2}
      />
      <text
        x={470}
        y={315}
        textAnchor="middle"
        fontFamily={ZEN_FONTS.ui}
        fontSize={13}
        fontWeight={700}
        fill="#111827"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`Qty: ${qty}  [ + ]`}
      </text>

      <rect
        x={300}
        y={348}
        width={474}
        height={96}
        rx={8}
        fill="#F9FAFB"
        stroke="#E5E7EB"
        strokeWidth={1.5}
      />
      <rect
        x={316}
        y={362}
        width={74}
        height={68}
        rx={8}
        fill={coffee.accent}
        stroke={coffee.stroke}
        strokeWidth={2}
      />
      <rect x={336} y={376} width={34} height={40} rx={4} fill="#78350F" />
      <text x={406} y={380} fontFamily={ZEN_FONTS.ui} fontSize={14} fontWeight={700} fill="#111827">
        {clipText(coffee.name, 34)}
      </text>
      <text x={406} y={400} fontFamily={ZEN_FONTS.ui} fontSize={12} fill="#059669" fontWeight={600}>
        {clipText(coffee.sub, 42)}
      </text>
      <text x={406} y={424} fontFamily={ZEN_FONTS.ui} fontSize={12} fontWeight={600} fill="#4B5563">
        {`Qty: ${coffee.qty}`}
      </text>
      <text
        x={758}
        y={380}
        textAnchor="end"
        fontFamily={ZEN_FONTS.ui}
        fontSize={14}
        fontWeight={800}
        fill="#111827"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {GBP_FORMATTER.format(coffee.price)}
      </text>

      {hasClips ? (
        <Sequence from={SPA_CLIPS_ADDED_FRAME} layout="none">
          <AddedClipProductCard />
        </Sequence>
      ) : (
        <g>
          <rect
            x={300}
            y={458}
            width={474}
            height={86}
            rx={8}
            fill="none"
            stroke="#D1D5DB"
            strokeWidth={2}
            strokeDasharray="6 6"
          />
          <text
            x={537}
            y={506}
            textAnchor="middle"
            fontFamily={ZEN_FONTS.ui}
            fontSize={13}
            fontWeight={600}
            fill="#9CA3AF"
          >
            Click &quot;Add to Basket&quot; on the right to mount a new Product Component →
          </text>
        </g>
      )}
    </>
  );
});

interface SpaBasketSidebarProps {
  readonly totalItems: number;
  readonly subtotal: number;
  readonly isUpdated: boolean;
  readonly hasClips: boolean;
}

const SpaBasketSidebar = memo(function SpaBasketSidebar({
  totalItems,
  subtotal,
  isUpdated,
  hasClips,
}: SpaBasketSidebarProps) {
  return (
    <>
      <rect
        x={794}
        y={186}
        width={194}
        height={114}
        rx={8}
        fill={isUpdated ? "#F5F3FF" : "#F9FAFB"}
        stroke="#9A72F8"
        strokeWidth={isUpdated ? 3 : 2}
      />
      <text
        x={810}
        y={216}
        fontFamily={ZEN_FONTS.ui}
        fontSize={13}
        fontWeight={600}
        fill="#374151"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`Subtotal (${totalItems} items):`}
      </text>
      <text
        x={810}
        y={246}
        fontFamily={ZEN_FONTS.ui}
        fontSize={21}
        fontWeight={800}
        fill="#111827"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {GBP_FORMATTER.format(subtotal)}
      </text>
      <rect x={810} y={260} width={162} height={28} rx={14} fill="#FACC15" />
      <text
        x={891}
        y={279}
        textAnchor="middle"
        fontFamily={ZEN_FONTS.ui}
        fontSize={12}
        fontWeight={700}
        fill="#111827"
      >
        Proceed to Checkout
      </text>

      <rect
        x={794}
        y={316}
        width={194}
        height={234}
        rx={8}
        fill="#FFFBEB"
        stroke="#F89428"
        strokeWidth={2}
      />
      <text x={810} y={342} fontFamily={ZEN_FONTS.ui} fontSize={13} fontWeight={800} fill="#111827">
        Pair with your basket
      </text>
      <rect
        x={810}
        y={356}
        width={162}
        height={86}
        rx={6}
        fill="#FFFFFF"
        stroke="#FDE68A"
        strokeWidth={1.5}
      />
      <text x={822} y={382} fontFamily={ZEN_FONTS.ui} fontSize={12} fontWeight={700} fill="#111827">
        {DEMO_CLIP_ITEM.shortName}
      </text>
      <text
        x={822}
        y={402}
        fontFamily={ZEN_FONTS.ui}
        fontSize={14}
        fontWeight={800}
        fill="#B45309"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {GBP_FORMATTER.format(DEMO_CLIP_ITEM.price)}
      </text>
      <text x={822} y={424} fontFamily={ZEN_FONTS.ui} fontSize={11} fill="#6B7280">
        ★★★★★ (1,240)
      </text>
      <rect
        x={810}
        y={458}
        width={162}
        height={36}
        rx={18}
        fill={hasClips ? "#66D97A" : "#FACC15"}
        stroke="#F45454"
        strokeWidth={2.5}
      />
      <text
        x={891}
        y={481}
        textAnchor="middle"
        fontFamily={ZEN_FONTS.ui}
        fontSize={12.5}
        fontWeight={800}
        fill="#111827"
      >
        {hasClips ? "✓ Added to Basket" : "+ Add to Basket"}
      </text>
      <text
        x={891}
        y={524}
        textAnchor="middle"
        fontFamily={ZEN_FONTS.ui}
        fontSize={11}
        fill="#6B7280"
      >
        Updates only 2 components
      </text>
    </>
  );
});

interface SpaOuterCalloutsProps {
  readonly isUpdated: boolean;
}

const SpaOuterCallouts = memo(function SpaOuterCallouts({ isUpdated }: SpaOuterCalloutsProps) {
  return (
    <>
      <AnimPop delaySec={0.4} cx={135} cy={175}>
        <text
          x={135}
          y={182}
          textAnchor="middle"
          className="hand-label"
          fill="#66D97A"
          fontSize={20}
        >
          PRODUCT
        </text>
      </AnimPop>
      <AnimPop delaySec={0.45} cx={135} cy={199}>
        <text
          x={135}
          y={206}
          textAnchor="middle"
          className="hand-label"
          fill="#66D97A"
          fontSize={20}
        >
          COMPONENT
        </text>
      </AnimPop>
      <AnimDrawPath
        d="M136,220 Q138,290 294,290"
        stroke="#66D97A"
        strokeWidth={4.5}
        strokeLinecap="round"
        filter="url(#sketch)"
        length={240}
        delaySec={0.48}
        durationSec={0.45}
      />
      <AnimFade delaySec={0.85}>
        <path
          d="M284,280 L297,290 L284,300"
          fill="none"
          stroke="#66D97A"
          strokeWidth={4}
          strokeLinecap="round"
        />
      </AnimFade>

      <Sequence from={SPA_CLIPS_ADDED_FRAME} layout="none">
        <AddedClipCallout />
      </Sequence>

      <AnimPop delaySec={0.75} cx={890} cy={115}>
        <text
          x={890}
          y={122}
          textAnchor="middle"
          className="hand-label"
          fill="#9A72F8"
          fontSize={19}
        >
          {isUpdated ? "PRICE COMPONENT UPDATED" : "PRICE COMPONENT"}
        </text>
      </AnimPop>
      <AnimDrawPath
        d="M890,134 Q890,158 890,180"
        stroke="#9A72F8"
        strokeWidth={4.5}
        strokeLinecap="round"
        filter="url(#sketch)"
        length={70}
        delaySec={0.8}
        durationSec={0.35}
      />
      <AnimFade delaySec={1.08}>
        <path
          d="M881,170 L890,183 L899,170"
          fill="none"
          stroke="#9A72F8"
          strokeWidth={4}
          strokeLinecap="round"
        />
      </AnimFade>

      <AnimPop delaySec={1.05} cx={1142} cy={211}>
        <text
          x={1142}
          y={218}
          textAnchor="middle"
          className="hand-label"
          fill="#F89428"
          fontSize={18}
        >
          RELATED PRODUCT
        </text>
      </AnimPop>
      <AnimPop delaySec={1.1} cx={1142} cy={234}>
        <text
          x={1142}
          y={241}
          textAnchor="middle"
          className="hand-label"
          fill="#F89428"
          fontSize={18}
        >
          COMPONENT
        </text>
      </AnimPop>
      <AnimDrawPath
        d="M1142,256 Q1140,355 995,355"
        stroke="#F89428"
        strokeWidth={4.5}
        strokeLinecap="round"
        filter="url(#sketch)"
        length={240}
        delaySec={1.12}
        durationSec={0.45}
      />
      <AnimFade delaySec={1.5}>
        <path
          d="M1006,346 L993,355 L1006,364"
          fill="none"
          stroke="#F89428"
          strokeWidth={4}
          strokeLinecap="round"
        />
      </AnimFade>

      <AnimPop delaySec={1.35} cx={1142} cy={528}>
        <text
          x={1142}
          y={535}
          textAnchor="middle"
          className="hand-label"
          fill="#F45454"
          fontSize={18}
        >
          ADD PRODUCT
        </text>
      </AnimPop>
      <AnimPop delaySec={1.4} cx={1142} cy={551}>
        <text
          x={1142}
          y={558}
          textAnchor="middle"
          className="hand-label"
          fill="#F45454"
          fontSize={18}
        >
          TO CART
        </text>
      </AnimPop>
      <AnimDrawPath
        d="M1070,536 Q1025,525 978,484"
        stroke="#F45454"
        strokeWidth={4.5}
        strokeLinecap="round"
        filter="url(#sketch)"
        length={140}
        delaySec={1.42}
        durationSec={0.4}
      />
      <AnimFade delaySec={1.75}>
        <path
          d="M982,498 L976,482 L992,485"
          fill="none"
          stroke="#F45454"
          strokeWidth={4}
          strokeLinecap="round"
        />
      </AnimFade>
    </>
  );
});

function SpaDynamicContent() {
  const frame = useCurrentFrame();
  const { dummies, coffee } = DEMO_CART_ITEMS;
  const qty = frame >= SPA_QTY_BUMP_FRAME ? 2 : 1;
  const hasClips = frame >= SPA_CLIPS_ADDED_FRAME;
  const isUpdated = qty > 1 || hasClips;
  const totalItems = qty + coffee.qty + (hasClips ? 1 : 0);
  const subtotal =
    qty * dummies.price + coffee.qty * coffee.price + (hasClips ? DEMO_CLIP_ITEM.price : 0);

  return (
    <>
      <AnimPop delaySec={0.15} cx={640} cy={388}>
        <SpaBasketItems dummies={dummies} coffee={coffee} qty={qty} hasClips={hasClips} />
        <SpaBasketSidebar
          totalItems={totalItems}
          subtotal={subtotal}
          isUpdated={isUpdated}
          hasClips={hasClips}
        />
      </AnimPop>
      <SpaOuterCallouts isUpdated={isUpdated} />
    </>
  );
}

export function SpaScene() {
  return (
    <g>
      <AnimRise delaySec={0}>
        <text x={640} y={92} textAnchor="middle" className="hand-title" fontSize={52}>
          JAVASCRIPT
        </text>
      </AnimRise>
      <SpaDynamicContent />
    </g>
  );
}

function SummaryBorderRect() {
  const frame = useCurrentFrame();
  return (
    <rect
      x={34}
      y={146}
      width={1212}
      height={546}
      rx={4}
      fill="none"
      stroke="#4AA8F8"
      strokeWidth={3.5}
      filter="url(#sketch)"
      {...drawStrokeProps(frame, 0.15, 1.1, 3600)}
    />
  );
}

export function SummaryScene() {
  return (
    <g>
      <AnimFade delaySec={0}>
        <text x={640} y={64} textAnchor="middle" className="hand-title" fontSize={18}>
          SUMMARY CARD
        </text>
      </AnimFade>
      <AnimRise delaySec={0.08}>
        <text x={640} y={114} textAnchor="middle" className="hand-title" fontSize={50}>
          INTRODUCTION TO JAVASCRIPT
        </text>
      </AnimRise>

      <SummaryBorderRect />

      <AnimRise delaySec={0.35}>
        <text x={640} y={218} textAnchor="middle" className="hand-sub" fontSize={28}>
          A PROGRAMMING LANGUAGE ENABLING DYNAMIC
        </text>
      </AnimRise>
      <AnimRise delaySec={0.45}>
        <text x={640} y={256} textAnchor="middle" className="hand-sub" fontSize={28}>
          INTERACTION AND MANIPULATION OF WEBPAGE CONTENT
        </text>
      </AnimRise>

      <AnimDrawLine
        x1={60}
        y1={466}
        x2={1186}
        y2={466}
        stroke="#858E96"
        strokeWidth={5}
        strokeLinecap="round"
        filter="url(#sketch)"
        length={1150}
        delaySec={0.65}
        durationSec={0.75}
      />
      <AnimFade delaySec={1.3}>
        <polygon points="1182,456 1206,466 1182,476" fill="#858E96" />
      </AnimFade>

      {SUMMARY_DECADES.map((decade, index) => (
        <AnimFade key={decade.year} delaySec={0.8 + index * 0.1}>
          <line
            x1={decade.x}
            y1={448}
            x2={decade.x}
            y2={484}
            stroke="#858E96"
            strokeWidth={4.5}
            strokeLinecap="round"
          />
          <text
            x={decade.x}
            y={516}
            textAnchor="middle"
            className="hand-label"
            fill="#858E96"
            fontSize={24}
          >
            {decade.year}
          </text>
        </AnimFade>
      ))}

      {SUMMARY_JS_TICKS.map((tick, index) => {
        const delay = 1.15 + index * 0.24;
        return (
          <g key={tick.year}>
            <AnimPop delaySec={delay} cx={tick.x} cy={466}>
              <line
                x1={tick.x}
                y1={444}
                x2={tick.x}
                y2={488}
                stroke="#66D97A"
                strokeWidth={6}
                strokeLinecap="round"
              />
            </AnimPop>
            <AnimPop delaySec={delay + 0.06} cx={tick.x} cy={416}>
              <text
                x={tick.x}
                y={424}
                textAnchor="middle"
                className="hand-label"
                fill="#66D97A"
                fontSize={24}
              >
                {tick.year}
              </text>
            </AnimPop>
            <AnimRise delaySec={delay + 0.12}>
              <text
                x={tick.x}
                y={tick.pos === "top" ? 372 : 558}
                textAnchor="middle"
                className="hand-label"
                fill="#66D97A"
                fontSize={26}
              >
                {tick.label}
              </text>
            </AnimRise>
          </g>
        );
      })}
    </g>
  );
}
