import type { ReactNode } from "react";
import { Sequence } from "remotion";
import { SvgBrandHeader } from "../../zen/BrandHeader";
import { ZEN_COLORS, ZEN_VIDEO } from "../../zen/tokens";
import { ZenStage } from "../../zen/ZenStage";
import { INTRO_TO_JS_TIMELINE } from "./data";
import type { JsSceneId } from "./data";
import { FullstackScene, SpaScene, SummaryScene } from "./scenes/ArchitectureScenes";
import { BrowsersScene, IntroScene, TimelineScene } from "./scenes/OverviewScenes";

export const INTRO_TO_JS_TOTAL_FRAMES = INTRO_TO_JS_TIMELINE.totalFrames;

function renderScene(sceneId: JsSceneId): ReactNode {
  switch (sceneId) {
    case "intro":
      return <IntroScene />;
    case "timeline":
      return <TimelineScene />;
    case "browsers":
      return <BrowsersScene />;
    case "fullstack":
      return <FullstackScene />;
    case "spa":
      return <SpaScene />;
    case "summary":
      return <SummaryScene />;
    default: {
      const _exhaustive: never = sceneId;
      return _exhaustive;
    }
  }
}

export function IntroToJavaScriptComposition() {
  return (
    <ZenStage stageBg={ZEN_COLORS.chalkboard} showHtmlBrandHeader={false}>
      <svg
        viewBox={`0 0 ${ZEN_VIDEO.width} ${ZEN_VIDEO.height}`}
        width={ZEN_VIDEO.width}
        height={ZEN_VIDEO.height}
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <defs>
          <filter
            id="sketch"
            filterUnits="userSpaceOnUse"
            x={0}
            y={0}
            width={ZEN_VIDEO.width}
            height={ZEN_VIDEO.height}
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency={0.035}
              numOctaves={2}
              result="noise"
              seed={3}
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={1.6}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
          <filter id="packetGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation={4} result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect x={0} y={0} width={ZEN_VIDEO.width} height={ZEN_VIDEO.height} fill="#1A1A1A" />
        <SvgBrandHeader />
        {INTRO_TO_JS_TIMELINE.entries.map((entry) => (
          <Sequence
            key={entry.scene.id}
            from={entry.startFrame}
            durationInFrames={entry.durationFrames}
            layout="none"
          >
            {renderScene(entry.scene.id)}
          </Sequence>
        ))}
      </svg>
    </ZenStage>
  );
}
