# 007 — Raise SpaBasketItems placeholder contrast and align video copy

- **Status**: TODO
- **Commit**: uninitialized (no `.git` directory when written)
- **Severity**: LOW
- **Category**: Accessibility
- **Rule**: Beyond the scan
- **Estimated scope**: 1 file, 2-line SVG text edit

## Dependency

Serialize after `plans/004-fix-fullstack-cycle-frame-boundary-and-clamping.md` and `plans/005-isolate-intro-scene-frame-subscriptions.md` because all three edit `src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx`. If plans `004` and `005` ran already, locate the snippet below inside `SpaBasketItems` by matching `fill="#9CA3AF"` because line numbers will have shifted.

## Problem

In `src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx:1022-1032`, the empty third product slot rendered before frame 170 of `SpaScene` (`IntroToJavaScript` composition frames 1035 to 1204) draws 13px SVG text using `fill="#9CA3AF"` over the white `#FFFFFF` basket background (line 889). That pair measures a WCAG contrast ratio of `2.54:1`, well below `4.5:1` for normal-size text.

Line 1031 also instructs viewers to `Click "Add to Basket" on the right to mount a new Product Component →`, which is leftover interactive copy inside a non-interactive Remotion video export.

```tsx
// src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx:1022-1032 — current
          <text
            x={537}
            y={506}
            textAnchor="middle"
            fontFamily={ZEN_FONTS.ui}
            fontSize={13}
            fontWeight={600}
            fill="#9CA3AF"
          >
            Click &quot;Add to Basket&quot; on the right to mount a new Product Component →
          </text>
```

## Target

Reuse `fill="#4B5563"`, which is already used on the coffee item `Qty:` text directly above inside `SpaBasketItems` and measures a WCAG contrast ratio of `7.56:1` on `#FFFFFF`. Replace the imperative click wording with passive video-native copy of shorter width so it stays centered inside the `474px` dashed slot (`x = 300` to `774`).

```tsx
// target
          <text
            x={537}
            y={506}
            textAnchor="middle"
            fontFamily={ZEN_FONTS.ui}
            fontSize={13}
            fontWeight={600}
            fill="#4B5563"
          >
            Next step: &quot;Add to Basket&quot; mounts a new Product Component →
          </text>
```

## Repo conventions to follow

- Reuse existing neutral fill `#4B5563` inside `SpaBasketItems` instead of inventing a new gray hex.
- Imitate the adjacent `Qty:` label exemplar inside `SpaBasketItems` (`src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx`, coffee row `fill="#4B5563"`).
- Escape double quotes in JSX text with `&quot;`.

## Steps

1. Locate the `<text>` element containing `fill="#9CA3AF"` inside `SpaBasketItems` in `src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx` (lines 1022 to 1032 before plans `004` and `005`).
2. Change `fill="#9CA3AF"` to `fill="#4B5563"`.
3. Change `Click &quot;Add to Basket&quot; on the right to mount a new Product Component →` to `Next step: &quot;Add to Basket&quot; mounts a new Product Component →`.
4. Confirm the dashed placeholder rectangle (`stroke="#D1D5DB"`) and `AddedClipProductCard` branch remain untouched.

## Boundaries

- Do NOT modify the `AddedClipProductCard` markup shown starting at `SPA_CLIPS_ADDED_FRAME` (frame 170).
- Do NOT refactor `SpaBasketItems` or `SpaScene` in this plan.
- Do NOT touch `future_fullstack_introduction_to_javascript_motion_graphics.html`.
- Do NOT add dependencies.
- Intentional visual change: the placeholder line inside the dashed basket slot is darker (`#4B5563`) and reads `Next step: "Add to Basket" mounts a new Product Component →`.
- STOP if `SpaBasketItems` no longer contains the `Problem` snippet.

## Verification

- **Mechanical**:
  - Run:
    ```bash
    vp check src remotion.config.ts vite.config.ts
    vp run typecheck
    npx -y react-doctor@0.9.23 --no-cache --blocking none --yes --scope full
    OUT_DIR="$(mktemp -d "${TMPDIR:-/tmp}/plan-007.XXXXXX")"
    ./node_modules/.bin/remotion bundle src/index.ts --out-dir "$OUT_DIR/bundle" --log error
    ```
- **Behavior check**:
  - Render `IntroToJavaScript` frame 1110 (`spa` local frame 75, before clips are added) and frame 1265 (`spa` local frame 230, after clips are added):
    ```bash
    ./node_modules/.bin/remotion still "$OUT_DIR/bundle" IntroToJavaScript "$OUT_DIR/spa-1110.png" --frame 1110 --log error
    ./node_modules/.bin/remotion still "$OUT_DIR/bundle" IntroToJavaScript "$OUT_DIR/spa-1265.png" --frame 1265 --log error
    ```
  - Open both PNGs visually:
    - Frame 1110 shows clearly legible dark-grey text centered inside the dashed third slot reading `Next step: "Add to Basket" mounts a new Product Component →` with generous horizontal margin.
    - Frame 1265 still mounts the green `4-Pack Dummy Clip Holders (Added!)` card cleanly with no visual drift.
- **Done when**: scoped `vp check`, `vp run typecheck`, and `remotion bundle` exit 0, React Doctor score is at least 85 with 0 `src/` diagnostics, and rendered frames 1110 and 1265 pass visual inspection.
