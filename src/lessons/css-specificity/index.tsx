import { Sequence, useCurrentFrame } from "remotion";
import { ZEN_COLORS } from "../../zen/tokens";
import { ZenStage } from "../../zen/ZenStage";
import { CSS_SPECIFICITY_TIMELINE, type CssSceneSpec } from "./data";
import { MarkerWobbleFilter } from "./primitives";
import {
  CalculationScene,
  GuidanceScene,
  QuillLabScene,
  SummaryScene,
} from "./scenes/CalculationScenes";
import {
  CascadeScene,
  ConflictingScene,
  IntroScene,
  SportsScene,
  WhatIsScene,
} from "./scenes/TheoryScenes";

function renderScene(scene: CssSceneSpec) {
  switch (scene.id) {
    case "intro":
      return <IntroScene beatDurations={scene.beatDurations} />;
    case "cascade":
      return <CascadeScene beatDurations={scene.beatDurations} />;
    case "conflicting":
      return <ConflictingScene beatDurations={scene.beatDurations} />;
    case "sports":
      return <SportsScene beatDurations={scene.beatDurations} />;
    case "what-is":
      return <WhatIsScene beatDurations={scene.beatDurations} />;
    case "calculation":
      return <CalculationScene beatDurations={scene.beatDurations} />;
    case "guidance":
      return <GuidanceScene beatDurations={scene.beatDurations} />;
    case "summary":
      return <SummaryScene beatDurations={scene.beatDurations} />;
    case "quill-lab":
      return <QuillLabScene beatDurations={scene.beatDurations} />;
    default: {
      const _exhaustive: never = scene.id;
      return _exhaustive;
    }
  }
}

export const CSS_SPECIFICITY_TOTAL_FRAMES = CSS_SPECIFICITY_TIMELINE.totalFrames;

export function CssSpecificityComposition() {
  const frame = useCurrentFrame();
  const activeEntry = CSS_SPECIFICITY_TIMELINE.entries.find(
    (entry) => frame >= entry.startFrame && frame < entry.startFrame + entry.durationFrames,
  );
  const hideBrand = activeEntry?.scene.hideBrandHeader ?? false;

  return (
    <ZenStage
      stageBg={ZEN_COLORS.whiteboard}
      showHtmlBrandHeader={!hideBrand}
      svgDefs={<MarkerWobbleFilter />}
    >
      {CSS_SPECIFICITY_TIMELINE.entries.map((entry) => (
        <Sequence
          key={entry.scene.id}
          from={entry.startFrame}
          durationInFrames={entry.durationFrames}
          name={entry.scene.title}
        >
          {renderScene(entry.scene)}
        </Sequence>
      ))}
    </ZenStage>
  );
}
