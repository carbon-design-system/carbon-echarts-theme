import type { Example } from '../data/carboncharts/types'
import type { ExampleEngine } from '../components/ExampleEmbed'
import { examples, examplesStacked } from '../data/carboncharts/area'

/** An example that exists on the Carbon Charts Area page. Both tabs render the same lists. */
export interface AreaExample {
  /** Variant slug under `data/<engine>/area/`. */
  variant: string
  carbonExample: Example
  /** Engines that cannot draw this example yet, with the reason shown in the banner. */
  unsupported?: Partial<Record<ExampleEngine, string>>
  /** ECharts only: overlay the skeleton shimmer instead of drawing data. */
  showLoading?: boolean
}

/** In the same order as the "Standard" tab of https://charts.carbondesignsystem.com/area. */
export const areaExamples: AreaExample[] = [
  { variant: 'time-series', carbonExample: examples[0] },
  { variant: 'always-ruler-tooltip', carbonExample: examples[1] },
  { variant: 'sparkline', carbonExample: examples[2] },
  { variant: 'discrete', carbonExample: examples[3] },
  { variant: 'natural-curve', carbonExample: examples[4] },
  { variant: 'bounded', carbonExample: examples[5] },
  { variant: 'multiple-bounded', carbonExample: examples[6] },
  { variant: 'zoom-bar', carbonExample: examples[7] },
  { variant: 'skeleton', carbonExample: examples[8], showLoading: true },
  { variant: 'empty-state', carbonExample: examples[9] },
]

/** In the same order as the "Stacked" tab of https://charts.carbondesignsystem.com/area. */
export const areaStackedExamples: AreaExample[] = [
  { variant: 'stacked-time-series', carbonExample: examplesStacked[0] },
  { variant: 'stacked-percentage', carbonExample: examplesStacked[1] },
  { variant: 'stacked-uneven', carbonExample: examplesStacked[2] },
  { variant: 'stacked-delta-tooltip', carbonExample: examplesStacked[3] },
  {
    variant: 'stacked-toolbar-zoom-bar',
    carbonExample: examplesStacked[4],
    unsupported: {
      semiotic:
        "Semiotic's MinimapChart (the zoom bar) draws lines and overlapping areas only, so it cannot show stacked areas.",
    },
  },
]
