# 004 — Fix FullstackScene cycle frame wrap, leg overlap, and interpolate clamping

- **Status**: DONE
- **Commit**: uninitialized (no `.git` directory when written)
- **Severity**: MEDIUM
- **Category**: Bugs & correctness
- **Rule**: Beyond the scan
- **Estimated scope**: 1 file, 1 constant added, 6 lines edited

## Problem

Three frame-math bugs affect `FullstackScene` in `src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx` (`IntroToJavaScript` frames 750 to 1034, duration 285 frames):

1. `FULLSTACK_CYCLE_FRAMES` is `71` (line 25), so four cycles cover frames 0 to 283 (`4 * 71 = 284`). On the final scene frame (`frame = 284`, composition frame `1034`), `getEraWindowAtFrame(284)` stays in `ERAS.spa` with `startFrame = 213`, while `const cycleFrame = frame % FULLSTACK_CYCLE_FRAMES` (line 579) wraps back to `0` (`{ kind: "idle" }`).
2. `PACKET_FEEDBACK_START` (line 29) evaluates to `4 + 4 * 14 - 2 = 58`. Leg index 3 starts at `4 + 3 * 14 = 46` and ends at `46 + 12 = 58`. Because line 101 checks `legElapsed >= 0 && legElapsed <= PACKET_LEG_FRAMES`, leg 3 intercepts `cycleFrame = 58` and shadows the opening frame of feedback.
3. All four `interpolate(...)` calls inside `computePacketCycleState` (lines 116, 117, 124, and 126) omit clamping options (`extrapolateLeft` and `extrapolateRight`). Once `cycleFrame` reads `eraLocalFrame`, frame 284 yields `eraLocalFrame = 71`, so clamping guarantees opacity stays bounded within `[0, 0.85]` for full reload and `[0, 1]` for partial or component reload.

```tsx
// src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx:25-30 — current
const FULLSTACK_CYCLE_FRAMES = 71;
const PACKET_LEAD_FRAMES = 4;
const PACKET_LEG_FRAMES = 12;
const PACKET_LEG_STRIDE = 14;
const PACKET_FEEDBACK_START = PACKET_LEAD_FRAMES + PACKET_LEGS.length * PACKET_LEG_STRIDE - 2;
const PACKET_FEEDBACK_FRAMES = FULLSTACK_CYCLE_FRAMES - PACKET_FEEDBACK_START;
```

```tsx
// src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx:112-133 — current
  switch (reloadType) {
    case "full": {
      const opacity =
        feedbackProgress < 0.2
          ? interpolate(feedbackProgress, [0, 0.2], [0, 0.85])
          : interpolate(feedbackProgress, [0.2, 1], [0.85, 0]);
      return { kind: "fullFlash", opacity };
    }
    case "partial":
    case "component": {
      const opacity =
        feedbackProgress < 0.18
          ? interpolate(feedbackProgress, [0, 0.18], [0, 1])
          : feedbackProgress > 0.8
            ? interpolate(feedbackProgress, [0.8, 1], [1, 0])
            : 1;
      return {
        kind: "partialOutline",
        stroke: reloadType === "component" ? "#4AA8F8" : "#66D97A",
        opacity,
      };
    }
```

```tsx
// src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx:579-580 — current
  const cycleFrame = frame % FULLSTACK_CYCLE_FRAMES;
  const packetState = computePacketCycleState(cycleFrame, era.reloadType);
```

## Target

Start feedback at frame `59` (one frame after leg 3 finishes on frame `58`, leaving `PACKET_FEEDBACK_FRAMES = 71 - 59 = 12`), add a local readonly `CLAMP` constant matching `src/zen/motion.ts:9-12`, pass `CLAMP` to every `interpolate` call in `computePacketCycleState`, and pass `eraLocalFrame` instead of `frame % FULLSTACK_CYCLE_FRAMES`.

```tsx
// src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx:25-36 — target
const FULLSTACK_CYCLE_FRAMES = 71;
const PACKET_LEAD_FRAMES = 4;
const PACKET_LEG_FRAMES = 12;
const PACKET_LEG_STRIDE = 14;
const PACKET_FEEDBACK_START =
  PACKET_LEAD_FRAMES + (PACKET_LEGS.length - 1) * PACKET_LEG_STRIDE + PACKET_LEG_FRAMES + 1;
const PACKET_FEEDBACK_FRAMES = FULLSTACK_CYCLE_FRAMES - PACKET_FEEDBACK_START;

const CLAMP = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;
```

