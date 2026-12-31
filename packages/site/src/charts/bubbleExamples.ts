import type { Example } from '../data/carboncharts/types'
import type { ExampleEngine } from '../components/ExampleEmbed'
import {
  bubbleLinearExample,
  bubbleAlwaysRulerTooltipExample,
  bubbleTimeSeriesExample,
  bubbleDiscreteExample,
  bubbleDualDiscreteExample,
  bubbleEmptyStateExample,
  bubbleSkeletonExample,
} from '../data/carboncharts/bubble'

/** An example that exists on the Carbon Charts Bubble page. Both tabs render the same list. */
export interface BubbleExample {
  /** Variant slug under `data/<engine>/bubble/`. */
  variant: string
  carbonExample: Example
  /** Engines that cannot draw this example yet, with the reason shown in the banner. */
  unsupported?: Partial<Record<ExampleEngine, string>>
  /** ECharts only: overlay the skeleton shimmer instead of drawing data. */
  showLoading?: boolean
}

/** In the same order as https://charts.carbondesignsystem.com/bubble. */
export const bubbleExamples: BubbleExample[] = [
  { variant: 'linear', carbonExample: bubbleLinearExample },
  { variant: 'always-show-ruler-tooltip', carbonExample: bubbleAlwaysRulerTooltipExample },
  { variant: 'time-series', carbonExample: bubbleTimeSeriesExample },
  { variant: 'discrete', carbonExample: bubbleDiscreteExample },
  { variant: 'dual-discrete', carbonExample: bubbleDualDiscreteExample },
  { variant: 'empty-state', carbonExample: bubbleEmptyStateExample },
  { variant: 'skeleton', carbonExample: bubbleSkeletonExample, showLoading: true },
]
