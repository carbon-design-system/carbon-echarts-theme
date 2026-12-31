import type { Example } from '../data/carboncharts/types'
import type { ExampleEngine } from '../components/ExampleEmbed'
import {
  scatterLinearExample,
  scatterTimeSeriesExample,
  scatterDiscreteExample,
  scatterDualAxesExample,
  scatterAlwaysRulerTooltipExample,
  scatterEmptyStateExample,
  scatterSkeletonExample,
} from '../data/carboncharts/scatter'

/** An example that exists on the Carbon Charts Scatter page. Both tabs render the same list. */
export interface ScatterExample {
  /** Variant slug under `data/<engine>/scatter/`. */
  variant: string
  carbonExample: Example
  /** Engines that cannot draw this example yet, with the reason shown in the banner. */
  unsupported?: Partial<Record<ExampleEngine, string>>
  /** ECharts only: overlay the skeleton shimmer instead of drawing data. */
  showLoading?: boolean
}

/** In the same order as https://charts.carbondesignsystem.com/scatter. */
export const scatterExamples: ScatterExample[] = [
  { variant: 'linear', carbonExample: scatterLinearExample },
  { variant: 'time-series', carbonExample: scatterTimeSeriesExample },
  { variant: 'discrete', carbonExample: scatterDiscreteExample },
  {
    variant: 'dual-axes',
    carbonExample: scatterDualAxesExample,
    unsupported: {
      semiotic:
        "Semiotic's Scatterplot has a single Y axis, and its only dual-axis chart, MultiAxisLineChart, draws lines.",
    },
  },
  { variant: 'always-show-ruler-tooltip', carbonExample: scatterAlwaysRulerTooltipExample },
  { variant: 'empty-state', carbonExample: scatterEmptyStateExample },
  { variant: 'skeleton', carbonExample: scatterSkeletonExample, showLoading: true },
]
