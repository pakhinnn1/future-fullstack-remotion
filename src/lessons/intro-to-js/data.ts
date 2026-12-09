import { msToFrames } from "../../zen/motion";
import { buildLessonTimeline } from "../../zen/types";
import type { TimedSceneSpec } from "../../zen/types";

export type JsSceneId = "intro" | "timeline" | "browsers" | "fullstack" | "spa" | "summary";

export type TechKind = "html" | "css" | "js";

export type TimelinePos = "top" | "bottom";

export type MilestoneDecoration =
  | { readonly kind: "badge"; readonly tech: TechKind }
  | { readonly kind: "frameworks" }
  | { readonly kind: "none" };

export interface TimelineMilestone {
  readonly year: number;
  readonly tech: TechKind;
  readonly color: string;
  readonly x: number;
  readonly pos: TimelinePos;
  readonly label: readonly string[];
  readonly decoration: MilestoneDecoration;
}

export interface DecadeTick {
  readonly year: number;
  readonly x: number;
}

export type EraId = "html" | "css" | "async" | "spa";

export type ReloadType = "full" | "partial" | "component";

export interface EraSpec {
  readonly id: EraId;
  readonly title: string;
  readonly frontStack: readonly string[];
  readonly backStack: readonly string[];
  readonly req1: readonly string[];
  readonly req2: readonly string[];
  readonly res2: readonly string[];
  readonly res1: readonly string[];
  readonly banner: string;
  readonly subCallout: string;
  readonly reloadType: ReloadType;
}

export interface PacketLeg {
  readonly x1: number;
  readonly y1: number;
  readonly x2: number;
  readonly y2: number;
  readonly color: string;
}

export interface CodeBarRow {
  readonly w1: number;
  readonly w2: number;
}

export interface DemoCartItem {
  readonly id: "dummies" | "coffee";
  readonly name: string;
  readonly sub: string;
  readonly price: number;
  readonly qty: number;
  readonly accent: string;
  readonly stroke: string;
}

export interface DemoCartItems {
  readonly dummies: DemoCartItem;
  readonly coffee: DemoCartItem;
}

export interface DemoClipItem {
  readonly name: string;
  readonly shortName: string;
  readonly price: number;
}

export interface SummaryTick {
  readonly year: number;
  readonly x: number;
  readonly label: string;
  readonly pos: TimelinePos;
}

export const INTRO_TO_JS_SCENES: readonly TimedSceneSpec<JsSceneId>[] = [
  {
    kind: "timed",
    id: "intro",
    title: "What is JavaScript?",
    durationFrames: msToFrames(7500),
    hideBrandHeader: false,
  },
  {
    kind: "timed",
    id: "timeline",
    title: "Evolution of the Web",
    durationFrames: msToFrames(9500),
    hideBrandHeader: false,
  },
  {
    kind: "timed",
    id: "browsers",
    title: "Text-Based vs Graphical",
    durationFrames: msToFrames(8000),
    hideBrandHeader: false,
  },
  {
    kind: "timed",
    id: "fullstack",
    title: "Full-Stack Request Flow",
    durationFrames: msToFrames(9500),
    hideBrandHeader: false,
  },
  {
    kind: "timed",
    id: "spa",
    title: "SPA Component Slicing",
    durationFrames: msToFrames(9000),
    hideBrandHeader: false,
  },
  {
    kind: "timed",
    id: "summary",
    title: "Summary Card",
    durationFrames: msToFrames(7500),
    hideBrandHeader: false,
  },
];

export const INTRO_TO_JS_TIMELINE = buildLessonTimeline(INTRO_TO_JS_SCENES);

export const FEATURED_TIMELINE_MILESTONE: TimelineMilestone = {
  year: 2011,
  tech: "js",
  color: "#66D97A",
  x: 760,
  pos: "bottom",
  label: ["GROWTH OF COMPLEX SINGLE", "PAGE APPLICATIONS (SPAs) LIKE", "ANGULAR, REACT AND VUE"],
  decoration: { kind: "frameworks" },
};

