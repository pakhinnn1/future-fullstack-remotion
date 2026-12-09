# 001 — Fix self-intersecting Css3Badge SVG path

- **Status**: TODO
- **Commit**: uninitialized (no `.git` directory when written)
- **Severity**: HIGH
- **Category**: Bugs & correctness
- **Rule**: Beyond the scan
- **Estimated scope**: 1 file, 1-line SVG path change

## Problem

In `src/lessons/intro-to-js/svgPrimitives.tsx:222`, the `path` inside `Css3Badge` traces back across itself along `y = -8` (from `x = 5` to `x = -2`) and along `y = 1` (from `x = -2` to `x = 4`), then closes the lower-left vertical segment between `y = 10` and `y = 1`. Rendered frame 100 of `IntroToJavaScript` shows blue `strokeWidth={3.2}` edges cutting horizontally across the white `3` glyph inside the blue shield.

The defect appears in both `IntroScene` (`IntroToJavaScript` frames 0 to 224) and the 1996 milestone tick of `TimelineScene` (`IntroToJavaScript` frames 225 to 509).

```tsx
// src/lessons/intro-to-js/svgPrimitives.tsx:211-230 — current
export function Css3Badge({ x, y, scale = 1 }: BadgeProps) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <polygon
        points="-32,-38 32,-38 26,28 0,38 -26,28"
        fill="#CDE7FF"
        stroke="#1E75CC"
        strokeWidth={4.5}
        strokeLinejoin="round"
      />
      <path
        d="M-16,-20 L17,-20 L15,-8 L-2,-8 L-2,1 L14,1 L11,22 L0,26 L-12,22 L-13,13 L-3,13 L-2,16 L4,16 L5,10 L-13,10 L-14,1 L4,1 L5,-8 L-15,-8 Z"
        fill="#FFFFFF"
        stroke="#1E75CC"
        strokeWidth={3.2}
        strokeLinejoin="round"
      />
    </g>
  );
}
```

## Target

Replace only the `d` attribute with a closed, non-intersecting 16-vertex geometric `3` outline (verified 0 edge crossings; bar widths 8 to 8.7 units; counter gaps 8 and 9 units so `strokeWidth={3.2}` keeps clear blue openings inside the shield bounds `x` from `-32` to `32` and `y` from `-38` to `38`).

```tsx
// target
export function Css3Badge({ x, y, scale = 1 }: BadgeProps) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <polygon
        points="-32,-38 32,-38 26,28 0,38 -26,28"
        fill="#CDE7FF"
        stroke="#1E75CC"
        strokeWidth={4.5}
        strokeLinejoin="round"
      />
      <path
        d="M-16,-21 L17,-21 L12,22 L0,26 L-12,22 L-13,12 L-5,12 L-4.5,16 L0,17.5 L4.5,16 L5.5,3 L-14,3 L-15,-5 L6.5,-5 L7.5,-13 L-15,-13 Z"
        fill="#FFFFFF"
        stroke="#1E75CC"
        strokeWidth={3.2}
        strokeLinejoin="round"
      />
    </g>
  );
}
```

## Repo conventions to follow

- Keep the badge as a pure SVG component accepting `BadgeProps` with no comments.
- Imitate the sibling badge exemplar at `src/lessons/intro-to-js/svgPrimitives.tsx:190-209` (`Html5Badge`).
- Format touched files with `vp fmt` and verify with scoped `vp check`.

## Steps

1. Open `src/lessons/intro-to-js/svgPrimitives.tsx` and confirm lines 211 to 230 match the `Problem` snippet.
2. Replace the `d` string on line 222 with the `Target` `d` string. Leave `fill`, `stroke`, `strokeWidth`, and `strokeLinejoin` unchanged.
3. Re-read the diff and confirm no other line changed.

## Boundaries

- Do NOT modify `Html5Badge`, `JsBadge`, or `BadgeProps`.
- Do NOT modify `future_fullstack_introduction_to_javascript_motion_graphics.html`.
- Do NOT add dependencies.
- Visual change is intentional only for the white `3` glyph inside `Css3Badge`. All surrounding shield colors and positions stay unchanged.
- STOP if lines 211 to 230 differ from the `Problem` snippet and report the drift before editing.

## Verification

- **Mechanical**:
  - Run scoped lint and format check:
    ```bash
    vp check src remotion.config.ts vite.config.ts
    ```
  - Run typecheck (avoid `pnpm run typecheck` if pnpm stalls on lockfile supply-chain verification; record that if you skip it):
    ```bash
    vp run typecheck
    ```
  - Because no `.git` directory existed when written (use `--scope changed` only if git is initialized later), run the pinned full React Doctor scan and confirm score stays at least 85 with 0 diagnostics in `src/`:
    ```bash
    npx -y react-doctor@0.9.23 --no-cache --blocking none --yes --scope full
    ```
  - Bundle the Remotion project into a temporary folder outside the repository:
    ```bash
    OUT_DIR="$(mktemp -d "${TMPDIR:-/tmp}/plan-001.XXXXXX")"
    ./node_modules/.bin/remotion bundle src/index.ts --out-dir "$OUT_DIR/bundle" --log error
    ```
- **Behavior check**:
  - Render both scenes that display `Css3Badge`:
    ```bash
    ./node_modules/.bin/remotion still "$OUT_DIR/bundle" IntroToJavaScript "$OUT_DIR/intro-100.png" --frame 100 --log error
    ./node_modules/.bin/remotion still "$OUT_DIR/bundle" IntroToJavaScript "$OUT_DIR/timeline-360.png" --frame 360 --log error
    ```
  - Open both PNG files visually. Confirm the blue shield displays a crisp, readable numeral `3` with two open blue cavities on the left side and zero horizontal blue lines slicing through the white body.
  - Delete `$OUT_DIR` when finished if you do not need to archive the renders.
- **Done when**: `vp check` on project files exits 0, `vp run typecheck` exits 0, React Doctor score is at least 85 with 0 `src/` diagnostics, `remotion bundle` exits 0, and both rendered PNG stills pass visual inspection.
