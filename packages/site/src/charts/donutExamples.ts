import type { Example } from '../data/carboncharts/types'
import type { ExampleEngine } from '../components/ExampleEmbed'
import {
  donutExample,
  donutCenteredExample,
  donutValueMapsToExample,
  donutEmptyStateExample,
  donutSkeletonExample,
} from '../data/carboncharts/donut'

/** An example that exists on the Carbon Charts Donut page. Both tabs render the same list. */
export interface DonutExample {
  /** Variant slug under `data/<engine>/donut/`. */
  variant: string
  carbonExample: Example
  /** Engines that cannot draw this example yet, with the reason shown in the banner. */
  unsupported?: Partial<Record<ExampleEngine, string>>
  /** ECharts only: overlay the skeleton shimmer instead of drawing data. */
  showLoading?: boolean
}

/** An example with no Carbon Charts equivalent. Listed after the Carbon examples. */
export interface DonutExtra {
  variant: string
  title: string
  height?: string
}

/** In the same order as https://charts.carbondesignsystem.com/donut. */
export const donutExamples: DonutExample[] = [
  { variant: 'donut', carbonExample: donutExample },
  { variant: 'centered', carbonExample: donutCenteredExample },
  { variant: 'value-maps-to-count', carbonExample: donutValueMapsToExample },
  { variant: 'empty-state', carbonExample: donutEmptyStateExample },
  { variant: 'skeleton', carbonExample: donutSkeletonExample, showLoading: true },
]

/** Extras per engine, listed under "Additional examples". */
export const donutExtras: Record<ExampleEngine, DonutExtra[]> = {
  echarts: [],
  semiotic: [],
}
