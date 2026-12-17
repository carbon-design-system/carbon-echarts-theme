# ADR 0010 — Engine-neutral charting architecture (ECharts and Semiotic)

**Status:** Accepted  
**Date:** 2026

---

## Context

The initial architectural decision ([ADR 0001](./0001-echarts-as-visualisation-foundation.md)) established Apache ECharts as the primary charting engine for Carbon visualization, with `@carbon/echarts-theme` and `@carbon/echarts-toolbar` providing Carbon styling and utilities.

However, different frontend teams and frameworks within IBM have diverse charting requirements:

- **Framework and rendering preferences:** While ECharts provides high-performance canvas/SVG rendering and multi-framework support, React-focused teams often prefer component-native, SVG/D3-based visualization libraries such as Semiotic.
- **Core asset reusability:** Carbon design tokens, data-vis color palettes, categorical/sequential/diverging color assignment logic, tabular data-shaping utilities (`groupByGroup`), skeleton loaders, and toolbar actions (CSV download, PNG/JPG export, fullscreen, accessible data table modal) are inherently engine-independent.
- **Ecosystem flexibility:** Tightly coupling Carbon charting helper packages to a single underlying rendering library limits adoption across teams and prevents the design system from supporting multiple best-of-breed visualization engines under a unified Carbon visual and interaction specification.

---

## Decision

Adopt an **engine-neutral architecture** for Carbon charting packages that treats Apache ECharts and Semiotic as symmetrical, first-class engines:

```mermaid
flowchart TD
    subgraph Core["Engine-Neutral Core (@carbon/echarts-theme)"]
        Tokens["Tokens & Palettes<br/>(tokens.ts, palettes.ts)"]
        Transforms["Data Transforms & Color Logic<br/>(groupByGroup, pickColors)"]
        Skeleton["Loading Skeleton<br/>(showSkeleton, skeletonCSS)"]
        Typography["IBM Plex Typography<br/>(font.ts)"]
    end

    subgraph EChartsSubpath["ECharts Subpath (@carbon/echarts-theme/echarts)"]
        EC_Themes["Themes & Registry<br/>(carbonWhite, registerCarbonThemes)"]
        EC_Presets["20+ Preset Builders<br/>(createBarOptions, createLineOptions, ...)"]
        EC_Reexport["One-Stop Re-exports<br/>(tokens, palettes, skeleton)"]
    end

    subgraph SemioticSubpath["Semiotic Subpath (@carbon/echarts-theme/semiotic)"]
        SEM_Themes["Theme Mappers & Palettes<br/>(createSemioticTheme, colorSchemeFor)"]
        SEM_Presets["Frame Prop Presets<br/>(createBarProps, createLineProps, ...)"]
        SEM_Reexport["One-Stop Re-exports<br/>(tokens, palettes, skeleton)"]
    end

    subgraph ToolbarPkg["Engine-Neutral Toolbar (@carbon/echarts-toolbar)"]
        CS_Interface["ChartSource & SvgChartSource<br/>(fromECharts, createSvgChartSource)"]
        Rasterizer["Multi-layer SVG+Canvas Rasterizer<br/>(mergeSvgLayers, inlineCssVars)"]
        VanillaUI["Vanilla DOM Toolbar<br/>(autoToolbar, createChartToolbar)"]
    end

    Core --> EChartsSubpath
    Core --> SemioticSubpath
    Core --> ToolbarPkg
```

### 1. Shared vs. Per-Engine Separation

1. **Shared Core (Engine-Neutral):**
   - Carbon chart tokens (`tokens.ts`) and palettes (`palettes.ts`) compiled without runtime dependencies on `@carbon/themes` or `@carbon/colors`.
   - Data transformation utilities (`groupByGroup`, `groupSparse`, `pickColors`).
   - Loading skeleton state and CSS injection (`showSkeleton`, `createSkeletonCSS`, `skeletonCSS`).
   - Typography constants (`IBM_PLEX_FONT_FAMILY`, `IBM_PLEX_FONT_FAMILY_CONDENSED`).
2. **Per-Engine Layer:**
   - **Theme Mapping:** Translates Carbon tokens into engine-native theme structures (ECharts JSON theme objects vs. Semiotic frame style objects and color scales).
   - **Chart Presets:** Pure generator functions mapping standard Carbon tabular data `{ data, options }` into ready-to-use engine configurations (`EChartsOption` objects or Semiotic Frame Props).
   - **One-Stop Subpaths:** Each engine subpath re-exports relevant shared utilities so adopters can import all dependencies from a single entry without multi-path confusion.

### 2. Package Layout & Symmetrical Directory Structure

#### `@carbon/echarts-theme`

```
packages/theme/
├── src/
│   ├── index.ts          # Root entry: Engine-neutral tokens, palettes, transforms, skeleton
│   ├── tokens.ts         # Resolved Carbon chart tokens
│   ├── palettes.ts       # Categorical, sequential, diverging & alert palettes
│   ├── transform.ts      # pickColors, groupByGroup, groupSparse, tabular types
│   ├── font.ts           # IBM Plex Sans font constants
│   ├── skeleton.ts       # showSkeleton, skeletonCSS
│   ├── echarts/          # Subpath: @carbon/echarts-theme/echarts
│   │   ├── index.ts      # Subpath entry
│   │   ├── register.ts   # registerCarbonThemes, THEME_NAMES
│   │   ├── themes/       # Theme factory, carbonWhite, carbonG10, carbonG90, carbonG100
│   │   └── presets/      # 20+ preset option generators (bar, line, donut, scatter, ...)
│   └── semiotic/         # Subpath: @carbon/echarts-theme/semiotic
│       ├── index.ts      # Subpath entry
│       ├── types.ts      # Semiotic contract types (curves, legends, thresholds)
│       ├── themes/       # createSemioticTheme, colorSchemeFor, theme definitions
│       └── presets/      # Semiotic frame prop generators (bar, line, heatmap)
└── package.json          # exports: { ".": ..., "./echarts": ..., "./semiotic": ... }
```

