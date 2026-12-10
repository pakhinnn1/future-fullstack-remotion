import { msToFrames } from "../../zen/motion";
import { buildLessonTimeline } from "../../zen/types";
import type { TimedSceneSpec } from "../../zen/types";

export type HjwSceneId =
  | "goal"
  | "analogy"
  | "recipe"
  | "code"
  | "kitchen"
  | "pipeline"
  | "summary";

export interface WipeCueSpec {
  readonly kind: "wipe";
  readonly startMs: number;
  readonly durationMs: number;
}

export interface DrawCueSpec {
  readonly kind: "draw";
  readonly startMs: number;
  readonly durationMs: number;
}

export interface PopCueSpec {
  readonly kind: "pop";
  readonly startMs: number;
  readonly durationMs: number;
}

export type HjwCueSpec = WipeCueSpec | DrawCueSpec | PopCueSpec;

export interface PopCenter {
  readonly cx: number;
  readonly cy: number;
}

export interface GearSpec {
  readonly cx: number;
  readonly cy: number;
  readonly teeth: number;
  readonly outerR: number;
  readonly rootR: number;
  readonly ringR: number;
  readonly hubR: number;
  readonly ratio: number;
  readonly phaseDeg: number;
}

export interface GearAssemblyConfig {
  readonly fill: string;
  readonly innerFill: string;
  readonly hubFill: string;
  readonly stroke: string;
  readonly strokeWidth: number;
  readonly gears: readonly [GearSpec, GearSpec, GearSpec];
}

export const HJW_GEAR_DEG_PER_SEC = 48;

export const HOW_JS_WORKS_SCENES = [
  {
    kind: "timed",
    id: "goal",
    title: "1. The Goal of JavaScript",
    durationFrames: msToFrames(7200),
    hideBrandHeader: false,
  },
  {
    kind: "timed",
    id: "analogy",
    title: "2. How JavaScript Works",
    durationFrames: msToFrames(8200),
    hideBrandHeader: false,
  },
  {
    kind: "timed",
    id: "recipe",
    title: "3. The Script (Recipe Breakdown)",
    durationFrames: msToFrames(9000),
    hideBrandHeader: false,
  },
  {
    kind: "timed",
    id: "code",
    title: "4. The Script (JavaScript Code)",
    durationFrames: msToFrames(7200),
    hideBrandHeader: false,
  },
  {
    kind: "timed",
    id: "kitchen",
    title: "5. The JavaScript Engine (Kitchen)",
    durationFrames: msToFrames(7800),
    hideBrandHeader: false,
  },
  {
    kind: "timed",
    id: "pipeline",
    title: "6. The JavaScript Engine (Browser)",
    durationFrames: msToFrames(7200),
    hideBrandHeader: false,
  },
  {
    kind: "timed",
    id: "summary",
    title: "7. Summary Card",
    durationFrames: msToFrames(8200),
    hideBrandHeader: false,
  },
] as const satisfies readonly TimedSceneSpec<HjwSceneId>[];

export const HOW_JS_WORKS_TIMELINE = buildLessonTimeline(HOW_JS_WORKS_SCENES);

export const POP_CENTERS = {
  "s1-left-card": { cx: 180, cy: 174 },
  "s1-right-card": { cx: 184, cy: 180 },
  "s2-c1-card": { cx: 82, cy: 122 },
  "s2-c2-card": { cx: 150, cy: 122 },
  "s2-c3-card": { cx: 63, cy: 102 },
  "s3-recipe": { cx: 82, cy: 122 },
  "s3-data-vals": { cx: 242.8, cy: 392.4 },
  "s3-con-vals": { cx: 235.6, cy: 610.4 },
  "s4-code-lines": { cx: 659.7, cy: 498.4 },
  "s5-c1-card": { cx: 82, cy: 122 },
  "s5-c2-card": { cx: 150, cy: 122 },
  "s5-c3-card": { cx: 63, cy: 102 },
  "s6-c1-card": { cx: 143, cy: 99 },
  "s6-c2-card": { cx: 122, cy: 117 },
  "s6-c3-card": { cx: 180, cy: 174 },
  "s7-js-icon": { cx: 21, cy: 21 },
  "s7-eng-card": { cx: 71, cy: 68 },
  "s7-out-card": { cx: 180, cy: 174 },
} as const satisfies Record<string, PopCenter>;

export type HjwPopCueId = keyof typeof POP_CENTERS;

