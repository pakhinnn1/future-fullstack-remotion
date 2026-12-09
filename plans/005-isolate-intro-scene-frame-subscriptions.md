# 005 — Isolate per-frame useCurrentFrame hooks in ArchitectureScenes

- **Status**: DONE
- **Commit**: uninitialized (no `.git` directory when written)
- **Severity**: LOW
- **Category**: Performance
- **Rule**: Beyond the scan
- **Estimated scope**: 1 file, leaf component extraction and `memo` wrappers across 3 scenes

## Dependency

Execute `plans/004-fix-fullstack-cycle-frame-boundary-and-clamping.md` first. This plan assumes `cycleFrame` equals `eraLocalFrame` inside `FullstackScene`.

## Problem

Three exported scenes in `src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx` subscribe to `useCurrentFrame()` at the scene root and re-render invariant SVG siblings on every frame:

1. `SummaryScene` (line 1381, 225 frames) calls `useCurrentFrame()` solely to compute `drawStrokeProps(frame, 0.15, 1.1, 3600)` for the outer `<rect>` border (lines 1395 to 1406).
2. `SpaScene` (line 1348, 270 frames) calls `useCurrentFrame()` every frame even though its derived step values (`qty = frame >= SPA_QTY_BUMP_FRAME ? 2 : 1` and `hasClips = frame >= SPA_CLIPS_ADDED_FRAME`) change only twice (frames 105 and 170). Every other frame still re-renders the `JAVASCRIPT` title, `SpaBasketItems`, `SpaBasketSidebar`, and `SpaOuterCallouts`, including `GBP_FORMATTER.format` and `clipText` calls.
3. `FullstackScene` (line 572, 285 frames) calls `useCurrentFrame()` every frame at the root, re-rendering the static `CLIENT` and `SERVER` callouts, `FullstackDatabaseColumn`, the 10-row `CODE_BAR_ROWS` graphic inside `FullstackBackendColumn`, and the wireframe browser inside `FullstackFrontendColumn`.

Because render speed has not been profiled yet, treat this plan as a static optimization hypothesis. Capture React DevTools Profiler counts and bundle/still timing before keeping the edit; revert if it fails to cut re-renders cleanly.

```tsx
// src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx:1 — current
import { Sequence, interpolate, useCurrentFrame } from "remotion";
```

```tsx
// src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx:141-145 — current
interface FullstackFrontendColumnProps {
  readonly eraOpacity: number;
  readonly frontStack: readonly string[];
  readonly packetState: PacketCycleState;
}
```

```tsx
// src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx:262-304 — current
        {packetState.kind === "fullFlash" ? (
          <rect
            x={172}
            y={270}
            width={208}
            height={192}
            rx={6}
            fill="#F89428"
            opacity={packetState.opacity}
          />
        ) : null}
        {packetState.kind === "partialOutline" ? (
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
        ) : null}
      </AnimPop>

      <g opacity={eraOpacity}>
        {frontStack.map((label, index) => (
          <text
            key={label}
            x={275}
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
    </>
  );
}
```

```tsx
// src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx:307-313 and 387-404 — current
interface FullstackBackendColumnProps {
  readonly eraOpacity: number;
  readonly backStack: readonly string[];
}

function FullstackBackendColumn({ eraOpacity, backStack }: FullstackBackendColumnProps) {
// ...
      <g opacity={eraOpacity}>
        {backStack.map((label, index) => (
          <text
            key={label}
            x={665}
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
    </>
  );
}
```

```tsx
// src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx:494-538 — current
interface FullstackFlowArrowProps {
  readonly labelPosition: "above" | "below";
  readonly lines: readonly string[];
  readonly labelX: number;
  readonly labelY: number;
  readonly lineHeight: number;
  readonly eraOpacity: number;
  readonly labelDelaySec?: number;
  readonly x1: number;
  readonly x2: number;
  readonly y: number;
  readonly lineDelaySec: number;
  readonly headPath: string;
  readonly headDelaySec: number;
}

function FullstackFlowArrow({
  labelPosition,
  lines,
  labelX,
  labelY,
  lineHeight,
  eraOpacity,
  labelDelaySec,
  x1,
  x2,
  y,
  lineDelaySec,
  headPath,
  headDelaySec,
}: FullstackFlowArrowProps) {
  const label = (
    <g opacity={eraOpacity}>
      <MultiLineText
        lines={lines}
        x={labelX}
        y={labelY}
        lineHeight={lineHeight}
        className="hand-label"
        fill="#F45454"
        fontSize={16}
        delaySec={labelDelaySec}
      />
    </g>
  );
```

