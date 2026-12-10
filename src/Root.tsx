import { Composition } from "remotion";
import { CSS_SPECIFICITY_TOTAL_FRAMES, CssSpecificityComposition } from "./lessons/css-specificity";
import {
  HOW_JS_WORKS_TOTAL_FRAMES,
  HowJavaScriptWorksComposition,
} from "./lessons/how-javascript-works";
import { INTRO_TO_JS_TOTAL_FRAMES, IntroToJavaScriptComposition } from "./lessons/intro-to-js";
import { ZEN_VIDEO } from "./zen/tokens";
import type { LessonRegistration } from "./zen/types";

const LESSONS = [
  {
    id: "CssSpecificity",
    component: CssSpecificityComposition,
    durationInFrames: CSS_SPECIFICITY_TOTAL_FRAMES,
    fps: ZEN_VIDEO.fps,
    width: ZEN_VIDEO.width,
    height: ZEN_VIDEO.height,
  },
  {
    id: "IntroToJavaScript",
    component: IntroToJavaScriptComposition,
    durationInFrames: INTRO_TO_JS_TOTAL_FRAMES,
    fps: ZEN_VIDEO.fps,
    width: ZEN_VIDEO.width,
    height: ZEN_VIDEO.height,
  },
  {
    id: "HowJavaScriptWorks",
    component: HowJavaScriptWorksComposition,
    durationInFrames: HOW_JS_WORKS_TOTAL_FRAMES,
    fps: ZEN_VIDEO.fps,
    width: ZEN_VIDEO.width,
    height: ZEN_VIDEO.height,
  },
] as const satisfies readonly LessonRegistration[];

export function RemotionRoot() {
  return (
    <>
      {LESSONS.map((lesson) => (
        <Composition
          key={lesson.id}
          id={lesson.id}
          component={lesson.component}
          durationInFrames={lesson.durationInFrames}
          fps={lesson.fps}
          width={lesson.width}
          height={lesson.height}
        />
      ))}
    </>
  );
}
