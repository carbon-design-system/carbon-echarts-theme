# ADR 0009 — Engine-neutral theme and toolbar, with ECharts and Semiotic as engines

**Status:** Proposed (pending decisions D1 and D4 in [`v12-direction-decision.md`](../plan/v12-direction-decision.md))  
**Date:** 2026

---

## Context

ADR 0001 chose Apache ECharts as the single engine behind the Carbon helper packages. Leadership then asked whether Semiotic could replace it. The study ([`semiotic-single-engine-study.md`](../plan/semiotic-single-engine-study.md)) found Semiotic is React-only, lacks meter, lollipop and a bar + line combo, has a smaller theme surface, and has far smaller adoption. It also found Semiotic is ahead on circle pack, runtime theming and accessibility design, and that React-only products may want it.

Options considered:

| Option                                         | Outcome                                                                              |
| ---------------------------------------------- | ------------------------------------------------------------------------------------ |
| A. ECharts only                                | Simple. Leaves Semiotic interest unanswered and ECharts-only gaps (circle pack) open |
| **B. ECharts primary, Semiotic second engine** | Chosen as the working direction                                                      |
| C. Semiotic only                               | Rejected for now: framework lock-out, coverage gaps, ownership risk                  |

## Decision

Make the theme and toolbar packages engine-neutral, with one entry point per engine.

- **Neutral root:** tokens, palettes, colour picking, data shaping, skeleton, shared preset option contract; toolbar UI, chart source, fullscreen, CSV and image export. No `echarts` or `semiotic` imports, value or type.
- **Engine subpaths:** `./echarts` and `./semiotic` in the theme package; `./echarts` in the toolbar (adapter and table extractors).
- **Presets stay per engine.** Same input (Carbon flat rows plus options), different output (`createBarOptions` for ECharts, `createBarProps` for Semiotic).
- **No `semiotic` dependency** in the theme package; its theme is a plain object checked for compatibility in the site package. `echarts` becomes an optional peer.
- **Semiotic is offered as React-only** and grown chart by chart. ECharts remains the default until D2 is decided.
- Rename to `@carbon/charts-theme` / `-toolbar` only if both engines are supported (D5).

## Consequences

- Semiotic-only adopters do not install `echarts`.
- Two preset sets and table builders to maintain; support model is a leadership decision (D4).
- Charts will not be pixel-identical across engines; known differences are documented per preset.
- The shared option contract must land before one site page can drive both engines. Until then, option names differ (see the decision doc, §2).
- As of this ADR the neutral roots are **not** yet free of `echarts`; see Phase 1 in the decision doc.
- ADR 0001 stays accepted for ECharts as the primary engine; its statement that `@carbon/charts` migrated to ECharts was wrong and is corrected there.
