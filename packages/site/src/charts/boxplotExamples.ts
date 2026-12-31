import type { Example } from '../data/carboncharts/types'
import { boxplotHorizontalExample, boxplotVerticalExample } from '../data/carboncharts/boxplot'

/** An example that exists on the Carbon Charts Boxplot page. Both tabs render the same list. */
export interface BoxplotExample {
  /** Variant slug under `data/<engine>/boxplot/`. */
  variant: string
  carbonExample: Example
}

/** Every example on the Carbon Charts Boxplot page, in the same order. */
export const boxplotExamples: BoxplotExample[] = [
  { variant: 'horizontal-box-plot', carbonExample: boxplotHorizontalExample },
  { variant: 'vertical-box-plot', carbonExample: boxplotVerticalExample },
]