```tsx
// src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx:1347-1378 — current
export function SpaScene() {
  const frame = useCurrentFrame();
  const { dummies, coffee } = DEMO_CART_ITEMS;
  const qty = frame >= SPA_QTY_BUMP_FRAME ? 2 : 1;
  const hasClips = frame >= SPA_CLIPS_ADDED_FRAME;
  const isUpdated = qty > 1 || hasClips;
  const totalItems = qty + coffee.qty + (hasClips ? 1 : 0);
  const subtotal =
    qty * dummies.price + coffee.qty * coffee.price + (hasClips ? DEMO_CLIP_ITEM.price : 0);

  return (
    <g>
      <AnimRise delaySec={0}>
        <text x={640} y={92} textAnchor="middle" className="hand-title" fontSize={52}>
          JAVASCRIPT
        </text>
      </AnimRise>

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
    </g>
  );
}
```

```tsx
// src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx:1380-1407 — current
export function SummaryScene() {
  const frame = useCurrentFrame();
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
```

## Target

Keep every SVG node in its exact original DOM order and `<Sequence>` coordinate frame while moving `useCurrentFrame()` into narrow leaf components:

1. Add `import { memo } from "react";` at line 1 of `src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx`.
2. Add a shared pure frame helper and six narrow `Fullstack*` leaf components right below `computePacketCycleState`:

```tsx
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
```

3. Remove props from `FullstackFrontendColumn` and replace lines 262 to 302 with `<FullstackBrowserPacketOverlay />` inside `<AnimPop>` and `<FullstackStackLabels side="front" />` immediately after `</AnimPop>`.
4. Remove props from `FullstackBackendColumn` and replace lines 387 to 401 with `<FullstackStackLabels side="back" />`.
5. Replace `lines`, `eraOpacity`, and `labelDelaySec` on `FullstackFlowArrowProps` with `readonly slot: FullstackArrowSlot;` and `readonly firstEraDelaySec: number;`, and render `<FullstackArrowLabel slot={slot} labelX={labelX} labelY={labelY} lineHeight={lineHeight} firstEraDelaySec={firstEraDelaySec} />` inside `FullstackFlowArrow`.
6. Remove `useCurrentFrame()` and all local frame variables from `FullstackScene`. Render `<FullstackEraTitle />`, the unchanged `CLIENT` and `SERVER` callouts, `<FullstackFrontendColumn />`, `<FullstackBackendColumn />`, `<FullstackDatabaseColumn />`, the four `<FullstackFlowArrow slot="..." firstEraDelaySec={...} ... />` calls (`req1` with `0.13`, `req2` with `0.53`, `res2` with `1.0`, `res1` with `1.44`), `<FullstackTravelingPacket />`, and `<FullstackEraBanner />`.
7. Wrap `SpaBasketItems`, `SpaBasketSidebar`, and `SpaOuterCallouts` in named `memo(...)` expressions (for example, `const SpaBasketItems = memo(function SpaBasketItems({ dummies, coffee, qty, hasClips }: SpaBasketItemsProps) { ... });`). Note: `DEMO_CART_ITEMS.dummies` and `DEMO_CART_ITEMS.coffee` are static module objects, and the remaining props are primitives, so shallow comparison holds across 268 of 270 frames while child `AnimPop`, `AnimDrawPath`, `AnimFade`, and `Sequence` nodes still receive frame updates directly from Remotion context.
8. Move `useCurrentFrame()` out of `SpaScene` into `SpaDynamicContent`:

```tsx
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
```

9. Extract `SummaryBorderRect` above `SummaryScene` and remove `const frame = useCurrentFrame();` from `SummaryScene`:

```tsx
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
```

