import { type BeatSceneSpec, buildLessonTimeline } from "../../zen/types";

export type CssSceneId =
  | "intro"
  | "cascade"
  | "conflicting"
  | "sports"
  | "what-is"
  | "calculation"
  | "guidance"
  | "summary"
  | "quill-lab";

export type CssSceneSpec = BeatSceneSpec<CssSceneId>;

export const CSS_SPECIFICITY_SCENES: readonly CssSceneSpec[] = [
  {
    kind: "beats",
    id: "intro",
    title: "00. Introduction - Specificity Overview",
    beatDurations: [20, 24, 24, 24],
    holdFrames: 48,
    hideBrandHeader: false,
  },
  {
    kind: "beats",
    id: "cascade",
    title: "01. The CSS Cascade",
    beatDurations: [20, 24, 24, 24, 24, 24, 24],
    holdFrames: 48,
    hideBrandHeader: false,
  },
  {
    kind: "beats",
    id: "conflicting",
    title: "02. Conflicting Selectors",
    beatDurations: [20, 24, 24, 24, 24, 24],
    holdFrames: 48,
    hideBrandHeader: false,
  },
  {
    kind: "beats",
    id: "sports",
    title: "03. Sports Table Analogy",
    beatDurations: [20, 24, 24, 24, 24, 24, 24],
    holdFrames: 48,
    hideBrandHeader: false,
  },
  {
    kind: "beats",
    id: "what-is",
    title: "04. What Is Specificity?",
    beatDurations: [20, 24, 24, 24, 24],
    holdFrames: 48,
    hideBrandHeader: false,
  },
  {
    kind: "beats",
    id: "calculation",
    title: "05. Calculating Specificity",
    beatDurations: [20, 24, 24, 24, 24, 24, 24, 24],
    holdFrames: 48,
    hideBrandHeader: false,
  },
  {
    kind: "beats",
    id: "guidance",
    title: "06. Specificity Design Guidance",
    beatDurations: [20, 24, 24, 24],
    holdFrames: 48,
    hideBrandHeader: false,
  },
  {
    kind: "beats",
    id: "summary",
    title: "07. Specificity Summary Card",
    beatDurations: [20, 24, 24, 24, 24],
    holdFrames: 48,
    hideBrandHeader: false,
  },
  {
    kind: "beats",
    id: "quill-lab",
    title: "08. Quill CTA & DevTools",
    beatDurations: [36, 48],
    holdFrames: 54,
    hideBrandHeader: false,
  },
];

export const CSS_SPECIFICITY_TIMELINE = buildLessonTimeline(CSS_SPECIFICITY_SCENES);