export const TIMELINE_DATA: readonly TimelineMilestone[] = [
  {
    year: 1991,
    tech: "html",
    color: "#9A72F8",
    x: 185,
    pos: "top",
    label: ["FIRST HTML WEBPAGE", "DEVELOPED FOR SHARING", "SCIENTIFIC WORK"],
    decoration: { kind: "badge", tech: "html" },
  },
  {
    year: 1995,
    tech: "html",
    color: "#9A72F8",
    x: 292,
    pos: "bottom",
    label: ["GRAPHIC-BASED BROWSERS", "LEADS TO WIDESPREAD", "ADOPTION"],
    decoration: { kind: "none" },
  },
  {
    year: 1996,
    tech: "css",
    color: "#4AA8F8",
    x: 335,
    pos: "top",
    label: ["CSS INTRODUCED TO ADD", "VISUAL STYLING TO HTML"],
    decoration: { kind: "badge", tech: "css" },
  },
  {
    year: 1997,
    tech: "js",
    color: "#66D97A",
    x: 390,
    pos: "top",
    label: ["JAVASCRIPT ADDED TO THE", "BROWSER FOR SIMPLE", "INTERACTIVITY"],
    decoration: { kind: "badge", tech: "js" },
  },
  {
    year: 2001,
    tech: "js",
    color: "#66D97A",
    x: 488,
    pos: "bottom",
    label: [
      "ASYNCHRONOUS DATA LOADING",
      "ALLOWS FOR SOME LIVE CONTENT",
      "UPDATES WITHOUT PAGE RELOADS",
    ],
    decoration: { kind: "none" },
  },
  {
    year: 2009,
    tech: "js",
    color: "#66D97A",
    x: 705,
    pos: "top",
    label: ["NODE.JS ALLOWS", "JAVASCRIPT ON", "SERVER SIDE"],
    decoration: { kind: "none" },
  },
  FEATURED_TIMELINE_MILESTONE,
  {
    year: 2012,
    tech: "css",
    color: "#4AA8F8",
    x: 808,
    pos: "top",
    label: ["MEDIA QUERIES", "INTRODUCED FOR", "RESPONSIVE LAYOUTS"],
    decoration: { kind: "none" },
  },
  {
    year: 2017,
    tech: "css",
    color: "#4AA8F8",
    x: 938,
    pos: "bottom",
    label: ["FLEXIBLE LAYOUTS WITH", "FLEXBOX AND GRID"],
    decoration: { kind: "none" },
  },
];

export const TIMELINE_DECADES: readonly DecadeTick[] = [
  { year: 1990, x: 110 },
  { year: 2000, x: 435 },
  { year: 2010, x: 745 },
  { year: 2020, x: 1055 },
];

const HTML_ERA: EraSpec = {
  id: "html",
  title: "HTML",
  frontStack: ["HTML"],
  backStack: ["PHP"],
  req1: ["USER INPUTS", "'COFFEE'"],
  req2: ["SEARCHES FOR", "COFFEE"],
  res2: ["LIST OF COFFEE"],
  res1: ["GENERATES", "HTML PAGE", "WITH COFFEE"],
  banner: "A NEW HTML PAGE LOADS FOR EACH REQUEST",
  subCallout: "",
  reloadType: "full",
};

const CSS_ERA: EraSpec = {
  id: "css",
  title: "CSS",
  frontStack: ["HTML", "CSS"],
  backStack: ["PHP"],
  req1: ["USER INPUTS", "'COFFEE'"],
  req2: ["SEARCHES FOR", "COFFEE"],
  res2: ["LIST OF COFFEE"],
  res1: ["GENERATES", "HTML PAGE", "WITH COFFEE"],
  banner: "A NEW STYLED HTML PAGE LOADS FOR EACH REQUEST",
  subCallout: "RESPONSIVE WITH FLEXIBLE LAYOUTS",
  reloadType: "full",
};