export const TEXT_ANCHORS = {
  analogy: {
    scriptBracket: {
      x1: 355.2,
      x2: 448.7,
      xm: 394.0,
      pathD:
        "M 355.2 182 L 355.2 170 L 448.7 170 L 448.7 182 M 394.0 170 C 394.0 156, 402.0 149, 410.0 147",
      labelX: 456.0,
    },
    engineBracket: {
      x1: 693.5,
      x2: 940.1,
      xStem: 884.1,
      pathD:
        "M 693.5 182 L 693.5 170 L 940.1 170 L 940.1 182 M 884.1 170 C 888.1 157, 905.1 151, 923.1 150",
      labelX: 1012.1,
    },
  },
  code: {
    constructsBox: { x: 304.0, y: 364.8, width: 86.8, height: 27.3 },
    dataBox: { x: 717.6, y: 436.8, width: 38.8, height: 27.3 },
    dataArrowPath: "M 797.4 450 L 764.4 450 M 772.4 444 L 763.4 450 L 772.4 456",
    dataLabelX: 808.4,
  },
} as const;

export const PIPELINE_GEARS: GearAssemblyConfig = {
  fill: "#9c7ef5",
  innerFill: "#dccdfd",
  hubFill: "#9c7ef5",
  stroke: "#5e3fe1",
  strokeWidth: 2.6,
  gears: [
    {
      cx: 152,
      cy: 86,
      teeth: 12,
      outerR: 55,
      rootR: 44,
      ringR: 34,
      hubR: 16,
      ratio: 1,
      phaseDeg: 0,
    },
    {
      cx: 74,
      cy: 132,
      teeth: 10,
      outerR: 45,
      rootR: 35,
      ringR: 25,
      hubR: 12,
      ratio: -12 / 10,
      phaseDeg: 18,
    },
    {
      cx: 146,
      cy: 175,
      teeth: 10,
      outerR: 40,
      rootR: 31,
      ringR: 22,
      hubR: 10,
      ratio: 12 / 10,
      phaseDeg: 9,
    },
  ],
};

export const SUMMARY_GEARS: GearAssemblyConfig = {
  fill: "#5aa9f8",
  innerFill: "#c0e0fc",
  hubFill: "#3494f0",
  stroke: "#1e6fd9",
  strokeWidth: 1.9,
  gears: [
    {
      cx: 90,
      cy: 49,
      teeth: 12,
      outerR: 32,
      rootR: 25.5,
      ringR: 19.5,
      hubR: 9.5,
      ratio: 1,
      phaseDeg: 0,
    },
    {
      cx: 43,
      cy: 76,
      teeth: 10,
      outerR: 26,
      rootR: 20.5,
      ringR: 14.5,
      hubR: 7,
      ratio: -12 / 10,
      phaseDeg: 18,
    },
    {
      cx: 86,
      cy: 102,
      teeth: 10,
      outerR: 23,
      rootR: 18,
      ringR: 12.5,
      hubR: 6,
      ratio: 12 / 10,
      phaseDeg: 9,
    },
  ],
};

