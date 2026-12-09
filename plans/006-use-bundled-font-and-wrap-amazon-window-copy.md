# 006 — Use bundled font and wrap Amazon mockup copy in GraphicalAmazonWindow

- **Status**: TODO
- **Commit**: uninitialized (no `.git` directory when written)
- **Severity**: LOW
- **Category**: Bugs & correctness
- **Rule**: Beyond the scan
- **Estimated scope**: 1 file, 10 fontFamily attributes updated and 1 SVG text line split into 2 lines

## Problem

In `src/lessons/intro-to-js/scenes/OverviewScenes.tsx:664-795`, `GraphicalAmazonWindow` hardcodes `fontFamily="Georgia, serif"` on 10 `<text>` elements (lines 695, 718, 729, 740, 752, 761, 768, 776, 779, and 785). The project bundles only `Inter`, `Caveat Brush`, `JetBrains Mono`, and `Balsamiq Sans` in `src/index.css:1-11`. Headless Chromium renders on machines without Georgia (such as Linux CI or render containers) fall back to a platform serif with different glyph advance widths.

In addition, lines 761 to 764 render a single unclipped 100-character `<text>` line starting at `x={455}` inside a mock browser rectangle spanning `x = 435` to `x = 1060` (lines 667 to 670). On rendered frame 710, even with Georgia installed locally, the closing `)` stops only a few pixels left of the red `PARAGRAPH` arrowhead (`x = 1049`), so any wider fallback font overflows past the window edge and collides with the arrow.

```tsx
// src/lessons/intro-to-js/scenes/OverviewScenes.tsx:691-793 — current
      <text
        x={532}
        y={305}
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize={72}
        fontWeight={700}
        fill="#8DC8E8"
      >
        A
      </text>
      <text
        x={532}
        y={352}
        textAnchor="middle"
        fontFamily={ZEN_FONTS.ui}
        fontSize={18}
        fontWeight={700}
        fill="#111111"
      >
        amazon.com
      </text>

      <text
        x={820}
        y={264}
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize={27}
        fontWeight={700}
        fill="#111111"
      >
        Welcome to Amazon.com
      </text>
      <text
        x={820}
        y={298}
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize={27}
        fontWeight={700}
        fill="#111111"
      >
        Books!
      </text>
      <text
        x={820}
        y={346}
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontSize={18}
        fill="#1D4ED8"
        textDecoration="underline"
      >
        One million titles,
      </text>
      <text
        x={820}
        y={370}
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontSize={18}
        fill="#1D4ED8"
        textDecoration="underline"
      >
        consistently low prices.
      </text>

      <text x={455} y={418} fontFamily="Georgia, serif" fontSize={14} fill="#222222">
        (If you explore just one thing, make it our personal notification service. We think
        it&apos;s very cool!)
      </text>
      <text
        x={455}
        y={458}
        fontFamily="Georgia, serif"
        fontSize={17}
        fontWeight={700}
        fill="#1D4ED8"
        textDecoration="underline"
      >
        SPOTLIGHT! -- AUGUST 16TH
      </text>
      <text x={478} y={484} fontFamily="Georgia, serif" fontSize={14} fill="#222222">
        These are the books we love, offered at Amazon.com low prices.
      </text>
      <text x={478} y={505} fontFamily="Georgia, serif" fontSize={14} fill="#222222">
        The spotlight moves EVERY day so please come often.
      </text>
      <text
        x={455}
        y={544}
        fontFamily="Georgia, serif"
        fontSize={17}
        fontWeight={700}
        fill="#1D4ED8"
        textDecoration="underline"
      >
        ONE MILLION TITLES
      </text>
```

## Target

Switch all 10 `fontFamily="Georgia, serif"` attributes inside `GraphicalAmazonWindow` to the already-imported, locally bundled `ZEN_FONTS.ui` token, and wrap the 100-character paragraph across two `<text>` lines at `y={412}` and `y={430}` (28px clearance above `SPOTLIGHT! -- AUGUST 16TH` at `y={458}` and wide horizontal margin before the `PARAGRAPH` arrowhead at `x = 1049`).

Note on typography: `src/index.css:1-6` bundles upright `Inter` weights 400 to 900, so Chromium synthesizes oblique styling for the two `fontStyle="italic"` lines consistently across platforms. If preserving a literal serif appearance is required instead of `Inter`, stop and add a bundled serif package (such as `@fontsource/libre-baskerville`) only after explicit approval to add a dependency.