#### `@carbon/echarts-toolbar`

```
packages/toolbar/
├── src/
│   ├── index.ts          # Root entry: ChartSource, export utilities, fullscreen helpers
│   ├── core/
│   │   ├── source.ts     # ChartSource contract, fromECharts, createSvgChartSource, mergeSvgLayers
│   │   ├── export.ts     # downloadCSV, exportImage
│   │   ├── fullscreen.ts # enterFullscreen, exitFullscreen, isFullscreen
│   │   └── extract/      # buildTableData (ECharts) & buildTableFromData (Engine-neutral)
│   ├── vanilla/          # Subpath: @carbon/echarts-toolbar/vanilla
│   │   ├── index.ts      # autoToolbar, createChartToolbar
│   │   ├── toolbar.ts    # DOM toolbar implementation
│   │   ├── modal.ts      # Accessible data table modal
│   │   └── icons.ts      # Inlined Carbon SVGs
│   └── styles/           # Subpath: @carbon/echarts-toolbar/styles
```

### 3. Symmetrical Data Model Contract

Both engines share a unified input data contract based on Carbon Charts flat tabular rows:

```ts
export type ChartTabularDatum = Record<string, unknown> & {
  group?: string
  value?: number | null
  key?: string
  date?: string | Date
}

export type ChartTabularData = ChartTabularDatum[]
```

- **ECharts Preset Signature:**  
  `(data: ChartTabularData, options?: EChartsPresetOptions) => EChartsOption`
- **Semiotic Preset Signature:**  
  `(data: ChartTabularData, options?: SemioticPresetOptions) => SemioticFrameProps`

### 4. Engine-Neutral Toolbar Abstraction (`ChartSource`)

The toolbar never imports charting engines directly. Instead, it communicates via the `ChartSource` contract:

```ts
export interface ChartSource {
  /** Tabular data for table modal and CSV export. */
  getTableData(): TableData | null

  /** Return data URL if renderer produces one natively (e.g. Canvas). */
  getDataURL?(type: 'png' | 'jpeg'): string | undefined

  /** SVG element to rasterise when getDataURL is absent or for SVG charts. */
  getSvgElement?(): SVGSVGElement | null

  /** Background colour for exported image (e.g. for dark themes). */
  getBackgroundColor?(): string | undefined
}
```

- **ECharts adapter:** `fromECharts(instance)` extracts options and rasterizes via `getDataURL`.
- **Semiotic / SVG adapter:** `createSvgChartSource(options)` parses tabular data via `buildTableFromData()` and handles multi-layer rasterization (`mergeSvgLayers` merges stacked SVG and Canvas mark layers in DOM paint order while inlining `var(--cds-*)` CSS custom properties).

### 5. Dependency Decoupling & Tree-Shaking

- Engine dependencies (`echarts`, `semiotic`) are **never bundled** into package runtimes.
- `echarts` is declared as an **optional peer dependency** (`peerDependenciesMeta.echarts.optional = true`).
- `semiotic` has **zero package dependencies**; presets emit structurally typed props assignable to Semiotic frames.
- Both packages declare `"sideEffects": false` in `package.json`, ensuring modern bundlers (Vite, Rollup, Webpack 5, esbuild) tree-shake unused functions and palettes with 0 byte overhead.

---

## Rationale

- **Adopter Freedom:** Consumers choose the charting engine best suited for their application (ECharts or Semiotic) while maintaining 100% Carbon design fidelity and consistent toolbar behavior.
- **Single Source of Design Truth:** Both engines derive styling from the same Carbon design tokens and shared color-allocation algorithms (`pickColors`, `groupByGroup`), preventing visual drift.
- **Escape Hatch Philosophy:** Presets return plain configuration objects/props rather than wrapping components, leaving rendering control, reactivity, and lifecycle entirely in the hands of the consuming application.
- **One-Stop Import Ergonomics:** Adopters using ECharts import everything from `@carbon/echarts-theme/echarts`; adopters using Semiotic import everything from `@carbon/echarts-theme/semiotic`; neutral consumers import from root `@carbon/echarts-theme`.

---

## Consequences

- **Per-Engine Preset Maintenance:** Presets must be maintained per engine; they are not generic runtime wrappers.
- **Engine-Specific Capabilities:** Differences in rendering models (e.g. ECharts canvas axis auto-rotation vs. Semiotic SVG ordinal ticks) are resolved within each engine's preset generator.
- **Non-Invasive Toolbar:** Non-ECharts charts use `createSvgChartSource` or direct tabular data formatting (`buildTableFromData`) rather than inspecting internal chart options.

---

## References

- [ADR 0001 — Apache ECharts as the IBM / Carbon visualisation foundation](./0001-echarts-as-visualisation-foundation.md)
- [ADR 0008 — Toolbar as a separate published package](./0008-toolbar-separate-package.md)