const ASYNC_ERA: EraSpec = {
  id: "async",
  title: "JAVASCRIPT",
  frontStack: ["HTML  CSS", "JAVASCRIPT"],
  backStack: ["PHP"],
  req1: ["INCREASE", "QUANTITY"],
  req2: ["SAVES UPDATED", "QUANTITY & COST"],
  res2: ["CONFIRMS", "UPDATED QUANTITY", "& COST"],
  res1: ["UPDATES QUANTITY", "& COST ON", "HTML PAGE"],
  banner: "SOME CONTENT IS ABLE TO UPDATE WITHOUT A FULL HTML PAGE RELOAD",
  subCallout: "",
  reloadType: "partial",
};

const SPA_ERA: EraSpec = {
  id: "spa",
  title: "JAVASCRIPT",
  frontStack: ["HTML  CSS", "JAVASCRIPT", "JAVASCRIPT FRAMEWORKS"],
  backStack: ["PHP", "NODE.JS"],
  req1: ["ADD NEW", "PRODUCT"],
  req2: ["SAVES UPDATED", "QUANTITY & COST"],
  res2: ["CONFIRMS", "UPDATED QUANTITY", "& COST"],
  res1: ["ADDS PRODUCT", "AND UPDATES", "PRICING"],
  banner: "ONLY THE NECESSARY CONTENT IS UPDATED WITHOUT A FULL PAGE RELOAD",
  subCallout: "",
  reloadType: "component",
};

export const ERAS: Readonly<Record<EraId, EraSpec>> = {
  html: HTML_ERA,
  css: CSS_ERA,
  async: ASYNC_ERA,
  spa: SPA_ERA,
};

export const PACKET_LEGS: readonly [PacketLeg, PacketLeg, PacketLeg, PacketLeg] = [
  { x1: 414, y1: 352, x2: 538, y2: 352, color: "#F89428" },
  { x1: 784, y1: 352, x2: 908, y2: 352, color: "#F89428" },
  { x1: 908, y1: 388, x2: 784, y2: 388, color: "#66D97A" },
  { x1: 538, y1: 388, x2: 414, y2: 388, color: "#66D97A" },
];

export const CODE_BAR_ROWS: readonly CodeBarRow[] = [
  { w1: 44, w2: 58 },
  { w1: 28, w2: 42 },
  { w1: 62, w2: 34 },
  { w1: 18, w2: 66 },
  { w1: 52, w2: 30 },
  { w1: 38, w2: 54 },
  { w1: 70, w2: 24 },
  { w1: 26, w2: 52 },
  { w1: 48, w2: 40 },
  { w1: 60, w2: 32 },
];

export const DATABASE_TIERS: readonly number[] = [3, 2, 1, 0];

export const DEMO_CART_ITEMS: DemoCartItems = {
  dummies: {
    id: "dummies",
    name: "Baby Dummies (2-Pack, 0–6 Months)",
    sub: "In stock · Eligible for FREE Delivery",
    price: 9.0,
    qty: 1,
    accent: "#FEE2E2",
    stroke: "#FCA5A5",
  },
  coffee: {
    id: "coffee",
    name: "L'OR Espresso Ristretto Coffee Pods (x40)",
    sub: "In stock · Subscribe & Save",
    price: 10.0,
    qty: 1,
    accent: "#FEF3C7",
    stroke: "#FCD34D",
  },
};

export const DEMO_CLIP_ITEM: DemoClipItem = {
  name: "4-Pack Dummy Clip Holders (Added!)",
  shortName: "Dummy Clips (4-Pack)",
  price: 5.99,
};

export const SUMMARY_JS_TICKS: readonly SummaryTick[] = [
  { year: 1997, x: 315, label: "SIMPLE INTERACTIVITY", pos: "top" },
  { year: 2001, x: 448, label: "ASYNC UPDATES", pos: "bottom" },
  { year: 2009, x: 698, label: "NODE.JS", pos: "top" },
  { year: 2011, x: 782, label: "SPAs", pos: "bottom" },
];

export const SUMMARY_DECADES: readonly DecadeTick[] = [
  { year: 1990, x: 96 },
  { year: 2000, x: 404 },
  { year: 2010, x: 730 },
  { year: 2020, x: 1038 },
];