```tsx
// src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx — switch block target
  switch (reloadType) {
    case "full": {
      const opacity =
        feedbackProgress < 0.2
          ? interpolate(feedbackProgress, [0, 0.2], [0, 0.85], CLAMP)
          : interpolate(feedbackProgress, [0.2, 1], [0.85, 0], CLAMP);
      return { kind: "fullFlash", opacity };
    }
    case "partial":
    case "component": {
      const opacity =
        feedbackProgress < 0.18
          ? interpolate(feedbackProgress, [0, 0.18], [0, 1], CLAMP)
          : feedbackProgress > 0.8
            ? interpolate(feedbackProgress, [0.8, 1], [1, 0], CLAMP)
            : 1;
      return {
        kind: "partialOutline",
        stroke: reloadType === "component" ? "#4AA8F8" : "#66D97A",
        opacity,
      };
    }
```

```tsx
// src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx — FullstackScene target
  const cycleFrame = eraLocalFrame;
  const packetState = computePacketCycleState(cycleFrame, era.reloadType);
```

Frame trace after the fix:
- `eraLocalFrame` 0 to 70 for eras 0, 1, and 2 matches the original era timing except feedback starts cleanly on frame 59 instead of being shadowed on frame 58.
- On `eraLocalFrame = 58` (composition frame 808), leg 3 completes with the glowing green packet at `(414, 388)`.
- On `eraLocalFrame = 59` (composition frame 809), `feedbackProgress` is `0` with no traveling dot.
- On the last scene frame `frame = 284` (composition frame 1034, `eraLocalFrame = 71`), `feedbackProgress` is `(71 - 59) / 12 = 1`, clamped to `opacity = 0` inside the `partialOutline` branch instead of wrapping back to frame `0`.

## Repo conventions to follow

- Keep `CLAMP` typed with `as const` to match `src/zen/motion.ts:9-12`.
- Keep the exhaustive `never` branch in `computePacketCycleState` unchanged.
- Execute this plan before `plans/005-isolate-intro-scene-frame-subscriptions.md`.

## Steps

1. Confirm lines 25 to 30, lines 112 to 133, and lines 579 to 580 in `src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx` match the `Problem` snippets.
2. Update `PACKET_FEEDBACK_START` and add the local `CLAMP` constant right below `PACKET_FEEDBACK_FRAMES`.
3. Pass `CLAMP` as the fourth argument to all four `interpolate` calls in `computePacketCycleState`.
4. Replace `const cycleFrame = frame % FULLSTACK_CYCLE_FRAMES;` with `const cycleFrame = eraLocalFrame;`.
5. Run `vp fmt src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx` if formatting wraps differ from repository rules.

## Boundaries

- Do NOT export new symbols from `src/zen/motion.ts` or change scene duration in `src/lessons/intro-to-js/data.ts`.
- Do NOT split or refactor `FullstackScene` frame subscriptions in this plan (that belongs to plan `005`).
- Do NOT add dependencies.
- Intentional timing change: feedback frames 59 to 70 use a 12-frame span starting at frame 59 instead of a 13-frame span whose frame 58 was hidden behind leg 3, and frame 284 no longer wraps to `cycleFrame = 0`.
- STOP if lines 25 to 30, 112 to 133, or 579 to 580 have drifted from the `Problem` snippets.

## Verification

- **Mechanical**:
  - Run:
    ```bash
    vp check src remotion.config.ts vite.config.ts
    vp run typecheck
    npx -y react-doctor@0.9.23 --no-cache --blocking none --yes --scope full
    OUT_DIR="$(mktemp -d "${TMPDIR:-/tmp}/plan-004.XXXXXX")"
    ./node_modules/.bin/remotion bundle src/index.ts --out-dir "$OUT_DIR/bundle" --log error
    ```
- **Behavior check**:
  - Render `IntroToJavaScript` composition frames 808 (`fullstack` local 58, leg 3 arrival), 809 (local 59, feedback start), 811 (local 61, orange full-reload flash visible), and 1034 (local 284, final frame of `ERAS.spa`):
    ```bash
    for FRAME in 808 809 811 1034; do
      ./node_modules/.bin/remotion still "$OUT_DIR/bundle" IntroToJavaScript "$OUT_DIR/frame-${FRAME}.png" --frame "$FRAME" --log error
    done
    ```
  - Inspect all four PNGs visually:
    - Frame 808 shows the glowing green packet dot arriving at the right edge of the front-end browser arrow `(414, 388)`.
    - Frame 809 shows no glowing packet dot.
    - Frame 811 shows the orange flash overlay over the front-end browser box.
    - Frame 1034 shows the `ERAS.spa` state cleanly at rest with `opacity = 0` outline and no stray packet dot.
- **Done when**: scoped `vp check`, `vp run typecheck`, and `remotion bundle` exit 0, React Doctor score is at least 85 with 0 `src/` diagnostics, and frames 808, 809, 811, and 1034 match the visual expectations above.
