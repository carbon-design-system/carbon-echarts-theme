import type { Example } from '../data/carboncharts/types'
import type { ExampleEngine } from '../components/ExampleEmbed'
import { examples } from '../data/carboncharts/gauge'

/** An example that exists on the Carbon Charts Gauge page. Both tabs render the same list. */
export interface GaugeExample {
  /** Variant slug under `data/<engine>/gauge/`. */
  variant: string
  carbonExample: Example
  /** Engines that cannot draw this example yet, with the reason shown in the banner. */
  unsupported?: Partial<Record<ExampleEngine, string>>
}

/** An example with no Carbon Charts equivalent. Listed after the Carbon examples. */
export interface GaugeExtra {
  variant: string
  title: string
  height?: string
}

/** In the same order as https://charts.carbondesignsystem.com/gauge. */
export const gaugeExamples: GaugeExample[] = [
  { variant: 'semicircular-danger', carbonExample: examples[0] },
  { variant: 'circular-warning', carbonExample: examples[1] },
  { variant: 'circular-custom-color', carbonExample: examples[2] },
]

/** Extras per engine, listed under "Additional examples". */
export const gaugeExtras: Record<ExampleEngine, GaugeExtra[]> = {
  echarts: [],
  semiotic: [],
}
