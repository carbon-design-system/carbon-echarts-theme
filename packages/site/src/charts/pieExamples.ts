import type { Example } from '../data/carboncharts/types'
import type { ExampleEngine } from '../components/ExampleEmbed'
import {
  pieExample,
  pieCenteredExample,
  pieValueMapsToExample,
  pieEmptyStateExample,
  pieSkeletonExample,
} from '../data/carboncharts/pie'

/** An example that exists on the Carbon Charts Pie page. Both tabs render the same list. */
export interface PieExample {
  /** Variant slug under `data/<engine>/pie/`. */
  variant: string
  carbonExample: Example
  /** Engines that cannot draw this example yet, with the reason shown in the banner. */
  unsupported?: Partial<Record<ExampleEngine, string>>
  /** ECharts only: overlay the skeleton shimmer instead of drawing data. */
  showLoading?: boolean
}

/** An example with no Carbon Charts equivalent. Listed after the Carbon examples. */
export interface PieExtra {
  variant: string
  title: string
  height?: string
}

/** In the same order as https://charts.carbondesignsystem.com/pie. */
export const pieExamples: PieExample[] = [
  { variant: 'pie', carbonExample: pieExample },
  { variant: 'centered', carbonExample: pieCenteredExample },
  { variant: 'value-maps-to-count', carbonExample: pieValueMapsToExample },
  { variant: 'empty-state', carbonExample: pieEmptyStateExample },
  { variant: 'skeleton', carbonExample: pieSkeletonExample, showLoading: true },
]

/** Extras per engine, listed under "Additional examples". */
export const pieExtras: Record<ExampleEngine, PieExtra[]> = {
  echarts: [
    {
      variant: 'rose',
      title: "Nightingale Rose — polar-area chart (roseType: 'area')",
      height: '440px',
    },
    {
      variant: 'nested-rings',
      title: 'Nested Rings — inner channel ring + outer sub-source ring',
      height: '440px',
    },
    {
      variant: 'rich-label',
      title: 'Rich-label Pie — polyline connectors with name, value & unit callouts',
      height: '460px',
    },
  ],
  semiotic: [],
}