export const HJW_CUES = {
  goal: {
    "s1-title": { kind: "wipe", startMs: 40, durationMs: 380 },
    "s1-sub1": { kind: "wipe", startMs: 300, durationMs: 460 },
    "s1-sub2": { kind: "wipe", startMs: 660, durationMs: 460 },
    "s1-left-hdr": { kind: "wipe", startMs: 1020, durationMs: 280 },
    "s1-left-card": { kind: "pop", startMs: 1160, durationMs: 340 },
    "s1-mid-arrow": { kind: "draw", startMs: 1460, durationMs: 300 },
    "s1-mid-lbl1": { kind: "wipe", startMs: 1540, durationMs: 220 },
    "s1-mid-lbl2": { kind: "wipe", startMs: 1680, durationMs: 220 },
    "s1-right-hdr": { kind: "wipe", startMs: 1840, durationMs: 280 },
    "s1-right-card": { kind: "pop", startMs: 1980, durationMs: 340 },
    "s1-hl-1": { kind: "draw", startMs: 2320, durationMs: 240 },
    "s1-ar-1": { kind: "draw", startMs: 2420, durationMs: 220 },
    "s1-lbl-1": { kind: "wipe", startMs: 2500, durationMs: 220 },
    "s1-hl-2": { kind: "draw", startMs: 2680, durationMs: 240 },
    "s1-ar-2": { kind: "draw", startMs: 2780, durationMs: 220 },
    "s1-lbl-2": { kind: "wipe", startMs: 2860, durationMs: 220 },
    "s1-hl-3": { kind: "draw", startMs: 3040, durationMs: 240 },
    "s1-ar-3": { kind: "draw", startMs: 3140, durationMs: 220 },
    "s1-lbl-3": { kind: "wipe", startMs: 3220, durationMs: 220 },
    "s1-hl-4": { kind: "draw", startMs: 3400, durationMs: 240 },
    "s1-ar-4": { kind: "draw", startMs: 3500, durationMs: 220 },
    "s1-lbl-4": { kind: "wipe", startMs: 3580, durationMs: 220 },
  },
  analogy: {
    "s2-title": { kind: "wipe", startMs: 60, durationMs: 460 },
    "s2-sub1": { kind: "wipe", startMs: 420, durationMs: 440 },
    "s2-sub2": { kind: "wipe", startMs: 860, durationMs: 440 },
    "s2-brk-1": { kind: "draw", startMs: 1400, durationMs: 360 },
    "s2-brk-lbl1": { kind: "wipe", startMs: 1580, durationMs: 250 },
    "s2-brk-2": { kind: "draw", startMs: 1820, durationMs: 420 },
    "s2-brk-lbl2": { kind: "wipe", startMs: 2080, durationMs: 260 },
    "s2-c1-h": { kind: "wipe", startMs: 2400, durationMs: 260 },
    "s2-c1-sub": { kind: "wipe", startMs: 2580, durationMs: 300 },
    "s2-c1-card": { kind: "pop", startMs: 2780, durationMs: 380 },
    "s2-c1-bot": { kind: "wipe", startMs: 3060, durationMs: 300 },
    "s2-ar-1": { kind: "draw", startMs: 3380, durationMs: 320 },
    "s2-c2-h": { kind: "wipe", startMs: 3580, durationMs: 260 },
    "s2-c2-sub": { kind: "wipe", startMs: 3760, durationMs: 300 },
    "s2-c2-card": { kind: "pop", startMs: 3960, durationMs: 400 },
    "s2-c2-bot": { kind: "wipe", startMs: 4260, durationMs: 300 },
    "s2-ar-2": { kind: "draw", startMs: 4580, durationMs: 320 },
    "s2-c3-h": { kind: "wipe", startMs: 4780, durationMs: 250 },
    "s2-c3-sub": { kind: "wipe", startMs: 4940, durationMs: 280 },
    "s2-c3-card": { kind: "pop", startMs: 5140, durationMs: 380 },
    "s2-c3-bot": { kind: "wipe", startMs: 5420, durationMs: 300 },
  },
  recipe: {
    "s3-title": { kind: "wipe", startMs: 60, durationMs: 420 },
    "s3-sub1": { kind: "wipe", startMs: 400, durationMs: 440 },
    "s3-sub2": { kind: "wipe", startMs: 860, durationMs: 440 },
    "s3-recipe": { kind: "pop", startMs: 1340, durationMs: 400 },
    "s3-data-h": { kind: "wipe", startMs: 1740, durationMs: 250 },
    "s3-data-sub": { kind: "wipe", startMs: 1920, durationMs: 300 },
    "s3-data-vals": { kind: "pop", startMs: 2140, durationMs: 300 },
    "s3-data-box": { kind: "draw", startMs: 2340, durationMs: 440 },
    "s3-hi-ing": { kind: "draw", startMs: 2500, durationMs: 360 },
    "s3-data-conn": { kind: "draw", startMs: 2620, durationMs: 340 },
    "s3-con-h": { kind: "wipe", startMs: 2980, durationMs: 260 },
    "s3-con-sub": { kind: "wipe", startMs: 3180, durationMs: 320 },
    "s3-con-vals": { kind: "pop", startMs: 3400, durationMs: 300 },
    "s3-con-box": { kind: "draw", startMs: 3600, durationMs: 460 },
    "s3-hi-eq": { kind: "draw", startMs: 3780, durationMs: 360 },
    "s3-con-conn": { kind: "draw", startMs: 3900, durationMs: 340 },
    "s3-hi-ins": { kind: "draw", startMs: 4260, durationMs: 380 },
    "s3-scr-conn": { kind: "draw", startMs: 4420, durationMs: 340 },
    "s3-scr-h": { kind: "wipe", startMs: 4600, durationMs: 250 },
    "s3-scr-sub": { kind: "wipe", startMs: 4780, durationMs: 360 },
    "s3-step-1": { kind: "wipe", startMs: 5140, durationMs: 360 },
    "s3-step-2": { kind: "wipe", startMs: 5500, durationMs: 360 },
    "s3-step-3": { kind: "wipe", startMs: 5860, durationMs: 320 },
    "s3-step-4": { kind: "wipe", startMs: 6180, durationMs: 360 },
    "s3-scr-box": { kind: "draw", startMs: 6520, durationMs: 520 },
  },
  code: {
    "s4-code-lines": { kind: "pop", startMs: 80, durationMs: 460 },
    "s4-code-border": { kind: "draw", startMs: 400, durationMs: 440 },
    "s4-data-box": { kind: "draw", startMs: 1160, durationMs: 340 },
    "s4-data-ar": { kind: "draw", startMs: 1400, durationMs: 260 },
    "s4-data-lbl": { kind: "wipe", startMs: 1560, durationMs: 250 },
    "s4-con-box": { kind: "draw", startMs: 2120, durationMs: 360 },
    "s4-con-ar": { kind: "draw", startMs: 2380, durationMs: 300 },
    "s4-con-lbl": { kind: "wipe", startMs: 2580, durationMs: 260 },
    "s4-scr-brk": { kind: "draw", startMs: 3180, durationMs: 500 },
    "s4-scr-lbl": { kind: "wipe", startMs: 3520, durationMs: 260 },
  },
  kitchen: {
    "s5-title": { kind: "wipe", startMs: 60, durationMs: 460 },
    "s5-sub1": { kind: "wipe", startMs: 420, durationMs: 440 },
    "s5-sub2": { kind: "wipe", startMs: 880, durationMs: 440 },
    "s5-c1-h": { kind: "wipe", startMs: 1440, durationMs: 250 },
    "s5-c1-card": { kind: "pop", startMs: 1620, durationMs: 360 },
    "s5-c1-bot": { kind: "wipe", startMs: 1880, durationMs: 280 },
    "s5-ar-1": { kind: "draw", startMs: 2180, durationMs: 320 },
    "s5-c2-h": { kind: "wipe", startMs: 2380, durationMs: 250 },
    "s5-c2-card": { kind: "pop", startMs: 2560, durationMs: 400 },
    "s5-data-ar": { kind: "draw", startMs: 3040, durationMs: 300 },
    "s5-data-lbl": { kind: "wipe", startMs: 3200, durationMs: 250 },
    "s5-con-ar": { kind: "draw", startMs: 3540, durationMs: 300 },
    "s5-con-lbl": { kind: "wipe", startMs: 3700, durationMs: 260 },
    "s5-c2-bot": { kind: "wipe", startMs: 4020, durationMs: 300 },
    "s5-ar-2": { kind: "draw", startMs: 4360, durationMs: 320 },
    "s5-c3-h": { kind: "wipe", startMs: 4560, durationMs: 250 },
    "s5-c3-card": { kind: "pop", startMs: 4740, durationMs: 380 },
    "s5-c3-bot": { kind: "wipe", startMs: 5020, durationMs: 300 },
  },
  pipeline: {
    "s6-c1-h": { kind: "wipe", startMs: 80, durationMs: 260 },
    "s6-c1-card": { kind: "pop", startMs: 260, durationMs: 380 },
    "s6-c1-bot": { kind: "wipe", startMs: 540, durationMs: 300 },
    "s6-ar-1": { kind: "draw", startMs: 960, durationMs: 300 },
    "s6-c2-h": { kind: "wipe", startMs: 1160, durationMs: 300 },
    "s6-c2-card": { kind: "pop", startMs: 1380, durationMs: 400 },
    "s6-c2-bot": { kind: "wipe", startMs: 1740, durationMs: 320 },
    "s6-ar-2": { kind: "draw", startMs: 2180, durationMs: 300 },
    "s6-c3-h": { kind: "wipe", startMs: 2400, durationMs: 300 },
    "s6-c3-card": { kind: "pop", startMs: 2620, durationMs: 400 },
    "s6-c3-bot": { kind: "wipe", startMs: 2980, durationMs: 340 },
  },
  summary: {
    "s7-eyebrow": { kind: "wipe", startMs: 60, durationMs: 280 },
    "s7-title": { kind: "wipe", startMs: 240, durationMs: 460 },
    "s7-js-icon": { kind: "pop", startMs: 820, durationMs: 320 },
    "s7-ar-script": { kind: "draw", startMs: 1060, durationMs: 280 },
    "s7-lbl-script": { kind: "wipe", startMs: 1220, durationMs: 240 },
    "s7-ar-to-eng": { kind: "draw", startMs: 1580, durationMs: 460 },
    "s7-eng-card": { kind: "pop", startMs: 1940, durationMs: 380 },
    "s7-ar-eng-lbl": { kind: "draw", startMs: 2240, durationMs: 260 },
    "s7-lbl-eng": { kind: "wipe", startMs: 2380, durationMs: 280 },
    "s7-ar-to-out": { kind: "draw", startMs: 2780, durationMs: 400 },
    "s7-out-card": { kind: "pop", startMs: 3080, durationMs: 400 },
    "s7-ar-out-lbl": { kind: "draw", startMs: 3400, durationMs: 260 },
    "s7-lbl-out": { kind: "wipe", startMs: 3540, durationMs: 280 },
    "s7-frame": { kind: "draw", startMs: 3980, durationMs: 520 },
  },
} as const satisfies Record<HjwSceneId, Record<string, HjwCueSpec>>;
