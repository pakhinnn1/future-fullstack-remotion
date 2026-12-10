import type { ReactNode } from "react";
import { Sequence } from "remotion";
import { ZEN_VIDEO } from "../../zen/tokens";
import { ZenStage } from "../../zen/ZenStage";
import { HOW_JS_WORKS_TIMELINE } from "./data";
import type { HjwSceneId } from "./data";
import { HjwBrandHeader, HjwDefs } from "./defs";
import { HJW_COLORS } from "./tokens";

export const HOW_JS_WORKS_TOTAL_FRAMES = HOW_JS_WORKS_TIMELINE.totalFrames;

function renderScene(sceneId: HjwSceneId): ReactNode {
  switch (sceneId) {
    case "goal":
      return null;
    case "analogy":
      return null;
    case "recipe":
      return null;
    case "code":
      return null;
    case "kitchen":
      return null;
    case "pipeline":
      return null;
    case "summary":
      return null;
    default: {
      const _exhaustive: never = sceneId;
      return _exhaustive;
    }
  }
}

export function HowJavaScriptWorksComposition() {
  return (
    <ZenStage stageBg={HJW_COLORS.bg} showHtmlBrandHeader={false}>
      <svg
        viewBox={`0 0 ${ZEN_VIDEO.width} ${ZEN_VIDEO.height}`}
        width={ZEN_VIDEO.width}
        height={ZEN_VIDEO.height}
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <defs>
          <HjwDefs />
        </defs>
        <rect x={0} y={0} width={ZEN_VIDEO.width} height={ZEN_VIDEO.height} fill={HJW_COLORS.bg} />
        <HjwBrandHeader />
        {HOW_JS_WORKS_TIMELINE.entries.map((entry) => (
          <Sequence
            key={entry.scene.id}
            name={entry.scene.title}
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
