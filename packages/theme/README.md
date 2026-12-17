# `@carbon/echarts-theme`

A dual-engine, engine-neutral theme package that ports the **Carbon Design System v11** data visualization language — IBM Design Language color palettes, spacing tokens, type tokens, and interaction patterns — to both **[Apache ECharts](https://echarts.apache.org)** and **[Semiotic](https://semiotic.neoteric.eu)**.

[![npm](https://img.shields.io/npm/v/@carbon/echarts-theme)](https://www.npmjs.com/package/@carbon/echarts-theme)
[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](../../LICENSE)

**[→ echarts-theme.carbondesignsystem.com](https://echarts-theme.carbondesignsystem.com)**

---

## Key Features

- **Dual-Engine Support:** Ready-to-use themes and presets for both **Apache ECharts** and **Semiotic**.
- **Props, Not Components:** Presets return plain configuration objects (`EChartsOption` or Semiotic frame props) — you retain full control over component lifecycles and framework adapters.
- **Zero Carbon Runtime Overhead:** All tokens and palettes from `@carbon/themes` and `@carbon/colors` are inlined at build time.
- **Decoupled Dependencies:** `echarts` is an optional peer dependency; `semiotic` types are structurally typed (zero hard runtime dependency).
- **1-to-1 Migration:** Accepts standard Carbon flat tabular data (`[{ group, key, value }]`), enabling drop-in migration from legacy `@carbon/charts`.

---

## Installation

```sh
npm install @carbon/echarts-theme
# or
pnpm add @carbon/echarts-theme
# or
yarn add @carbon/echarts-theme
```

Install your visualization engine of choice:

- **For ECharts:** `npm install echarts` (optional peer dependency)
- **For Semiotic:** `npm install semiotic`

---

## Subpath Overview

| Import Path                        | Engine       | Purpose & Key Exports                                                                                                                                     |
| :--------------------------------- | :----------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@carbon/echarts-theme` (Root `.`) | **Neutral**  | Tokens (`tokens`), Palettes (`palettesLight`, `palettesDark`), Data helpers (`pickColors`, `groupByGroup`), Fonts, and Loading Skeleton (`showSkeleton`). |
| `@carbon/echarts-theme/echarts`    | **ECharts**  | Theme registration (`registerCarbonThemes`), theme objects (`carbonWhite`, `carbonG100`), and 20+ chart presets (`createBarOptions`, etc.).               |
| `@carbon/echarts-theme/presets`    | **ECharts**  | Alias to `@carbon/echarts-theme/echarts` for backward compatibility.                                                                                      |
| `@carbon/echarts-theme/semiotic`   | **Semiotic** | Semiotic theme mapper (`createSemioticTheme`), `colorSchemeFor`, and presets (`createBarProps`, `createLineProps`, `createHeatmapProps`).                 |

---

## 1. Apache ECharts Usage

### A. Register Themes Once at App Startup

Call `registerCarbonThemes` once before rendering charts:

```ts
import * as echarts from 'echarts'
import { registerCarbonThemes } from '@carbon/echarts-theme/echarts'

// Registers 'carbon-white', 'carbon-g10', 'carbon-g90', 'carbon-g100'
registerCarbonThemes(echarts)
```

| Theme Name     | Carbon Color Mode |
| :------------- | :---------------- |
| `carbon-white` | White (Light)     |
| `carbon-g10`   | Gray 10 (Light)   |
| `carbon-g90`   | Gray 90 (Dark)    |
| `carbon-g100`  | Gray 100 (Dark)   |

### B. Render Charts with Presets

Presets accept Carbon flat tabular data and return a complete `EChartsOption` object:

```ts
import { createBarOptions, createLineOptions } from '@carbon/echarts-theme/echarts'

const data = [
  { group: 'Dataset 1', key: 'Qty', value: 34200 },
  { group: 'Dataset 2', key: 'Qty', value: 23500 },
]

const option = createBarOptions(data, {
  title: 'Quarterly Sales',
  xLabel: 'Quarter',
  yLabel: 'Revenue ($M)',
})
```

Render with any framework adapter or vanilla JS:

```tsx
// React (echarts-for-react)
;<ReactECharts option={option} theme="carbon-white" />

// Vanilla JS
const myChart = echarts.init(domElement, 'carbon-white')
myChart.setOption(option)
```

### Available ECharts Presets

| Helper                              | Chart Type                   |
| :---------------------------------- | :--------------------------- |
| `createBarOptions`                  | Simple bar                   |
| `createGroupedBarOptions`           | Grouped bar                  |
| `createStackedBarOptions`           | Stacked bar                  |
| `createHorizontalBarOptions`        | Horizontal bar               |
| `createFloatingBarOptions`          | Floating / range bar         |
| `createLineOptions`                 | Line                         |
| `createStepLineOptions`             | Step line                    |
| `createTimeSeriesLineOptions`       | Time-series line             |
| `createAreaOptions`                 | Area                         |
| `createStackedAreaOptions`          | Stacked area                 |
| `createBoundedAreaOptions`          | Bounded area                 |
| `createDonutOptions`                | Donut                        |
| `createPieOptions`                  | Pie                          |
| `createScatterOptions`              | Scatter                      |
| `createBubbleOptions`               | Bubble                       |
| `createHeatmapOptions`              | Heatmap / Matrix             |
| `createGaugeOptions`                | Gauge                        |
| `createMeterOptions`                | Meter                        |
| `createHistogramOptions`            | Histogram                    |
| `createTreemapOptions`              | Treemap                      |
| `createTreemapOptionsFromHierarchy` | Treemap (hierarchical input) |
| `createRadarOptions`                | Radar                        |
| `createBoxplotOptions`              | Boxplot                      |
| `createComboOptions`                | Combo (bar + line)           |
| `createLollipopOptions`             | Lollipop                     |
| `createSparklineOptions`            | Sparkline                    |
| `createAlluvialOptions`             | Alluvial / Sankey flow       |
| `createTreeOptions`                 | Tree / Dendrogram            |
| `createNetworkOptions`              | Network diagram              |
| `createWordCloudOptions`            | Word cloud                   |
| `createCandlestickOptions`          | Candlestick (OHLC)           |
| `createThemeRiverOptions`           | ThemeRiver / Stream graph    |
| `createChoroplethOptions`           | Choropleth map               |

---

## 2. Semiotic Usage

### A. Theme Provider Setup

Use `createSemioticTheme` to map Carbon design tokens into Semiotic's `ThemeProvider`:

```tsx
import { ThemeProvider } from 'semiotic'
import { createSemioticTheme } from '@carbon/echarts-theme/semiotic'

const theme = createSemioticTheme('white') // 'white' | 'g10' | 'g90' | 'g100'

export function App() {
  return (
    <ThemeProvider theme={theme}>
      <MyChart />
    </ThemeProvider>
  )
}
```

### B. Render Charts with Presets

Semiotic presets take Carbon tabular data and return plain props ready to spread into Semiotic components:

```tsx
import { BarChart, LineChart, Heatmap } from 'semiotic'
import { createBarProps, createLineProps, createHeatmapProps } from '@carbon/echarts-theme/semiotic'

const data = [
  { group: 'Dataset 1', value: 34200 },
  { group: 'Dataset 2', value: 23500 },
]

export function MyBarChart() {
  const barProps = createBarProps(data, {
    title: 'Sales by Group',
    xLabel: 'Category',
    yLabel: 'USD ($)',
    themeKey: 'white',
  })

  return <BarChart {...barProps} />
}
```

---

## 3. Shared Utilities (Engine-Neutral)

Imported directly from `@carbon/echarts-theme`:

### N-Optimized Categorical Colors

Selects distinct colors with optimal perceptual contrast for $N$ series:

```ts
import { pickColors } from '@carbon/echarts-theme'

const colorsLight = pickColors(3, 'light') // [magenta50, cyan50, purple70]
const colorsDark = pickColors(3, 'dark') // [purple60, teal40, cyan20]
```

### Tabular Data Transformers

```ts
import { groupByGroup, groupSparse } from '@carbon/echarts-theme'

const { groups, categories } = groupByGroup(tabularData, 'key')
```

### Design Tokens & Palettes

```ts
import { tokens, palettesLight, palettesDark, THEME_NAMES } from '@carbon/echarts-theme'

const bg = tokens.white.background // #ffffff
const text = tokens.g100.textPrimary // #f4f4f4
const palette = palettesLight.categorical // 14-color IBM categorical array
```

### Loading Skeleton

A Carbon Charts-matching shimmer grid overlay for loading states:

```ts
import { showSkeleton, createSkeletonCSS, skeletonCSS } from '@carbon/echarts-theme'

// 1. Mount overlay to DOM element (returns cleanup function)
const hide = showSkeleton(chartContainerEl, 'g100')

// 2. Hide when data is ready
fetchData().then((data) => {
  hide()
  renderChart(data)
})
```

---

## Links

- [Showcase site](https://echarts-theme.carbondesignsystem.com) — live side-by-side comparison with Carbon Charts
- [GitHub](https://github.com/carbon-design-system/carbon-echarts-theme)
- [Carbon Design System](https://carbondesignsystem.com)
- [Apache ECharts](https://echarts.apache.org)
- [Semiotic](https://semiotic.neoteric.eu)

---

## License

Apache 2.0 — see [LICENSE](../../LICENSE).

---

## <picture><source height="20" width="20" media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ibm-telemetry/telemetry-js/main/docs/images/ibm-telemetry-dark.svg"><source height="20" width="20" media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/ibm-telemetry/telemetry-js/main/docs/images/ibm-telemetry-light.svg"><img height="20" width="20" alt="IBM Telemetry" src="https://raw.githubusercontent.com/ibm-telemetry/telemetry-js/main/docs/images/ibm-telemetry-light.svg"></picture> IBM Telemetry

This package uses IBM Telemetry to collect de-identified and anonymized metrics data. By installing this package as a dependency you are agreeing to telemetry collection. To opt out, see [Opting out of IBM Telemetry data collection](https://github.com/ibm-telemetry/telemetry-js/tree/main#opting-out-of-ibm-telemetry-data-collection). For more information on the data being collected, please see the [IBM Telemetry documentation](https://github.com/ibm-telemetry/telemetry-js/tree/main#ibm-telemetry-collection-basics).
