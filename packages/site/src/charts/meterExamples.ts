import type { Example } from '../data/carboncharts/types'
import type { ExampleEngine } from '../components/ExampleEmbed'
import { examples } from '../data/carboncharts/meter'

/** An example that exists on the Carbon Charts Meter page. Both tabs render the same list. */
export interface MeterExample {
  /** Variant slug under `data/<engine>/meter/`. */
  variant: string
  carbonExample: Example
  /** Engines that cannot draw this example yet, with the reason shown in the banner. */
  unsupported?: Partial<Record<ExampleEngine, string>>
}

/** An example with no Carbon Charts equivalent. Listed after the Carbon examples. */
export interface MeterExtra {
  variant: string
  title: string
  height?: string
}

/** In the same order as https://charts.carbondesignsystem.com/meter. */
export const meterExamples: MeterExample[] = [
  { variant: 'with-statuses', carbonExample: examples[0] },
  { variant: 'statuses-custom-color', carbonExample: examples[1] },
  { variant: 'no-status', carbonExample: examples[2] },
  { variant: 'proportional', carbonExample: examples[3] },
  { variant: 'proportional-peak-statuses', carbonExample: examples[4] },
  { variant: 'proportional-truncated', carbonExample: examples[5] },
]

/** Extras per engine, listed under "Additional examples". */
export const meterExtras: Record<ExampleEngine, MeterExtra[]> = {
  echarts: [],
  semiotic: [],
}