```tsx
// src/lessons/intro-to-js/scenes/OverviewScenes.tsx — target
      <text
        x={532}
        y={305}
        textAnchor="middle"
        fontFamily={ZEN_FONTS.ui}
        fontSize={72}
        fontWeight={700}
        fill="#8DC8E8"
      >
        A
      </text>
      <text
        x={532}
        y={352}
        textAnchor="middle"
        fontFamily={ZEN_FONTS.ui}
        fontSize={18}
        fontWeight={700}
        fill="#111111"
      >
        amazon.com
      </text>

      <text
        x={820}
        y={264}
        textAnchor="middle"
        fontFamily={ZEN_FONTS.ui}
        fontSize={27}
        fontWeight={700}
        fill="#111111"
      >
        Welcome to Amazon.com
      </text>
      <text
        x={820}
        y={298}
        textAnchor="middle"
        fontFamily={ZEN_FONTS.ui}
        fontSize={27}
        fontWeight={700}
        fill="#111111"
      >
        Books!
      </text>
      <text
        x={820}
        y={346}
        textAnchor="middle"
        fontFamily={ZEN_FONTS.ui}
        fontStyle="italic"
        fontSize={18}
        fill="#1D4ED8"
        textDecoration="underline"
      >
        One million titles,
      </text>
      <text
        x={820}
        y={370}
        textAnchor="middle"
        fontFamily={ZEN_FONTS.ui}
        fontStyle="italic"
        fontSize={18}
        fill="#1D4ED8"
        textDecoration="underline"
      >
        consistently low prices.
      </text>

      <text x={455} y={412} fontFamily={ZEN_FONTS.ui} fontSize={13.5} fill="#222222">
        (If you explore just one thing, make it our personal notification service.
      </text>
      <text x={455} y={430} fontFamily={ZEN_FONTS.ui} fontSize={13.5} fill="#222222">
        We think it&apos;s very cool!)
      </text>
      <text
        x={455}
        y={458}
        fontFamily={ZEN_FONTS.ui}
        fontSize={17}
        fontWeight={700}
        fill="#1D4ED8"
        textDecoration="underline"
      >
        SPOTLIGHT! -- AUGUST 16TH
      </text>
      <text x={478} y={484} fontFamily={ZEN_FONTS.ui} fontSize={13.5} fill="#222222">
        These are the books we love, offered at Amazon.com low prices.
      </text>
      <text x={478} y={505} fontFamily={ZEN_FONTS.ui} fontSize={13.5} fill="#222222">
        The spotlight moves EVERY day so please come often.
      </text>
      <text
        x={455}
        y={544}
        fontFamily={ZEN_FONTS.ui}
        fontSize={17}
        fontWeight={700}
        fill="#1D4ED8"
        textDecoration="underline"
      >
        ONE MILLION TITLES
      </text>
```

## Repo conventions to follow

- Reuse font tokens from `src/zen/tokens.ts:26-31` (`ZEN_FONTS.ui` is already imported at `src/lessons/intro-to-js/scenes/OverviewScenes.tsx:3`).
- Imitate the title bar line inside the same component at `src/lessons/intro-to-js/scenes/OverviewScenes.tsx:678`.
- Escape apostrophes in JSX text with `&apos;`.

## Steps

1. Confirm lines 691 to 793 in `src/lessons/intro-to-js/scenes/OverviewScenes.tsx` match the `Problem` snippet.
2. Replace lines 691 to 793 with the `Target` snippet.
3. Search `src/` for `Georgia` and confirm zero matches remain.
4. Run `vp fmt src/lessons/intro-to-js/scenes/OverviewScenes.tsx` only if formatting wraps differ.

## Boundaries

- Do NOT install font packages or edit `package.json`, `pnpm-lock.yaml`, or `src/index.css`.
- Do NOT move the red `HEADINGS`, `PARAGRAPH`, or `HYPERLINKS` callout arrows in `GraphicalBrowserView`.
- Do NOT touch `future_fullstack_introduction_to_javascript_motion_graphics.html`.
- Intentional visual change: the mock Amazon page uses bundled `Inter` instead of system `Georgia`, and the notification paragraph renders on two lines instead of one tight line.
- STOP if lines 691 to 793 differ from the `Problem` snippet.

## Verification

- **Mechanical**:
  - Run:
    ```bash
    rg -n "Georgia" src || echo "NO_GEORGIA"
    vp check src remotion.config.ts vite.config.ts
    vp run typecheck
    npx -y react-doctor@0.9.23 --no-cache --blocking none --yes --scope full
    OUT_DIR="$(mktemp -d "${TMPDIR:-/tmp}/plan-006.XXXXXX")"
    ./node_modules/.bin/remotion bundle src/index.ts --out-dir "$OUT_DIR/bundle" --log error
    ```
- **Behavior check**:
  - Render `IntroToJavaScript` frame 710 (`browsers` scene, `GraphicalBrowserView` settled):
    ```bash
    ./node_modules/.bin/remotion still "$OUT_DIR/bundle" IntroToJavaScript "$OUT_DIR/browsers-710.png" --frame 710 --log error
    ```
  - Open `$OUT_DIR/browsers-710.png` visually and confirm:
    1. Every heading, link, and body line stays centered or left-aligned inside the grey window (`x = 435` to `1060`) with clear space left of the `HEADINGS`, `PARAGRAPH`, and `HYPERLINKS` arrowheads.
    2. The two-line notification paragraph (`y = 412` and `y = 430`) does not collide with the blue logo card above (`y = 222` to `372`) or `SPOTLIGHT! -- AUGUST 16TH` below (`y = 458`).
- **Done when**: `rg` reports no `Georgia` matches under `src/`, scoped `vp check`, `vp run typecheck`, and `remotion bundle` exit 0, React Doctor score is at least 85 with 0 `src/` diagnostics, and rendered frame 710 passes visual inspection.
