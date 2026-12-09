# Remotion improvement plans

These plans come from the read-only `improve-react` audit run on 2026-12-10 covering the Remotion application under `src/` (audit rows 1, 3, 4, 5, 11, 12, and 13). Standalone root HTML prototype findings are intentionally excluded from this directory.

- **Commit stamp**: uninitialized (no `.git` directory when written)
- **Baseline scanner**: `react-doctor@0.9.23`, schema version 3, full unfiltered scope, score 85 (`Great`), 0 errors, 6 warnings (all `react-doctor/js-hoist-intl` in the two root HTML files), 0 diagnostics in `src/`
- **Rule backing**: all 7 plans are `Beyond the scan` items verified directly against source files and rendered Remotion frames

## Plan index

| Order | Plan | Audit row | Severity | Category | Target file | Depends on | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | [001-fix-css3-badge-svg-path.md](./001-fix-css3-badge-svg-path.md) | 1 | HIGH | Bugs & correctness | `src/lessons/intro-to-js/svgPrimitives.tsx` | None | DONE |
| 2 | [002-remove-root-frame-subscription-css-specificity.md](./002-remove-root-frame-subscription-css-specificity.md) | 3 | MEDIUM | Performance | `src/lessons/css-specificity/index.tsx` | None | DONE |
| 3 | [003-fix-summary-scene-copy-and-table-width.md](./003-fix-summary-scene-copy-and-table-width.md) | 4 | MEDIUM | Bugs & correctness | `src/lessons/css-specificity/scenes/CalculationScenes.tsx` | None | DONE |
| 4 | [004-fix-fullstack-cycle-frame-boundary-and-clamping.md](./004-fix-fullstack-cycle-frame-boundary-and-clamping.md) | 5 | MEDIUM | Bugs & correctness | `src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx` | None | DONE |
| 5 | [005-isolate-intro-scene-frame-subscriptions.md](./005-isolate-intro-scene-frame-subscriptions.md) | 11 | LOW | Performance | `src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx` | `004` | DONE |
| 6 | [006-use-bundled-font-and-wrap-amazon-window-copy.md](./006-use-bundled-font-and-wrap-amazon-window-copy.md) | 12 | LOW | Bugs & correctness | `src/lessons/intro-to-js/scenes/OverviewScenes.tsx` | None | DONE |
| 7 | [007-fix-spa-placeholder-contrast-and-copy.md](./007-fix-spa-placeholder-contrast-and-copy.md) | 13 | LOW | Accessibility | `src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx` | `004`, `005` | TODO |

## Parallel execution rules

Plans that edit disjoint files can run in parallel. Plans sharing `src/lessons/intro-to-js/scenes/ArchitectureScenes.tsx` must run in order.

- **Independent wave** (disjoint files, safe in parallel): `001`, `002`, `003`, `004`, and `006`.
- **Serialized chain on `ArchitectureScenes.tsx`**: run `004`, then `005`, then `007`.

Note on `007`: executing `004` before `007` and `005` avoids merging conflicts. If you execute `005` before `007`, locate the placeholder `<text>` inside `SpaBasketItems` by `fill="#9CA3AF"` instead of raw line numbers.

## Shared verification baseline

This repository has no `test` script in `package.json`, and repo-wide `vp check` reports 153 preexisting formatting issues inside `.agents/skills/`. Validate each plan with scoped project checks:

```bash
vp check src remotion.config.ts vite.config.ts
vp run typecheck
npx -y react-doctor@0.9.23 --no-cache --blocking none --yes --scope full
```

If `git` is initialized before execution, switch the React Doctor regression check to `--scope changed` against your base branch while still checking that full score does not drop below 85. Note that `pnpm run typecheck` stalled during lockfile supply-chain verification on 2026-12-10; use `vp run typecheck` (which runs `tsc --noEmit`) and record whether `pnpm run typecheck` was skipped.
