import type { Example } from '../data/carboncharts/types'
import type { ExampleEngine } from '../components/ExampleEmbed'
import {
  choroplethGeoDataExample,
  choroplethMissingDataExample,
  choroplethCustomColorsExample,
} from '../data/carboncharts/choropleth'

/** An example that exists on the Carbon Charts Choropleth page. Both tabs render the same list. */
export interface ChoroplethExample {
  /** Variant slug under `data/<engine>/choropleth/`. */
  variant: string
  carbonExample: Example
  /** Engines that cannot draw this example yet, with the reason shown in the banner. */
  unsupported?: Partial<Record<ExampleEngine, string>>
}

/** In the same order as https://charts.carbondesignsystem.com/choropleth. */
export const choroplethExamples: ChoroplethExample[] = [
  { variant: 'geo-data', carbonExample: choroplethGeoDataExample },
  { variant: 'missing-data', carbonExample: choroplethMissingDataExample },
  { variant: 'custom-colors', carbonExample: choroplethCustomColorsExample },
]
