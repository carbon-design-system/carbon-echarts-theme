import type { Example } from '../data/carboncharts/types'
import type { ExampleEngine } from '../components/ExampleEmbed'
import { examples, examplesGrouped, examplesStacked } from '../data/carboncharts/bar'

/** An example that exists on the Carbon Charts Bar page. Both tabs render the same lists. */
export interface BarExample {
  /** Variant slug under `data/<engine>/bar/`. */
  variant: string
  carbonExample: Example
  /** Engines that cannot draw this example yet, with the reason shown in the banner. */
  unsupported?: Partial<Record<ExampleEngine, string>>
  /** ECharts only: overlay the skeleton shimmer instead of drawing data. */
  showLoading?: boolean
}

/** An example with no place on the Carbon Charts Bar page. Listed after the Carbon examples. */
export interface BarExtra {
  variant: string
  title: string
  height?: string
  /** Carbon Charts baseline to compare against, when one exists. */
  carbonExample?: Example
}

/**
 * In the same order as the "Vertical & Horizontal" tab of https://charts.carbondesignsystem.com/bar.
 * (The page lists the horizontal empty state and skeleton twice; they are shown once here.)
 */
export const barExamples: BarExample[] = [
  { variant: 'discrete', carbonExample: examples[0] },
  { variant: 'time-series', carbonExample: examples[1] },
  { variant: 'time-series-dense', carbonExample: examples[2] },
  { variant: 'skeleton', carbonExample: examples[3], showLoading: true },
  { variant: 'empty-state', carbonExample: examples[4] },
  { variant: 'horizontal', carbonExample: examples[5] },
  { variant: 'horizontal-time-series', carbonExample: examples[6] },
  { variant: 'horizontal-empty-state', carbonExample: examples[7] },
  { variant: 'horizontal-skeleton', carbonExample: examples[8], showLoading: true },
  { variant: 'floating-horizontal-time-series', carbonExample: examples[9] },
  { variant: 'floating', carbonExample: examples[10] },
  { variant: 'floating-horizontal', carbonExample: examples[11] },
  { variant: 'additional-legend-items', carbonExample: examples[17] },
  { variant: 'locale-turkish', carbonExample: examples[18] },
  { variant: 'locale-arabic', carbonExample: examples[19] },
  { variant: 'locale-iranian', carbonExample: examples[20] },
  { variant: 'locale-japanese', carbonExample: examples[21] },
  { variant: 'locale-hindi', carbonExample: examples[22] },
  { variant: 'locale-bangla', carbonExample: examples[23] },
  { variant: 'truncated-labels', carbonExample: examples[24] },
]

/** In the same order as the "Grouped" tab of https://charts.carbondesignsystem.com/bar. */
export const barGroupedExamples: BarExample[] = [
  { variant: 'grouped-selected-groups', carbonExample: examplesGrouped[0] },
  { variant: 'grouped-discrete', carbonExample: examplesGrouped[1] },
  { variant: 'grouped-compact', carbonExample: examplesGrouped[2] },
  { variant: 'grouped-time-series', carbonExample: examplesGrouped[3] },
  { variant: 'grouped-time-series-dense', carbonExample: examplesGrouped[4] },
  { variant: 'grouped-empty-state', carbonExample: examplesGrouped[5] },
  { variant: 'grouped-skeleton', carbonExample: examplesGrouped[6], showLoading: true },
  { variant: 'grouped-horizontal', carbonExample: examplesGrouped[7] },
  { variant: 'grouped-horizontal-time-series', carbonExample: examplesGrouped[8] },
  { variant: 'grouped-horizontal-empty-state', carbonExample: examplesGrouped[9] },
  { variant: 'grouped-horizontal-skeleton', carbonExample: examplesGrouped[10], showLoading: true },
]

/** In the same order as the "Stacked" tab of https://charts.carbondesignsystem.com/bar. */
export const barStackedExamples: BarExample[] = [
  { variant: 'stacked-discrete', carbonExample: examplesStacked[0] },
  { variant: 'stacked-always-ruler-tooltip', carbonExample: examplesStacked[1] },
  { variant: 'stacked-divergent', carbonExample: examplesStacked[2] },
  { variant: 'stacked-time-series', carbonExample: examplesStacked[3] },
  { variant: 'stacked-short-interval', carbonExample: examplesStacked[4] },
  { variant: 'stacked-empty-state', carbonExample: examplesStacked[5] },
  { variant: 'stacked-skeleton', carbonExample: examplesStacked[6], showLoading: true },
  { variant: 'stacked-horizontal', carbonExample: examplesStacked[7] },
  { variant: 'stacked-horizontal-time-series', carbonExample: examplesStacked[8] },
  { variant: 'stacked-horizontal-empty-state', carbonExample: examplesStacked[9] },
  { variant: 'stacked-horizontal-skeleton', carbonExample: examplesStacked[10], showLoading: true },
]

/**
 * Extras per engine, listed under "Additional examples" of each tab. The custom domain and
 * custom colors examples are in the Carbon Charts source but not on its Bar page.
 */
export const barExtras: Record<
  ExampleEngine,
  { simple: BarExtra[]; grouped: BarExtra[]; stacked: BarExtra[] }
> = {
  echarts: {
    simple: [
      {
        variant: 'custom-domain',
        title: 'Custom domain (simple bar)',
        carbonExample: examples[13],
      },
      {
        variant: 'custom-colors',
        title: 'Custom colors (simple bar)',
        carbonExample: examples[14],
      },
      {
        variant: 'showcase-world-population',
        title: 'World Population by Region — horizontal bar with value labels',
        height: '380px',
      },
    ],
    grouped: [
      {
        variant: 'grouped-showcase-revenue',
        title: 'Monthly Revenue — grouped bar with positive and negative values',
        height: '360px',
      },
    ],
    stacked: [
      {
        variant: 'stacked-showcase-divergent',
        title: 'Quarterly Sales by Region — stacked divergent (positive + negative stacks)',
        height: '360px',
      },
    ],
  },
  semiotic: {
    simple: [
      {
        variant: 'custom-domain',
        title: 'Custom domain (simple bar)',
        carbonExample: examples[13],
      },
      {
        variant: 'custom-colors',
        title: 'Custom colors (simple bar)',
        carbonExample: examples[14],
      },
    ],
    grouped: [],
    stacked: [],
  },
}
