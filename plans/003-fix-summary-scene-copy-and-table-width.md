# 003 — Fix SummaryScene copy typos and compact table inner width

- **Status**: DONE
- **Commit**: uninitialized (no `.git` directory when written)
- **Severity**: MEDIUM
- **Category**: Bugs & correctness
- **Rule**: Beyond the scan
- **Estimated scope**: 1 file, 3 localized JSX edits

## Problem

`SummaryScene` in `src/lessons/css-specificity/scenes/CalculationScenes.tsx` ships three visible defects in rendered `CssSpecificity` scene 7 (frames 1292 to 1455):

1. Line 486 prints `DETERMINES PRIORITY OF A CSS RULES WHEN MULTIPLE`, mixing singular `A` with plural `RULES`. Compare `WhatIsScene` at `src/lessons/css-specificity/scenes/TheoryScenes.tsx:641` (`A CSS RULE`).
2. Lines 543 to 545 set `w-[288px]` with `border-[2.5px]`. Under `box-sizing: border-box` (`src/index.css:16`), inner width is `288 - 5 = 283px`, which is 1px narrower than `grid-cols-[108px_56px_68px_52px]` (`108 + 56 + 68 + 52 = 284px`). Compare `CalculationScene` at `src/lessons/css-specificity/scenes/CalculationScenes.tsx:83-85`, where `w-[1026px]` minus `border-[3px]` (6px total) equals `1020px`, matching `226 + 256 + 286 + 252 = 1020px`.
3. Lines 549 to 551 render `Class Pseudo-` / `class`, dropping the ampersand shown in `CalculationScene` at line 88 (`Class &amp; Pseudo-class`).

```tsx
// src/lessons/css-specificity/scenes/CalculationScenes.tsx:481-489 — current
      <BeatWipe
        beatDurations={beatDurations}
        beat={1}
        className="font-marker absolute left-[90px] right-[90px] top-[179px] text-center text-[36px] text-[#858e95] leading-[1.12]"
      >
        DETERMINES PRIORITY OF A CSS RULES WHEN MULTIPLE
        <br />
        CONFLICTING RULES ARE APPLIED TO THE SAME ELEMENT
      </BeatWipe>
```

```tsx
// src/lessons/css-specificity/scenes/CalculationScenes.tsx:540-555 — current
      <BeatFadeRise
        beatDurations={beatDurations}
        beat={3}
        className="absolute left-[620px] top-[425px] w-[288px] border-[2.5px] border-[#858e95] bg-[#1f1f1f]"
      >
        <div className="grid grid-cols-[108px_56px_68px_52px] border-b-[2.5px] border-[#858e95] h-[36px] items-center text-white font-bold text-[11px] text-center leading-tight">
          <div>Selector</div>
          <div>ID</div>
          <div>
            Class Pseudo-
            <br />
            class
          </div>
          <div>Type</div>
        </div>
```

## Target

Keep `RULES` changed to `RULE` (1 character shorter, so the two-line break stays unchanged), widen the compact table box by 1px from `w-[288px]` to `w-[289px]` so inner width equals `284px`, and break the third header cell cleanly across lines after `&amp;`.

```tsx
// src/lessons/css-specificity/scenes/CalculationScenes.tsx:481-489 — target
      <BeatWipe
        beatDurations={beatDurations}
        beat={1}
        className="font-marker absolute left-[90px] right-[90px] top-[179px] text-center text-[36px] text-[#858e95] leading-[1.12]"
      >
        DETERMINES PRIORITY OF A CSS RULE WHEN MULTIPLE
        <br />
        CONFLICTING RULES ARE APPLIED TO THE SAME ELEMENT
      </BeatWipe>
```

```tsx
// src/lessons/css-specificity/scenes/CalculationScenes.tsx:540-555 — target
      <BeatFadeRise
        beatDurations={beatDurations}
        beat={3}
        className="absolute left-[620px] top-[425px] w-[289px] border-[2.5px] border-[#858e95] bg-[#1f1f1f]"
      >
        <div className="grid grid-cols-[108px_56px_68px_52px] border-b-[2.5px] border-[#858e95] h-[36px] items-center text-white font-bold text-[10.5px] text-center leading-[1.12]">
          <div>Selector</div>
          <div>ID</div>
          <div>
            Class &amp;
            <br />
            Pseudo-class
          </div>
          <div>Type</div>
        </div>
```

Note on header fit: the third column is `68px` wide inside a `36px` tall row (vertical divider overlays sit at `left-[164px]` and `left-[232px]`, `232 - 164 = 68px`). If rendered pixel inspection shows `Pseudo-class` touching either vertical divider line at `text-[10.5px]`, break it as `Class &amp;`, `Pseudo-`, and `class` and increase the header row height from `h-[36px]` to `h-[42px]` without moving the `HtmlOrganicSnippet` above it (`top-[278px]`).

## Repo conventions to follow

- Escape literal ampersands in JSX as `&amp;`.
- Imitate the border-box inner-width formula and header label exemplar at `src/lessons/css-specificity/scenes/CalculationScenes.tsx:83-88`.
- Do not change typography or padding inside `HtmlOrganicSnippet` or alter the vertical divider `left-[...]` offsets.

## Steps

1. Confirm lines 481 to 489 and lines 540 to 555 in `src/lessons/css-specificity/scenes/CalculationScenes.tsx` match the `Problem` snippets.
2. On line 486, change `A CSS RULES` to `A CSS RULE`.
3. On line 543, change `w-[288px]` to `w-[289px]`.
4. On lines 545 to 552, update the header row classes and third column label to match the `Target` snippet.
5. Do not add comments or reformat unrelated scenes.

## Boundaries

- Do NOT extract or deduplicate `SUMMARY_CSS_RULES` or the 4-row table markup in this plan.
- Do NOT touch `HtmlOrganicSnippet` in `src/lessons/css-specificity/primitives.tsx`.
- Do NOT modify `css_specificity_future_fullstack_motion_graphics_studio.html`.
- Do NOT add dependencies.
- STOP if the target lines in `src/lessons/css-specificity/scenes/CalculationScenes.tsx` differ from the `Problem` snippets.

## Verification

- **Mechanical**:
  - Run:
    ```bash
    vp check src remotion.config.ts vite.config.ts
    vp run typecheck
    npx -y react-doctor@0.9.23 --no-cache --blocking none --yes --scope full
    OUT_DIR="$(mktemp -d "${TMPDIR:-/tmp}/plan-003.XXXXXX")"
    ./node_modules/.bin/remotion bundle src/index.ts --out-dir "$OUT_DIR/bundle" --log error
    ```
- **Behavior check**:
  - Render `CssSpecificity` scene 7 (`summary`, end hold frame 1441):
    ```bash
    ./node_modules/.bin/remotion still "$OUT_DIR/bundle" CssSpecificity "$OUT_DIR/summary-1441.png" --frame 1441 --log error
    ```
  - Open `$OUT_DIR/summary-1441.png` visually and verify three things:
    1. Heading reads `DETERMINES PRIORITY OF A CSS RULE WHEN MULTIPLE` on line 1 with no third-line wrap.
    2. Compact table header reads `Class &` above `Pseudo-class` with no clipping or overlap against the vertical grey dividers or the bottom header border.
    3. The right table border aligns cleanly outside the `Type` column with zero 1px overflow.
- **Done when**: scoped `vp check`, `vp run typecheck`, and `remotion bundle` exit 0, React Doctor score is at least 85 with 0 `src/` diagnostics, and rendered frame 1441 confirms all three visual checks.
