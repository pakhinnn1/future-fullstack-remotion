import type { ReactNode } from "react";
import { AbsoluteFill } from "remotion";
import { HtmlBrandHeader } from "./BrandHeader";
import { ZEN_COLORS, ZEN_VIDEO } from "./tokens";

interface ZenStageProps {
  readonly stageBg: string;
  readonly showHtmlBrandHeader: boolean;
  readonly svgDefs?: ReactNode;
  readonly children: ReactNode;
}

export function ZenStage({ stageBg, showHtmlBrandHeader, svgDefs, children }: ZenStageProps) {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: ZEN_COLORS.shell,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {svgDefs ? (
        <svg
          width={0}
          height={0}
          style={{ position: "absolute", pointerEvents: "none" }}
          aria-hidden="true"
        >
          <defs>{svgDefs}</defs>
        </svg>
      ) : null}
      <div
        style={{
          position: "relative",
          width: ZEN_VIDEO.width,
          height: ZEN_VIDEO.height,
          backgroundColor: stageBg,
          overflow: "hidden",
        }}
      >
        {showHtmlBrandHeader ? <HtmlBrandHeader /> : null}
        {children}
      </div>
    </AbsoluteFill>
  );
}
