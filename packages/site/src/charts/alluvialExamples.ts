import type { Example } from '../data/carboncharts/types'
import type { ExampleEngine } from '../components/ExampleEmbed'
import { examples } from '../data/carboncharts/alluvial'

/** An example that exists on the Carbon Charts Alluvial page. Both tabs render the same list. */
export interface AlluvialExample {
  /** Variant slug under `data/<engine>/alluvial/`. */
  variant: string
  carbonExample: Example
  /** Engines that cannot draw this example yet, with the reason shown in the banner. */
  unsupported?: Partial<Record<ExampleEngine, string>>
}

/** An example with no Carbon Charts equivalent. Listed after the Carbon examples. */
export interface AlluvialExtra {
  variant: string
  title: string
  height?: string
}

const [basic, gradient, multipleCategories, monochrome, alignedNodes, customColors] = examples as [
  Example,
  Example,
  Example,
  Example,
  Example,
  Example,
]

/** In the same order as https://charts.carbondesignsystem.com/alluvial. */
export const alluvialExamples: AlluvialExample[] = [
  { variant: 'basic', carbonExample: basic },
  { variant: 'gradient', carbonExample: gradient },
  { variant: 'multiple-categories', carbonExample: multipleCategories },
  { variant: 'monochrome', carbonExample: monochrome },
  { variant: 'aligned-nodes', carbonExample: alignedNodes },
  { variant: 'custom-colors', carbonExample: customColors },
]

/** Extras per engine, listed under "Additional examples". */
export const alluvialExtras: Record<ExampleEngine, AlluvialExtra[]> = {
  echarts: [],
  semiotic: [],
}