Render `<SummaryBorderRect />` inside `SummaryScene` where lines 1395 to 1406 stood.

## Repo conventions to follow

- Follow the narrow `useCurrentFrame()` leaf pattern at `src/lessons/intro-to-js/svgPrimitives.tsx:25-71` (`AnimPop`, `AnimRise`, `AnimFade`).
- Keep every component under 300 lines so `react-doctor/no-giant-component` stays at 0.
- Use named function declarations or named function expressions inside `memo(...)` and `readonly` prop interfaces with zero inline comments.

## Steps

1. Confirm `plans/004-fix-fullstack-cycle-frame-boundary-and-clamping.md` is already applied (`cycleFrame = eraLocalFrame`). If it is not applied, stop and run plan `004` first.
2. Bundle the current code into `$OUT_DIR/bundle-before` and render baseline `IntroToJavaScript` PNGs for frames 811, 910, 1025, 1110, 1265, and 1400.
3. Apply changes 1 through 9 from `Target` to `src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx`.
4. Format the file with `vp fmt src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx`.

## Boundaries

- Do NOT modify `TextBrowserView` in `OverviewScenes.tsx` or `QuillLabScene` in `CalculationScenes.tsx` in this plan.
- Do NOT alter `MultiLineText` in `src/lessons/intro-to-js/svgPrimitives.tsx`.
- Do NOT change any SVG coordinate, color, timing constant, or paint order.
- Do NOT change `FullstackScene`, `SpaScene`, or `SummaryScene` export names or signatures.
- Do NOT add dependencies.
- Keep `plans/007-fix-spa-placeholder-contrast-and-copy.md` serialized after this plan so line offsets do not collide.

## Verification

- **Mechanical**:
  - Run:
    ```bash
    vp check src remotion.config.ts vite.config.ts
    vp run typecheck
    npx -y react-doctor@0.9.23 --no-cache --blocking none --yes --scope full
    ./node_modules/.bin/remotion bundle src/index.ts --out-dir "$OUT_DIR/bundle-after" --log error
    ```
  - Confirm React Doctor emits 0 `no-giant-component` warnings and score stays at least 85.
- **Behavior check**:
  - Render `IntroToJavaScript` frames 811, 910, 1025, 1110, 1265, and 1400 and confirm `cmp -s` reports identical bytes against `$OUT_DIR/bundle-before`:
    ```bash
    for FRAME in 811 910 1025 1110 1265 1400; do
      ./node_modules/.bin/remotion still "$OUT_DIR/bundle-after" IntroToJavaScript "$OUT_DIR/after-${FRAME}.png" --frame "$FRAME" --log error
      cmp -s "$OUT_DIR/before-${FRAME}.png" "$OUT_DIR/after-${FRAME}.png" && echo "FRAME_${FRAME}=IDENTICAL" || echo "FRAME_${FRAME}=DIFFERS"
    done
    ```
  - Visually inspect rendered frames 811, 1265, and 1400.
  - Open Remotion Studio (`./node_modules/.bin/remotion studio`), select `IntroToJavaScript`, enable React DevTools Profiler and **Highlight updates when components render**, and compare commit counts before and after while scrubbing:
    - Frames 750 to 820: confirm `FullstackScene`, `FullstackFrontendColumn`, `FullstackBackendColumn`, and `FullstackDatabaseColumn` stop flashing per frame while `FullstackTravelingPacket`, `FullstackBrowserPacketOverlay`, `FullstackEraTitle`, `FullstackStackLabels`, `FullstackArrowLabel`, and `FullstackEraBanner` update.
    - Frames 1035 to 1139 (before frame 105 and frames 106 to 169): confirm `SpaScene` does not re-render and `SpaBasketSidebar` renders only on mount and at frame 105 (and frame 170 when scrubbing past it).
    - Frames 1305 to 1400: confirm `SummaryScene` does not re-render while `SummaryBorderRect` draws.
- **Done when**: scoped `vp check`, `vp run typecheck`, and `remotion bundle` exit 0, React Doctor score is at least 85 with 0 `src/` diagnostics, all 6 PNG frames match byte-for-byte, and React DevTools Profiler confirms the reduced re-renders above.
