# 002 — Remove root useCurrentFrame subscription in CssSpecificityComposition

- **Status**: TODO
- **Commit**: uninitialized (no `.git` directory when written)
- **Severity**: MEDIUM
- **Category**: Performance
- **Rule**: Beyond the scan
- **Estimated scope**: 1 file, 6 lines removed, 2 lines edited

## Problem

In `src/lessons/css-specificity/index.tsx:50-72`, `CssSpecificityComposition` calls `useCurrentFrame()` at the composition root solely to scan `CSS_SPECIFICITY_TIMELINE.entries` for `activeEntry?.scene.hideBrandHeader ?? false`. Every one of the 9 entries in `src/lessons/css-specificity/data.ts` (lines 23, 31, 39, 47, 55, 63, 71, 79, and 87) sets `hideBrandHeader: false`.

As a result, static inspection shows that all 1594 frames re-render `CssSpecificityComposition`, `ZenStage`, a fresh `svgDefs={<MarkerWobbleFilter />}` JSX element, `HtmlBrandHeader`, and all 9 `Sequence` elements, even though 8 of the 9 scenes keep `useCurrentFrame()` inside leaf animation components. Measure before and after in React DevTools Profiler because frame-render time impact has not been profiled yet.

```tsx
// src/lessons/css-specificity/index.tsx:1-5 — current
import { Sequence, useCurrentFrame } from "remotion";
import { ZEN_COLORS } from "../../zen/tokens";
import { ZenStage } from "../../zen/ZenStage";
import { CSS_SPECIFICITY_TIMELINE, type CssSceneSpec } from "./data";
import { MarkerWobbleFilter } from "./primitives";
```

```tsx
// src/lessons/css-specificity/index.tsx:49-74 — current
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
```

## Target

Drop the root `useCurrentFrame()` call and pass `showHtmlBrandHeader` directly as `true`, matching the sibling composition `IntroToJavaScriptComposition`. Note: if any entry in `CSS_SPECIFICITY_SCENES` ever changes `hideBrandHeader` to `true`, replace `showHtmlBrandHeader` with a dedicated child component that calls `useCurrentFrame()` and renders only `HtmlBrandHeader`.

```tsx
// src/lessons/css-specificity/index.tsx:1-5 — target
import { Sequence } from "remotion";
import { ZEN_COLORS } from "../../zen/tokens";
import { ZenStage } from "../../zen/ZenStage";
import { CSS_SPECIFICITY_TIMELINE, type CssSceneSpec } from "./data";
import { MarkerWobbleFilter } from "./primitives";
```

```tsx
// src/lessons/css-specificity/index.tsx:49-68 — target
export function CssSpecificityComposition() {
  return (
    <ZenStage
      stageBg={ZEN_COLORS.whiteboard}
      showHtmlBrandHeader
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
```

## Repo conventions to follow

- Keep `useCurrentFrame()` in the smallest component that changes visually across frames.
- Imitate the sibling composition exemplar at `src/lessons/intro-to-js/index.tsx:34-91` (`IntroToJavaScriptComposition`), which does not call `useCurrentFrame()`.
- Do not add inline comments or change exports (`CSS_SPECIFICITY_TOTAL_FRAMES` and `CssSpecificityComposition`).

## Steps

1. Confirm every `hideBrandHeader` entry in `src/lessons/css-specificity/data.ts` (lines 16 to 89) is still `false`. STOP if any entry is `true` and isolate `HtmlBrandHeader` in a small child component instead.
2. Before editing, render baseline `CssSpecificity` stills for scene 0 (frame 125) and scene 8 (frame 1579) into a temporary folder.
3. In `src/lessons/css-specificity/index.tsx:1`, remove `useCurrentFrame` from the `remotion` import.
4. In `src/lessons/css-specificity/index.tsx:50-60`, delete `frame`, `activeEntry`, and `hideBrand`, and replace `showHtmlBrandHeader={!hideBrand}` with `showHtmlBrandHeader`.
5. Run `vp fmt src/lessons/css-specificity/index.tsx` only if `vp check` reports a line-wrap formatting mismatch.

## Boundaries

- Do NOT remove `hideBrandHeader` from `src/zen/types.ts` or `src/lessons/css-specificity/data.ts` in this plan.
- Do NOT change `ZenStageProps` in `src/zen/ZenStage.tsx`.
- Do NOT add dependencies.
- Keep rendered output 100 percent byte-identical on every frame.
- STOP if lines 49 to 74 of `src/lessons/css-specificity/index.tsx` have drifted from the `Problem` snippet.

## Verification

- **Mechanical**:
  - Run:
    ```bash
    vp check src remotion.config.ts vite.config.ts
    vp run typecheck
    npx -y react-doctor@0.9.23 --no-cache --blocking none --yes --scope full
    ```
  - Bundle before and after into separate folders under `$OUT_DIR`:
    ```bash
    ./node_modules/.bin/remotion bundle src/index.ts --out-dir "$OUT_DIR/bundle-after" --log error
    ```
- **Behavior check**:
  - Render `CssSpecificity` frames 125 and 1579 before and after, then confirm `cmp -s` reports identical bytes and visually inspect both after PNGs to confirm the top brand bar still renders:
    ```bash
    for FRAME in 125 1579; do
      ./node_modules/.bin/remotion still "$OUT_DIR/bundle-after" CssSpecificity "$OUT_DIR/after-${FRAME}.png" --frame "$FRAME" --log error
      cmp -s "$OUT_DIR/before-${FRAME}.png" "$OUT_DIR/after-${FRAME}.png" && echo "FRAME_${FRAME}=IDENTICAL" || echo "FRAME_${FRAME}=DIFFERS"
    done
    ```
  - Open Remotion Studio (`./node_modules/.bin/remotion studio`), select `CssSpecificity`, enable React DevTools Profiler and **Highlight updates when components render**, and scrub frames 0 to 139. Confirm `CssSpecificityComposition`, `ZenStage`, and `HtmlBrandHeader` stop re-rendering on frame changes while only active `BeatFadeRise`, `BeatWipe`, and `SvgArrow` nodes update.
- **Done when**: scoped `vp check` and `vp run typecheck` exit 0, React Doctor score is at least 85 with 0 `src/` diagnostics, frames 125 and 1579 are byte-identical, and the React DevTools Profiler confirms `CssSpecificityComposition` and `ZenStage` no longer re-render per frame.
