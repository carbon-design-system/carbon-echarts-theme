import { type ChoroplethChartOptions } from '@carbon/charts'
import type { ChartTypes, Example } from './types'
import worldTopoJsonRaw from './topojson-110-data.json'
import { blue60, red20, gray50 } from '@carbon/colors'
import {
  choroplethData as data,
  choroplethMissingData as missingData,
} from '../datasets/choropleth'

/* This data is only used for demo purposes, not an accurate world map representation */
const worldTopoJson = worldTopoJsonRaw as any

const vanilla = 'ChoroplethChart'

export const chartTypes: ChartTypes = {
  vanilla,
  svelte: vanilla,
  react: vanilla,
  angular: ['ChoroplethChartComponent', 'ibm-choropleth-chart'],
  vue: `CcvChoroplethChart`,
}

export const options: ChoroplethChartOptions = {
  title: 'Geo data',
  geoData: worldTopoJson,
}

export const missingDataOptions: ChoroplethChartOptions = {
  title: 'Missing data',
  geoData: worldTopoJson,
}

export const customColorsOptions: ChoroplethChartOptions = {
  title: 'Custom colors',
  color: {
    gradient: {
      // blue60, red20 (nearest canonical stop to Carbon Charts' #ffc2c5), gray50
      colors: [blue60, red20, gray50],
    },
  },
  geoData: worldTopoJson,
}

export { data, missingData }

export const choroplethGeoDataExample: Example = { options, data, tags: ['test'] }
export const choroplethMissingDataExample: Example = {
  options: missingDataOptions,
  data: missingData,
  tags: ['test'],
}
export const choroplethCustomColorsExample: Example = {
  options: customColorsOptions,
  data,
  tags: ['test'],
}

export const examples: Example[] = [
  {
    options,
    data,
    tags: ['test'],
  },
  {
    options: missingDataOptions,
    data: missingData,
    tags: ['test'],
  },
  {
    options: customColorsOptions,
    data,
    tags: ['test'],
  },
]
